"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiCheckCircle, FiHome } from "react-icons/fi";
import customerAPI, { CUSTOMER_PATH, FILE_BASE_URL } from "../common/API";

export default function OrderSuccess() {
  const nav = useNavigate();
  const { orderId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("tableId");
  const [tableNumber, setTableNumber] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [orderItems, setOrderItems] = useState([]);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    if (!tableId) return;

    const fetchTable = async () => {
      try {
        const res: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetPublicTable(tableId),
        );

        const data = res.data || res;

        setTableNumber(data.tableNumber);
        setOrderNumber(data.orderNumber);
      } catch (err) {
        console.error("Table fetch failed", err);
      }
    };

    fetchTable();
  }, [tableId]);

  useEffect(() => {
  if (!orderId) return;

  const fetchOrder = async () => {
    try {
      const res = await customerAPI(
        "GET",
        CUSTOMER_PATH.GetOrderById(orderId)
      );

      const data = res.data || res;

      setOrderItems(data.items || []);
    } catch (err) {
      console.error("Order fetch failed", err);
    }
  };

  fetchOrder();
}, [orderId]);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowConfetti(false);
  }, 2500);

  return () => clearTimeout(timer);
}, []);

return (
  <div
    className="min-h-screen"
    style={{
      background: `linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[100]} 100%)`,
    }}
  >
  {/* {showConfetti && (
  <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
    {[...Array(100)].map((_, i) => {
      const angle = Math.random() * 2 * Math.PI;
      const radius = Math.random() * 200;

      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      return (
        <span
          key={i}
          className="confetti"
          style={{
            "--x": x,
            "--y": y,
            animationDelay: `${Math.random() * 0.2}s`,
          } as React.CSSProperties}
        />
      );
    })}
  </div>
)} */}
    <div className="flex min-h-screen justify-center">
  <div className="w-full max-w-[420px] min-h-screen px-4 py-6">
      <div className="w-full max-w-md">
        <div
          className="rounded-3xl border p-6 text-center shadow-2xl"
          style={{
            backgroundColor: colors.card,
            borderColor: colors.border,
            boxShadow: colors.shadow,
          }}
        >
          
          {/* Success Icon with animation */}
          <div className="relative mx-auto mb-2">
            {/* <div className="absolute inset-0 animate-ping rounded-full" style={{ backgroundColor: colors.primary, opacity: 0.3 }}></div> */}
            <div className= "absolute" style={{ backgroundColor: colors.primary, opacity: 0.3 }}></div>

            <div
              className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg"
              style={{ backgroundColor: colors.primary }}
            >
              <FiCheckCircle size={32} style={{ color: colors.white }} />
            </div>
          </div>

          {/* Title */}
          <h1
            className="mt-4 text-2xl font-extrabold"
            style={{ color: colors.textPrimary }}
          >
            Order Placed Successfully!
          </h1>

          <p className="mt-2 text-sm" style={{ color: colors.textMuted }}>
            Your order has been received by the restaurant.
          </p>

          {/* Order Details Card */}
          <div 
            className="mt-6 rounded-xl p-4 text-left"
            style={{ backgroundColor: colors.neutral[50] }}
          >
            {/* Order ID */}
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <span className="text-sm font-medium" style={{ color: colors.textMuted }}>Order ID</span>
              <span className="text-sm font-bold" style={{ color: colors.textPrimary }}>
                #{orderNumber?.slice(-8) || "..."}
              </span>
            </div>

            {/* Table Number */}
            <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: colors.border }}>
              <span className="text-sm font-medium" style={{ color: colors.textMuted }}>Table</span>
              <span className="text-sm font-bold" style={{ color: colors.textPrimary }}>
                Table {tableNumber || "..."}
              </span>
            </div>

            {/* Status */}
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium" style={{ color: colors.textMuted }}>Status</span>
              <span 
                className="text-sm font-bold px-3 py-1 rounded-full"
                style={{ 
                  backgroundColor: `${colors.primary}20`,
                  color: colors.primary 
                }}
              >
                Confirmed
              </span>
            </div>
          </div>

          {/* Ordered Items */}
{orderItems.length > 0 && (
  <div
    className="mt-5 rounded-xl p-4"
    style={{ backgroundColor: colors.neutral[50] }}
  >
    <h3
      className="text-sm font-bold mb-3"
      style={{ color: colors.textPrimary }}
    >
      Ordered Items
    </h3>

    <div className="space-y-2">
      {orderItems.map((item: any, index) => (
        <div
          key={index}
          className="flex justify-between text-sm"
        >
          <span style={{ color: colors.textPrimary }}>
            {item.name} × {item.quantity}
          </span>

          <span style={{ color: colors.textMuted }}>
            ₹{item.price * item.quantity}
          </span>
        </div>
      ))}
    </div>
  </div>
)}

          {/* Action Buttons */}
          <div className="mt-7 space-y-3">
            <button
              onClick={() => nav(`/menu?tableId=${tableId}`)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-extrabold transition-all active:scale-[0.98] hover:opacity-90 shadow-lg"
              style={{
                backgroundColor: colors.primary,
                color: colors.white,
              }}
            >
              <FiHome size={18} />
              Back to Menu
            </button>

          </div>
        </div>

        {/* Bottom Message */}
        <p className="text-center text-xs mt-4" style={{ color: colors.textMuted }}>
          Thank you for ordering! We'll notify you when your order is ready.
        </p>
      </div>
    </div>
    </div>
  </div>
);
}