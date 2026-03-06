"use client";

import React from "react";
import { useNavigate } from "react-router-dom";
import { colors } from "../common/Colors";

export default function Home() {
  const nav = useNavigate();

return (
  <div
    className="min-h-screen flex items-center justify-center px-4"
    style={{
      background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
    }}
  >
    <div className="w-full max-w-md">
      <div
        className="rounded-3xl border p-8 text-center shadow-2xl"
        style={{
          backgroundColor: colors.white ?? "#fff",
          borderColor: colors.neutral?.[200] ?? "#E5E7EB",
        }}
      >
        {/* Icon/Logo */}
        <div 
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg mb-4"
          style={{ backgroundColor: colors.primary ?? "#16A34A" }}
        >
          <span className="text-3xl">🍽️</span>
        </div>

        <h1
          className="text-2xl font-extrabold"
          style={{ color: colors.neutral?.[900] ?? "#111827" }}
        >
          AR Restaurant Menu
        </h1>

        <p
          className="mt-3 text-sm leading-relaxed"
          style={{ color: colors.neutral?.[600] ?? "#4B5563" }}
        >
          Scan the QR code on your table to explore dishes in 3D AR, 
          order directly, and receive your bill digitally.
        </p>

        {/* Features List */}
        <div className="mt-6 space-y-2 text-left">
          <div className="flex items-center gap-2 text-xs" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colors.primary }}></div>
            <span>View dishes in 3D AR</span>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colors.primary }}></div>
            <span>Order directly from your table</span>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
            <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: colors.primary }}></div>
            <span>Digital bill payment</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {/* Scan QR Button */}
          <button
            onClick={() => nav("/scan")}
            className="w-full rounded-2xl py-4 text-sm font-extrabold transition-all active:scale-[0.98] hover:opacity-90 shadow-lg"
            style={{
              backgroundColor: colors.primary ?? "#16A34A",
              color: colors.white ?? "#fff",
            }}
          >
            Scan QR Code
          </button>

          {/* Direct Menu Access (dev/testing) */}
          <button
            onClick={() => nav("/menu?tableId=1")}
            className="w-full rounded-2xl py-4 text-sm font-extrabold transition-all active:scale-[0.98] hover:bg-gray-100 border shadow-md"
            style={{
              backgroundColor: colors.white ?? "#fff",
              color: colors.neutral?.[900] ?? "#111827",
              borderColor: colors.neutral?.[200] ?? "#E5E7EB",
            }}
          >
            View Sample Menu
          </button>

          {/* How it works link */}
          <button
            onClick={() => nav("/how-it-works")}
            className="text-xs font-semibold mt-2 transition-all hover:underline active:scale-95"
            style={{ color: colors.neutral?.[500] ?? "#6B7280" }}
          >
            How it works?
          </button>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs mt-4" style={{ color: colors.neutral?.[400] ?? "#9CA3AF" }}>
        Point your camera at the QR code to start
      </p>
    </div>
  </div>
);
}