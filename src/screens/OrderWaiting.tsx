"use client";

import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import customerAPI, { CUSTOMER_PATH } from "../common/API";
import { colors } from "../common/Colors";
import Lottie from "lottie-react";
import orderLoading from "../assets/order-loading.json";

type OrderStatus = "pending" | "active" | "completed" | "rejected" | "cancelled";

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
          CUSTOMER_PATH.GetPublicOrderStatus(orderId),
        );

        const order = res?.data || res;
        const s: OrderStatus = order?.status || "pending";

        setStatus(s);
        setRejectReason(order?.rejectReason || "");

        console.log("Polling order status:", s);

        if (s === "active" || s === "completed") {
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
      className="min-h-screen"
      style={{ backgroundColor: colors.background }}
    >
      {/* Main content */}
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div
            className="rounded-3xl p-8 text-center shadow-2xl"
            style={{ backgroundColor: colors.white, boxShadow: colors.shadow }}
          >
            {/* PENDING STATE */}
            {status === "pending" && (
              <>
                {/* Animated spinner */}
                {/* Lottie Animation */}
                <div className="mx-auto w-40 mb-2">
                  <Lottie animationData={orderLoading} loop={true} />
                </div>

                <h1
                  className="text-2xl font-extrabold mt-2"
                  style={{ color: colors.textPrimary }}
                >
                  Placing Order
                </h1>

                <p
                  className="text-sm mt-3 leading-relaxed"
                  style={{ color: colors.textMuted }}
                >
                  Please wait while the restaurant confirms your order.
                </p>

                {/* Progress bar */}
                <div
                  className="mt-6 h-1.5 w-full rounded-full"
                  style={{ backgroundColor: colors.neutral[200] }}
                >
                  <div
                    className="h-1.5 rounded-full animate-pulse"
                    style={{
                      backgroundColor: colors.primary,
                      width: "60%",
                    }}
                  ></div>
                </div>

                <p className="text-xs mt-4" style={{ color: colors.textMuted }}>
                  This won't take long...
                </p>
              </>
            )}

            {/* REJECTED/CANCELLED STATE */}
            {(status === "rejected" || status === "cancelled") && (
              <>
                <div
                  className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: colors.danger
                      ? `${colors.danger}20`
                      : "#FEE2E2",
                  }}
                >
                  <span className="text-4xl">❌</span>
                </div>

                <h1
                  className="text-2xl font-extrabold"
                  style={{ color: colors.textPrimary }}
                >
                  Order {status === "rejected" ? "Rejected" : "Cancelled"}
                </h1>

                <div
                  className="mt-4 p-4 rounded-xl"
                  style={{
                    backgroundColor: colors.danger
                      ? `${colors.danger}10`
                      : "#FEE2E2",
                  }}
                >
                  <p
                    className="text-sm"
                    style={{ color: colors.danger ?? "#EF4444" }}
                  >
                    {rejectReason ||
                      `Restaurant ${status === "rejected" ? "rejected" : "cancelled"} the order.`}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => nav(`/menu?tableId=${tableId ?? ""}`)}
                    className="w-full py-4 rounded-2xl font-extrabold transition-all active:scale-[0.98] hover:opacity-90 shadow-lg"
                    style={{
                      backgroundColor: colors.primary,
                      color: colors.white,
                    }}
                  >
                    Browse Menu Again
                  </button>

                  <button
                    onClick={() => nav(`/contact?tableId=${tableId}`)}
                    className="w-full py-4 rounded-2xl font-extrabold border transition-all active:scale-[0.98] hover:bg-gray-50"
                    style={{
                      backgroundColor: colors.white,
                      color: colors.textPrimary,
                      borderColor: colors.border,
                    }}
                  >
                    Contact Restaurant
                  </button>
                </div>

                <p className="text-xs mt-4" style={{ color: colors.textMuted }}>
                  Need help? The restaurant staff is happy to assist you.
                </p>
              </>
            )}
          </div>

          {/* Bottom decoration (optional) */}
          <p
            className="text-center text-xs mt-4"
            style={{ color: colors.textMuted }}
          >
            Order ID: {orderId?.slice(-8) || "..."}
          </p>
        </div>
      </div>
    </div>
  );
}
