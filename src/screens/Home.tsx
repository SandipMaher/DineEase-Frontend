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
        background: `linear-gradient(180deg, ${colors.neutral?.[50]} 0%, ${colors.neutral?.[100]} 100%)`,
      }}
    >
      <div
        className="w-full max-w-xl rounded-3xl border p-8 text-center shadow-sm"
        style={{
          backgroundColor: colors.white,
          borderColor: colors.neutral?.[200],
        }}
      >
        <h1
          className="text-3xl font-extrabold"
          style={{ color: colors.neutral?.[900] }}
        >
          AR Restaurant Menu
        </h1>

        <p
          className="mt-4 text-sm"
          style={{ color: colors.neutral?.[600] }}
        >
          Scan the QR on your table to explore dishes in 3D AR,
          order directly, and receive your bill digitally.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          {/* 🔥 Scan QR Button */}
          <button
            onClick={() => nav("/scan")}
            className="rounded-2xl px-6 py-3 text-sm font-bold transition"
            style={{
              backgroundColor: colors.primary,
              color: colors.white,
            }}
          >
            Scan QR
          </button>

          {/* 🧪 Optional: direct menu access (dev/testing only) */}
          <button
            onClick={() => nav("/menu?table=1")}
            className="rounded-2xl px-6 py-3 text-sm font-bold transition"
            style={{
              backgroundColor: colors.neutral?.[900],
              color: colors.white,
            }}
          >
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
}