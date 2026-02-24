"use client";

import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiCheckCircle } from "react-icons/fi";

export default function Checkout() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const isValid = useMemo(() => {
    const hasPhone = phone.trim().length >= 10;
    const hasEmail = email.trim().includes("@");
    return hasPhone || hasEmail;
  }, [phone, email]);

  const handleConfirm = () => {
    // UI-only: later we will call backend POST /orders
    const orderId = `ORD-${Date.now()}`;
    nav(`/order-success/${orderId}?table=${tableId}`);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
      }}
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => nav(-1)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold"
            style={{
              backgroundColor: colors.white ?? "#fff",
              border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`,
              color: colors.neutral?.[900] ?? "#111827",
            }}
          >
            <FiArrowLeft />
            Back
          </button>

          <div
            className="rounded-xl px-3 py-2 text-xs font-bold"
            style={{
              backgroundColor: colors.neutral?.[900] ?? "#111827",
              color: colors.white ?? "#fff",
            }}
          >
            Table #{tableId}
          </div>
        </div>

        {/* Form Card */}
        <div
          className="mt-5 rounded-3xl border p-6 shadow-sm"
          style={{
            backgroundColor: colors.white ?? "#fff",
            borderColor: colors.neutral?.[200] ?? "#E5E7EB",
          }}
        >
          <h1 className="text-xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
            Customer Details
          </h1>
          <p className="mt-2 text-sm" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
            Enter your phone number or email to receive the bill.
          </p>

          {/* Name */}
          <div className="mt-5">
            <label className="text-xs font-bold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              Name (optional)
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none"
              style={{
                borderColor: colors.neutral?.[200] ?? "#E5E7EB",
                backgroundColor: colors.neutral?.[50] ?? "#F9FAFB",
                color: colors.neutral?.[900] ?? "#111827",
              }}
            />
          </div>

          {/* Phone */}
          <div className="mt-4">
            <label className="text-xs font-bold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              Phone Number
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
              placeholder="10-digit number"
              className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none"
              style={{
                borderColor: colors.neutral?.[200] ?? "#E5E7EB",
                backgroundColor: colors.neutral?.[50] ?? "#F9FAFB",
                color: colors.neutral?.[900] ?? "#111827",
              }}
              inputMode="numeric"
              maxLength={10}
            />
          </div>

          {/* Email */}
          <div className="mt-4">
            <label className="text-xs font-bold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none"
              style={{
                borderColor: colors.neutral?.[200] ?? "#E5E7EB",
                backgroundColor: colors.neutral?.[50] ?? "#F9FAFB",
                color: colors.neutral?.[900] ?? "#111827",
              }}
            />
          </div>

          {/* Validation Note */}
          <div
            className="mt-4 rounded-2xl border p-4 text-sm"
            style={{
              borderColor: colors.neutral?.[200] ?? "#E5E7EB",
              backgroundColor: colors.neutral?.[50] ?? "#F9FAFB",
              color: colors.neutral?.[700] ?? "#374151",
            }}
          >
            ✅ Provide <b>Phone</b> or <b>Email</b>. At least one is required.
          </div>

          {/* Confirm */}
          <button
            onClick={handleConfirm}
            disabled={!isValid}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-extrabold transition"
            style={{
              backgroundColor: !isValid ? (colors.neutral?.[300] ?? "#D1D5DB") : (colors.primary ?? "#16A34A"),
              color: colors.white ?? "#fff",
              cursor: !isValid ? "not-allowed" : "pointer",
            }}
          >
            <FiCheckCircle />
            Confirm & Place Order
          </button>

          <button
            onClick={() => nav(`/menu?table=${tableId}`)}
            className="mt-3 w-full rounded-2xl px-5 py-3 text-sm font-bold"
            style={{
              backgroundColor: colors.neutral?.[900] ?? "#111827",
              color: colors.white ?? "#fff",
            }}
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
}