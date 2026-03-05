"use client";

import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiCheckCircle, FiHome } from "react-icons/fi";

export default function OrderSuccess() {
  const nav = useNavigate();
  const { orderId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[100]} 100%)`,
      }}
    >
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div
          className="w-full max-w-md rounded-3xl border p-7 text-center"
          style={{
            backgroundColor: colors.card,
            borderColor: colors.border,
            boxShadow: colors.shadow,
          }}
        >
          {/* Success Icon */}
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ backgroundColor: colors.primary }}
          >
            <FiCheckCircle size={28} style={{ color: colors.white }} />
          </div>

          {/* Title */}
          <h1
            className="mt-4 text-2xl font-extrabold"
            style={{ color: colors.textPrimary }}
          >
            Order Placed Successfully
          </h1>

          {/* Order Info */}
          <p
            className="mt-2 text-sm font-semibold"
            style={{ color: colors.textSecondary }}
          >
            Order ID:{" "}
            <span style={{ color: colors.textPrimary }}>{orderId}</span>
          </p>

          <p
            className="mt-1 text-sm font-semibold"
            style={{ color: colors.textSecondary }}
          >
            Table:{" "}
            <span style={{ color: colors.textPrimary }}>#{tableId}</span>
          </p>

          {/* Button */}
          <div className="mt-7">
            <button
              onClick={() => nav(`/menu?table=${tableId}`)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition"
              style={{
                backgroundColor: colors.primary,
                color: colors.white,
              }}
            >
              Back to Menu
              <FiHome />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}