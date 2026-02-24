"use client";

import React, { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export default function Cart() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  // UI demo state (later replace with real cart store)
  const [items, setItems] = useState<CartItem[]>([
    { id: "d1", name: "Paneer Butter Masala", price: 220, qty: 1 },
    { id: "d2", name: "Veg Biryani", price: 180, qty: 2 },
  ]);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const gst = useMemo(() => Math.round(subtotal * 0.05), [subtotal]); // 5% demo
  const total = subtotal + gst;

  const inc = (id: string) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const dec = (id: string) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)));
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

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
            style={{ backgroundColor: colors.white ?? "#fff", border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`, color: colors.neutral?.[900] ?? "#111827" }}
          >
            <FiArrowLeft />
            Back
          </button>

          <div
            className="rounded-xl px-3 py-2 text-xs font-bold"
            style={{ backgroundColor: colors.neutral?.[900] ?? "#111827", color: colors.white ?? "#fff" }}
          >
            Table #{tableId}
          </div>
        </div>

        {/* Card */}
        <div
          className="mt-5 rounded-3xl border p-5 shadow-sm"
          style={{ backgroundColor: colors.white ?? "#fff", borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}
        >
          <h1 className="text-xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
            Your Cart
          </h1>

          <div className="mt-4 space-y-3">
            {items.map((i) => (
              <div
                key={i.id}
                className="flex items-center justify-between gap-3 rounded-2xl border p-4"
                style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB", backgroundColor: colors.neutral?.[50] ?? "#F9FAFB" }}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                    {i.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                    ₹{i.price} each
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dec(i.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: colors.white ?? "#fff", border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`, color: colors.neutral?.[900] ?? "#111827" }}
                  >
                    <FiMinus />
                  </button>

                  <span className="w-6 text-center text-sm font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                    {i.qty}
                  </span>

                  <button
                    onClick={() => inc(i.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
                  >
                    <FiPlus />
                  </button>

                  <button
                    onClick={() => remove(i.id)}
                    className="ml-2 flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ backgroundColor: colors.neutral?.[200] ?? "#E5E7EB", color: colors.neutral?.[900] ?? "#111827" }}
                    title="Remove"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div className="rounded-2xl border p-6 text-center" style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}>
                <p className="text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
                  Your cart is empty.
                </p>
                <button
                  onClick={() => nav(`/menu?table=${tableId}`)}
                  className="mt-4 rounded-2xl px-5 py-3 text-sm font-bold"
                  style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
                >
                  Browse Menu
                </button>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="mt-6 rounded-2xl border p-4" style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}>
            <div className="flex items-center justify-between text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              <span>GST (5%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="mt-3 flex items-center justify-between text-base font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          {/* Place order */}
          <button
            onClick={() => nav(`/order-success/ORD-${Date.now()}?table=${tableId}`)}
            disabled={items.length === 0}
            className="mt-5 w-full rounded-2xl px-5 py-4 text-sm font-extrabold transition"
            style={{
              backgroundColor: items.length === 0 ? (colors.neutral?.[300] ?? "#D1D5DB") : (colors.primary ?? "#16A34A"),
              color: colors.white ?? "#fff",
              cursor: items.length === 0 ? "not-allowed" : "pointer",
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}