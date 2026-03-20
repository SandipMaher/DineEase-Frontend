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
        source: "online",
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



/* ================= UI ================= */
return (
  <div className="min-h-screen w-full flex justify-center"
     style={{ backgroundColor: colors.background }}>
    <div className="w-full max-w-md mx-auto px-3 sm:px-4 py-4 pb-32">
      {/* Center the content on larger screens */}
        {/* Header */}
        <div className="flex items-center justify-between gap-2 sticky top-0 z-20 bg-white pb-2">
          <button
            onClick={() => nav(`/menu?tableId=${tableId}`)}
            className="flex items-center gap-2 rounded-3xl px-4 py-2.5 text-sm font-bold transition-all active:scale-95"
            style={{ 
              backgroundColor: colors.white ?? "#fff", 
              border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`, 
              color: colors.neutral?.[900] ?? "#111827" 
            }}
          >
            <FiArrowLeft />
            Back
          </button>

          <div
            className="rounded-3xl px-4 py-2.5 text-xs font-bold shadow-sm"
            style={{ 
              backgroundColor: colors.neutral?.[900] ?? "#111827", 
              color: colors.white ?? "#fff" 
            }}
          >
            Table #{tableNumber || "..."}
          </div>
        </div>

        {/* Card */}
        <div
          className="mt-5 rounded-3xl border p-5 shadow-sm"
          style={{ 
            backgroundColor: colors.white ?? "#fff", 
            borderColor: colors.neutral?.[200] ?? "#E5E7EB" 
          }}
        >
          <h1 className="text-xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
            Your Cart
          </h1>

          {/* Cart Items */}
          <div className="mt-4 space-y-3">
            {items.map((i) => (
              <div
                key={i._id}
                className="flex items-center gap-3 rounded-3xl border p-3 sm:p-4"
                style={{
                  backgroundColor: colors.card,
                  border: `1px solid ${colors.border}`,
                  borderColor:colors.neutral[300],
                }}
              >
                {/* Dish Image */}
               <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100">
  <img
    src={i.image || "/foodimage.jpg"}
    alt={i.name}
    onError={(e) => {
      (e.currentTarget as HTMLImageElement).src = "/foodimage.jpg";
    }}
    className="w-full h-full object-cover"
  />
</div>

                {/* Dish Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className="font-bold text-sm sm:text-base truncate"
                    style={{ color: colors.textPrimary }}
                  >
                    {i.name}
                  </p>

                  <p
                    className="text-xs sm:text-sm mt-1 font-semibold"
                    style={{ color: colors.textPrimary }}
                  >
                    ₹{i.price}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dec(i._id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 hover:opacity-90"
                      style={{
                        backgroundColor: colors.primary,
                        color: colors.white,
                      }}
                    >
                      <FiMinus size={16} />
                    </button>

                    <span
                      className="w-8 text-center font-bold text-base"
                      style={{ color: colors.textPrimary }}
                    >
                      {i.qty}
                    </span>

                    <button
                      onClick={() => inc(i._id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full transition-all active:scale-90 hover:opacity-90"
                      style={{
                        backgroundColor: colors.primary,
                        color: colors.white,
                      }}
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>

                  {/* Remove under quantity */}
                  <button
                    onClick={() => remove(i._id)}
                    className="text-xs font-semibold hover:underline transition-all active:scale-95"
                    style={{ color: colors.danger ?? "#EF4444" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Empty Cart State */}
            {items.length === 0 && (
              <div className="rounded-2xl border p-8 text-center" style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}>
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
                  Your cart is empty
                </p>
                <p className="text-xs mt-1" style={{ color: colors.neutral?.[500] ?? "#6B7280" }}>
                  Add delicious items from our menu
                </p>
                <button
                  onClick={() => nav(`/menu?tableId=${tableId}`)}
                  className="mt-6 rounded-2xl px-6 py-3 text-sm font-bold transition-all active:scale-95 hover:opacity-90"
                  style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
                >
                  Browse Menu
                </button>
              </div>
            )}
          </div>

          {/* Summary Card */}
          {items.length > 0 && (
            <div
              className="mt-5 rounded-2xl p-4 sm:p-5 shadow-sm"
              style={{
                backgroundColor: colors.card,
                border: `1px solid ${colors.border}`,
               borderColor:colors.neutral[300],
              }}
            >
              <h2 className="text-base font-bold mb-3" style={{ color: colors.textPrimary }}>Bill Details</h2>
              
              <div className="flex justify-between text-sm">
                <span style={{ color: colors.textSecondary }}>Subtotal ({items.reduce((acc, i) => acc + i.qty, 0)} items)</span>
                <span className="font-semibold" style={{ color: colors.textPrimary }}>₹{subtotal}</span>
              </div>

              <div className="flex justify-between text-sm mt-2">
                <span style={{ color: colors.textSecondary }}>GST (5%)</span>
                <span className="font-semibold" style={{ color: colors.textPrimary }}>₹{gst}</span>
              </div>

              <div className="h-px my-3" style={{ backgroundColor: colors.border }}></div>

              <div className="flex justify-between font-bold text-lg">
                <span style={{ color: colors.textPrimary }}>Total</span>
                <span style={{ color: colors.textPrimary }}>₹{total}</span>
              </div>
            </div>
          )}
        </div>
      
    </div>

    {/* Place Order Button - Fixed at Bottom */}
    {items.length > 0 && (
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg" style={{ borderColor: colors.border }}>
        <div className="max-w-md mx-auto">
          <button
            onClick={placeOrder}
            className="w-full py-3 sm:py-4 rounded-2xl font-bold text-base sm:text-lg transition-all active:scale-[0.98] hover:opacity-90 shadow-lg"
            style={{
              backgroundColor: colors.primary,
              color: colors.white,
            }}
          >
            Place Order • ₹{total}
          </button>
        </div>
      </div>
    )}
  </div>
);
}