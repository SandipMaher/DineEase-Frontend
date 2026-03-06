"use client";

import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiMaximize2 } from "react-icons/fi";
import customerAPI, { CUSTOMER_PATH, FILE_BASE_URL } from "../common/API";

export default function ARView() {
  const nav = useNavigate();
  const { dishId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("tableId") || params.get("table") || "1";
    const [tableNumber, setTableNumber] = useState("");
  
  
  const [dish, setDish] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dish details using GetPublicMenu API (same as Menu page)
  useEffect(() => {
    if (!tableId || !dishId) return;

    const fetchDishDetails = async () => {
      try {
        setLoading(true);
        setError("");
        
        // Use the same GetPublicMenu API that Menu page uses
        const res: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetPublicMenu(tableId)
        );
        
        const data = res.data || res;
        
        // Find the specific dish from the dishes array
        const foundDish = data.dishes?.find((d: any) => d._id === dishId);
        
        if (foundDish) {
          setDish(foundDish);
        } else {
          setError("Dish not found in menu");
        }
        
 setTableNumber(data.tableNumber);

      } catch (err: any) {
        console.error("Failed to fetch dish:", err);
        setError(err?.message || "Failed to load dish details");
      } finally {
        setLoading(false);
      }
    };

    fetchDishDetails();
  }, [tableId, dishId]);

  const addToCart = () => {
    if (!dish) return;
    
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    
    const itemIndex = existingCart.findIndex((item: any) => item._id === dish._id);
    
    if (itemIndex > -1) {
      existingCart[itemIndex].qty += 1;
    } else {
      existingCart.push({
        _id: dish._id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        qty: 1,
      });
    }
    
    localStorage.setItem("cart", JSON.stringify(existingCart));
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.background }}>
      {/* Top overlay */}
      <div className="fixed left-0 right-0 top-0 z-20">
        <div className="mx-auto flex w-full max-w-md items-center justify-between px-4 py-3">
          <button
            onClick={() => nav(-1)}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all active:scale-95 shadow-md"
            style={{ 
              backgroundColor: colors.white ?? "#fff", 
              color: colors.neutral?.[900] ?? "#111827"
            }}
          >
            <FiArrowLeft size={18} />
            <span>Back</span>
          </button>

          <div
            className="rounded-xl px-4 py-2.5 text-xs font-bold shadow-md whitespace-nowrap"
            style={{ 
              backgroundColor: colors.primary ?? "#16A34A", 
              color: colors.white ?? "#fff" 
            }}
          >
            Table #{tableNumber}
          </div>
        </div>
      </div>

      {/* AR canvas placeholder */}
      <div className="flex min-h-screen items-center justify-center px-4 pt-20">
        <div className="w-full max-w-md">
          <div
            className="rounded-3xl border p-6 shadow-2xl"
            style={{
              borderColor: colors.neutral?.[700] ?? "#374151",
              backgroundColor: colors.neutral?.[800] ?? "#1F2937",
            }}
          >
            {/* Dish Image or Icon */}
            <div className="flex justify-center">
              {dish?.image && !loading ? (
                <img 
                  src={`${FILE_BASE_URL}${dish.image}`}
                  alt={dish.name}
                  className="h-20 w-20 rounded-2xl object-cover shadow-lg"
                />
              ) : (
                <div 
                  className="flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg" 
                  style={{ backgroundColor: colors.primary ?? "#16A34A" }}
                >
                  <FiMaximize2 size={28} style={{ color: colors.white ?? "#fff" }} />
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="mt-4 text-center text-xl font-extrabold" style={{ color: colors.white ?? "#fff" }}>
              AR View
            </h1>
            
            {/* Dish Details */}
            {loading ? (
              <p className="mt-2 text-center text-sm font-semibold animate-pulse" style={{ color: colors.neutral?.[300] ?? "#D1D5DB" }}>
                Loading dish...
              </p>
            ) : error ? (
              <p className="mt-2 text-center text-sm font-semibold" style={{ color: colors.danger ?? "#EF4444" }}>
                {error}
              </p>
            ) : dish ? (
              <>
                <p className="mt-2 text-center text-lg font-bold" style={{ color: colors.primary }}>
                  {dish.name}
                </p>

                {dish.description && (
                  <p className="text-center text-xs mt-2 line-clamp-2" style={{ color: colors.neutral?.[300] ?? "#D1D5DB" }}>
                    {dish.description}
                  </p>
                )}
              </>
            ) : null}

            {/* Description */}
            <p className="mt-4 text-center text-sm leading-relaxed" style={{ color: colors.neutral?.[200] ?? "#E5E7EB" }}>
              Point your camera at the table to see this dish in 3D.
            </p>

            {/* Feature bullets */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs" style={{ color: colors.neutral?.[300] ?? "#D1D5DB" }}>
                <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.primary }}></div>
                <span>360° view</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs" style={{ color: colors.neutral?.[300] ?? "#D1D5DB" }}>
                <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.primary }}></div>
                <span>Realistic size</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs" style={{ color: colors.neutral?.[300] ?? "#D1D5DB" }}>
                <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.primary }}></div>
                <span>See on your table</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2">
              <button
                onClick={() => {
                  addToCart();
                  nav(`/cart?tableId=${tableId}`);
                }}
                disabled={loading || !!error || !dish}
                className="w-full rounded-xl py-3.5 text-sm font-extrabold transition-all active:scale-[0.98] hover:opacity-90 shadow-lg disabled:opacity-50 disabled:active:scale-100"
                style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
              >
                Add to Cart
                
                 {/* {dish?.price > 0 && `• ₹${dish.price}`} */}
              </button>
              


              <button
                onClick={() => nav(`/menu?tableId=${tableId}`)}
                className="w-full text-xs font-semibold py-2 transition-all hover:underline active:scale-95"
                style={{ color: colors.neutral?.[400] ?? "#9CA3AF" }}
              >
                Continue Browsing
              </button>
            </div>
          </div>

          {/* AR Instructions */}
          <div className="mt-3 text-center text-xs" style={{ color: colors.neutral?.[500] ?? "#6B7280" }}>
            <p>Well-lit area • Move slowly</p>
          </div>
        </div>
      </div>
    </div>
  );
}