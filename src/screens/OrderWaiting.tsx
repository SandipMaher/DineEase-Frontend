"use client";

import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import customerAPI, { CUSTOMER_PATH } from "../common/API";
import { colors } from "../common/Colors";

type OrderStatus = "pending" | "active" | "paid" | "rejected" | "cancelled";

export default function OrderWaiting() {
  const nav = useNavigate();
  const { orderId } = useParams(); // ✅ matches App.tsx
  const [params] = useSearchParams();
  const tableId = params.get("tableId");

  const [status, setStatus] = useState<OrderStatus>("pending");
  const [rejectReason, setRejectReason] = useState("");

  const stopRef = useRef(false);

  useEffect(() => {
    if (!orderId) return;

    stopRef.current = false;

    const poll = async () => {
      if (stopRef.current) return;

      try {
        const res: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetPublicOrderStatus(orderId)
        );

        const order = res?.data || res;
        const s: OrderStatus = order?.status || "pending";

        setStatus(s);
        setRejectReason(order?.rejectReason || "");

        console.log("Polling order status:", s);

        if (s === "active" || s === "paid") {
          stopRef.current = true;
          nav(`/order-success/${orderId}?tableId=${tableId ?? ""}`, {
            replace: true,
          });
          return;
        }

        if (s === "rejected" || s === "cancelled") {
          stopRef.current = true;
          return;
        }
      } catch (e) {
        console.log("Polling failed:", e);
      }

      setTimeout(poll, 2500);
    };

    poll();

    return () => {
      stopRef.current = true;
    };
  }, [orderId, nav, tableId]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: colors.background }}
    >
      <div
        className="w-full max-w-md rounded-3xl p-6 text-center"
        style={{ backgroundColor: colors.white, boxShadow: colors.shadow }}
      >
        {status === "pending" && (
          <>
            <div className="text-3xl">⏳</div>
            <h1
              className="text-xl font-extrabold mt-3"
              style={{ color: colors.textPrimary }}
            >
              Placing Order...
            </h1>
            <p className="text-sm mt-2" style={{ color: colors.textMuted }}>
              Please wait. Restaurant is confirming your order.
            </p>
          </>
        )}

        {(status === "rejected" || status === "cancelled") && (
          <>
            <div className="text-3xl">❌</div>
            <h1
              className="text-xl font-extrabold mt-3"
              style={{ color: colors.textPrimary }}
            >
              Order Rejected
            </h1>
            <p className="text-sm mt-2" style={{ color: colors.textMuted }}>
              {rejectReason || "Restaurant rejected the order."}
            </p>

            <button
              onClick={() => nav(`/menu?tableId=${tableId ?? ""}`)}
              className="mt-5 w-full h-11 rounded-2xl font-extrabold"
              style={{ backgroundColor: colors.primary, color: colors.white }}
            >
              Back to Menu
            </button>
          </>
        )}
      </div>
    </div>
  );
}