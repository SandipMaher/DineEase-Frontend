"use client";

import React, { useMemo, useState, useEffect} from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import customerAPI, { CUSTOMER_PATH, FILE_BASE_URL } from "../common/API";

type CartItem = {
  _id: string;
  name: string;
  price: number;
  image?:string;
  qty: number;
};

export default function Cart() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const tableId = params.get("tableId");
  const [tableNumber, setTableNumber] = useState("");

  // UI demo state (later replace with real cart store)
 const [items, setItems] = useState<CartItem[]>([]);

 useEffect(() => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  setItems(cart);
}, []);

 

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const gst = useMemo(() => Math.round(subtotal * 0.05), [subtotal]); // 5% demo
  const total = subtotal + gst;

const inc = (id: string) => {
  const updated = items.map((i) =>
    i._id === id ? { ...i, qty: i.qty + 1 } : i
  );

  setItems(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};

const dec = (id: string) => {
  const updated = items.map((i) =>
    i._id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i
  );

  setItems(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};

const remove = (id: string) => {
  const updated = items.filter((i) => i._id !== id);

  setItems(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};


const placeOrder = async () => {
  try {
    const payload = {
      tableId,
        source: "qr",
      items: items.map((i) => ({
        dishId: i._id,
        name: i.name,
        price: i.price,
        qty: i.qty,
      })),
    };

    const res: any = await customerAPI(
      "POST",
      CUSTOMER_PATH.PlaceOrder,
      payload
    );

    const order = res?.data || res;
    // const orderId = res?.data?._id;
    const orderId = order?._id;

    localStorage.removeItem("cart");

   if (order?.status === "pending") {
  nav(`/order-waiting/${orderId}?tableId=${tableId}`);
} else {
  nav(`/order-success/${orderId}?tableId=${tableId}`);
}

  } catch (err) {
    console.error(err);
    alert("Failed to place order");
  }
};


useEffect(() => {
  if (!tableId) return;

  const fetchTable = async () => {
    try {
      const res: any = await customerAPI(
        "GET",
        CUSTOMER_PATH.GetPublicTable(tableId)
      );

      const data = res.data || res;

      setTableNumber(data.tableNumber);
    } catch (err) {
      console.error("Table fetch failed", err);
    }
  };

  fetchTable();
}, [tableId]);

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
      }}
    >
      <div className="w-full px-4 py-5 pb-32">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => nav(`/menu?tableId=${tableId}`)}
            className="flex items-center gap-2 rounded-3xl px-3 py-2 text-sm font-bold"
            style={{ backgroundColor: colors.white ?? "#fff", border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`, color: colors.neutral?.[900] ?? "#111827" }}
          >
            <FiArrowLeft />
            Back
          </button>

          <div
            className="rounded-3xl px-3 py-2 text-xs font-bold"
            style={{ backgroundColor: colors.neutral?.[900] ?? "#111827", color: colors.white ?? "#fff" }}
          >
            Table #{tableNumber || "..."}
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

          <div className="mt-4 space-y-1">
            {items.map((i) => (
  <div
    key={i._id}
    className="flex items-center gap-4 rounded-3xl p-4 shadow-sm"
    style={{
      backgroundColor: colors.card,
      border: `1px solid ${colors.border}`,
    }}
  >
    {/* Dish Image */}
    <img
  src={
    i.image
      ? `${FILE_BASE_URL}${i.image}`
      : "/foodimage.jpg"
  }
  alt={i.name}
  className="w-16 h-16 rounded-full object-cover"
/>

    {/* Dish Info */}
    <div className="flex-1">
      <p
        className="font-bold text-sm"
        style={{ color: colors.textPrimary }}
      >
        {i.name}
      </p>

      <p
        className="text-sm mt-1"
        style={{ color: colors.textSecondary }}
      >
        ₹{i.price}
      </p>

      {/* <button
        onClick={() => remove(i._id)}
        className="text-xs mt-1"
        style={{ color: colors.primary }}
      >
        Remove
      </button> */}
    </div>

    {/* Quantity Controls */}
    {/* Quantity Controls */}
<div className="flex flex-col items-center gap-2">

  <div className="flex items-center gap-2">
    <button
      onClick={() => dec(i._id)}
      className="w-9 h-9 flex items-center justify-center rounded-full"
      style={{
        backgroundColor: colors.primary,
        color: colors.white,
      }}
    >
      <FiMinus />
    </button>

    <span
      className="w-8 text-center font-bold"
      style={{ color: colors.textPrimary }}
    >
      {i.qty}
    </span>

    <button
      onClick={() => inc(i._id)}
      className="w-9 h-9 flex items-center justify-center rounded-full"
      style={{
        backgroundColor: colors.primary,
        color: colors.white,
      }}
    >
      <FiPlus />
    </button>
  </div>

  {/* Remove under quantity */}
  <button
    onClick={() => remove(i._id)}
    className="text-xs"
    style={{ color: colors.primary }}
  >
    Remove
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
                  onClick={() => nav(`/menu?tableId=${tableId}`)}
                  className="mt-4 rounded-2xl px-5 py-3 text-sm font-bold"
                  style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
                >
                  Browse Menu
                </button>
              </div>
            )}
          </div>

          {/* Summary */}
          <div
  className="mt-6 rounded-2xl p-4"
  style={{
    backgroundColor: colors.card,
    border: `1px solid ${colors.border}`,
  }}
>
  <div className="flex justify-between text-sm">
    <span style={{ color: colors.textSecondary }}>Subtotal</span>
    <span>₹{subtotal}</span>
  </div>

  <div className="flex justify-between text-sm mt-2">
    <span style={{ color: colors.textSecondary }}>GST (5%)</span>
    <span>₹{gst}</span>
  </div>

  <div className="flex justify-between font-bold text-lg mt-3">
    <span>Total</span>
    <span>₹{total}</span>
  </div>
</div>
          {/* Place order */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
  <button
    onClick={placeOrder}
    disabled={items.length === 0}
    className="w-full py-4 rounded-2xl font-bold text-lg"
    style={{
      backgroundColor:
        items.length === 0 ? colors.neutral[300] : colors.primary,
      color: colors.white,
    }}
  >
    Place Order • ₹{total}
  </button>
</div>
        </div>
      </div>
    </div>
  );
}