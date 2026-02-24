"use client";

import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiCheckCircle, FiExternalLink, FiHome } from "react-icons/fi";

export default function OrderSuccess() {
  const nav = useNavigate();
  const { orderId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  // UI-only WhatsApp link (later build from backend response)
  const waNumber = "91XXXXXXXXXX";
  const message = encodeURIComponent(
    `Thank you for dining!\nOrder: ${orderId}\nTable: ${tableId}\n\n(Your bill details will appear here)`
  );
  const whatsappLink = `https://wa.me/${waNumber}?text=${message}`;

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
      }}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-10">
        <div
          className="w-full rounded-3xl border p-7 text-center shadow-sm"
          style={{ backgroundColor: colors.white ?? "#fff", borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl" style={{ backgroundColor: colors.primary ?? "#16A34A" }}>
            <FiCheckCircle size={28} style={{ color: colors.white ?? "#fff" }} />
          </div>

          <h1 className="mt-4 text-2xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
            Order Placed Successfully
          </h1>

          <p className="mt-2 text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
            Order ID: <span style={{ color: colors.neutral?.[900] ?? "#111827" }}>{orderId}</span>
          </p>
          <p className="mt-1 text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
            Table: <span style={{ color: colors.neutral?.[900] ?? "#111827" }}>#{tableId}</span>
          </p>

          <p className="mt-4 text-sm" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
            Your order has been sent to the kitchen. You can request the bill on WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold sm:flex-1"
              style={{ backgroundColor: colors.accent ?? "#F59E0B", color: colors.neutral?.[900] ?? "#111827" }}
            >
              WhatsApp Bill
              <FiExternalLink />
            </a>

            <button
              onClick={() => nav(`/menu?table=${tableId}`)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold sm:flex-1"
              style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
            >
              Back to Menu
              <FiHome />
            </button>
          </div>

          <button
            onClick={() => nav("/")}
            className="mt-4 w-full rounded-2xl px-5 py-3 text-sm font-bold"
            style={{ backgroundColor: colors.neutral?.[900] ?? "#111827", color: colors.white ?? "#fff" }}
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}