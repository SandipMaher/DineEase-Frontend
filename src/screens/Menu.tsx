"use client";

import React, {useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import API, { URL_PATH } from "../common/API";

// ---------------- Types ----------------
type Dish = {
  id: string;
  name: string;
  desc: string;
  price: number;
  qtyLabel: string;
  available: boolean;
  image?: string;
  category: string;
};


export default function Menu() {

    // ---------------- UI state ----------------
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const tableId = params.get("table") || "1";
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const [dishes, setDishes] = useState<Dish[]>([]);
const [categories, setCategories] = useState<string[]>(["All"]);
const [loading, setLoading] = useState(false);


//------------Fillter-----------------
const filtered = useMemo(() => {
  return dishes.filter((d) => {
    const catOk =
      selectedCategory === "All" ? true : d.category === selectedCategory;

    const q = query.trim().toLowerCase();
    const qOk =
      q.length === 0
        ? true
        : d.name.toLowerCase().includes(q) ||
          d.desc.toLowerCase().includes(q);

    return catOk && qOk;
  });
}, [dishes, selectedCategory, query]);

  // ---------------- Fetch Categories ----------------

const fetchCategories = async () => {
  try {
    const res = await API("GET", URL_PATH.GetCategories);
    const data = res?.data || [];

    setCategories(["All", ...data.map((c: any) => c.name)]);
  } catch (err: any) {
    alert(err?.response?.data?.message || "Failed to load categories");
  }
};

const fetchDishes = async () => {
  setLoading(true);
  try {
    const res = await API("GET", URL_PATH.GetDishes);
    const data = res?.data || [];

    const mapped: Dish[] = data.map((d: any) => ({
      id: d._id,
      name: d.name,
      desc: d.description || "Delicious dish",
      price: d.price,
      qtyLabel: d.qtyLabel || "1 Plate",
      available: d.isAvailable !== false,
      category: d.categoryId?.name || "Others",
    }));

    setDishes(mapped);
  } catch (err: any) {
    alert(err?.response?.data?.message || "Failed to load menu");
  } finally {
    setLoading(false);
  }
};







  // ---------------- useEffect ----------------

useEffect(() => {
  fetchCategories();
  fetchDishes();
}, []);


  // ---------------- UI ----------------

  return (
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
      }}
    >
      {/* Top Bar */}
      <div
        className="sticky top-0 z-20 border-b"
        style={{
          backgroundColor: colors.white ?? "#FFFFFF",
          borderColor: colors.neutral?.[200] ?? "#E5E7EB",
        }}
      >
        <div className="mx-auto w-full max-w-5xl px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                Table
              </p>
              <h1 className="text-lg font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                {`#${tableId}`} • Digital Menu
              </h1>
            </div>

            <button
              onClick={() => navigate("/cart")}
              className="relative flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition"
              style={{
                backgroundColor: colors.primary ?? "#16A34A",
                color: colors.white ?? "#FFFFFF",
              }}
            >
              <FiShoppingCart className="mr-2" />
              Cart
              <span
                className="ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-xs font-bold"
                style={{ backgroundColor: colors.accent ?? "#F59E0B", color: colors.neutral?.[900] ?? "#111827" }}
              >
                2
              </span>
            </button>
          </div>

          {/* Search */}
          <div
            className="mt-4 flex items-center gap-2 rounded-2xl border px-3 py-2"
            style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB", backgroundColor: colors.neutral?.[50] ?? "#F9FAFB" }}
          >
            <FiSearch style={{ color: colors.neutral?.[500] ?? "#6B7280" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="w-full bg-transparent text-sm outline-none"
              style={{ color: colors.neutral?.[900] ?? "#111827" }}
            />
          </div>

          {/* Categories */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {categories.map((c) => {
              const active = c === selectedCategory;
              return (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className="whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition"
                  style={{
                    backgroundColor: active ? (colors.primary ?? "#16A34A") : (colors.white ?? "#FFFFFF"),
                    color: active ? (colors.white ?? "#FFFFFF") : (colors.neutral?.[800] ?? "#1F2937"),
                    border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`,
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* List */}
      <div className="mx-auto w-full max-w-5xl px-4 py-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((dish) => (
            <div
              key={dish.id}
              className="rounded-3xl border p-4 shadow-sm transition hover:shadow-md"
              style={{
                borderColor: colors.neutral?.[200] ?? "#E5E7EB",
                backgroundColor: colors.white ?? "#FFFFFF",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                    {dish.name}
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                    {dish.desc}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-lg font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                      ₹{dish.price}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: colors.neutral?.[500] ?? "#6B7280" }}>
                      • {dish.qtyLabel}
                    </span>
                    {!dish.available && (
                      <span
                        className="ml-2 rounded-full px-2 py-1 text-xs font-bold"
                        style={{ backgroundColor: colors.neutral?.[200] ?? "#E5E7EB", color: colors.neutral?.[700] ?? "#374151" }}
                      >
                        Out of stock
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/dish/${dish.id}?table=${tableId}`)}
                  className="flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition"
                  style={{
                    backgroundColor: colors.neutral?.[900] ?? "#111827",
                    color: colors.white ?? "#FFFFFF",
                    opacity: dish.available ? 1 : 0.85,
                  }}
                >
                  View Details
                </button>

                <button
                  onClick={() => navigate(`/ar/${dish.id}?table=${tableId}`)}
                  className="flex-1 rounded-2xl px-4 py-3 text-sm font-bold transition"
                  style={{
                    backgroundColor: colors.primary ?? "#16A34A",
                    color: colors.white ?? "#FFFFFF",
                    opacity: dish.available ? 1 : 0.6,
                  }}
                  disabled={!dish.available}
                >
                  View in AR
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div
            className="mt-10 rounded-3xl border p-8 text-center"
            style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB", backgroundColor: colors.white ?? "#FFFFFF" }}
          >
            <p className="text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
              No dishes found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}