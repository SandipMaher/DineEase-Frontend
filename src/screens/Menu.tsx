"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import customerAPI, {
  CUSTOMER_PATH,
  FILE_BASE_URL,
} from "../common/api"; // ✅ use customer API

type Dish = {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isAvailable: boolean;
  categoryId: {
    _id: string;
    name: string;
  };
};

export default function Menu() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "05";

  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  /* ================= FETCH MENU ================= */
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);

        const dishRes: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetDishes
        );

        const categoryRes: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetCategories
        );

        // If backend returns { data: [...] }
        const dishData = dishRes.data || dishRes;
        const categoryData = categoryRes.data || categoryRes;

        setDishes(dishData);

        setCategories([
          "All",
          ...categoryData.map((c: any) => c.name),
        ]);
      } catch (error) {
        console.error("Failed to fetch menu", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  /* ================= FILTER ================= */
  const filtered = useMemo(() => {
    return dishes.filter((d) => {
      const categoryMatch =
        selectedCategory === "All"
          ? true
          : d.categoryId?.name === selectedCategory;

      const q = query.toLowerCase();

      const searchMatch =
        q.length === 0
          ? true
          : d.name.toLowerCase().includes(q) ||
            d.description.toLowerCase().includes(q);

      return categoryMatch && searchMatch && d.isAvailable;
    });
  }, [selectedCategory, query, dishes]);

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      {/* HEADER */}
      <div className="sticky top-0 bg-white px-4 pt-6 pb-4 shadow-sm z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-yellow-500 flex items-center justify-center text-white font-bold">
              🍽
            </div>
            <h1 className="text-lg font-bold">The Golden Grill</h1>
          </div>

          <div className="bg-green-600 text-white px-4 py-1 rounded-xl font-semibold shadow">
            Table {tableId}
          </div>
        </div>

        {/* SEARCH */}
        <div className="mt-4 flex items-center bg-gray-100 rounded-full px-4 py-2">
          <FiSearch className="text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dishes..."
            className="bg-transparent w-full ml-2 outline-none text-sm"
          />
        </div>

        {/* CATEGORIES */}
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active
                    ? "bg-green-600 text-white"
                    : "bg-white border text-gray-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* DISH LIST */}
      <div className="px-4 mt-4 space-y-4">
        {loading && (
          <div className="text-center text-gray-500 mt-10">
            Loading menu...
          </div>
        )}

        {!loading &&
          filtered.map((dish) => (
            <div
              key={dish._id}
              className="bg-white rounded-2xl shadow p-3 flex gap-3"
            >
              <img
                src={
                  dish.image
                    ? `${FILE_BASE_URL}${dish.image}`
                    : "/foodimage.jpg"
                }
                alt={dish.name}
                className="w-24 h-24 rounded-xl object-cover"
              />

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base">
                    {dish.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    ₹{dish.price}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {dish.description}
                  </p>
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() =>
                      navigate(
                        `/ar/${dish._id}?table=${tableId}`
                      )
                    }
                    className="flex-1 bg-green-600 text-white text-sm py-2 rounded-xl font-semibold"
                  >
                    View in AR
                  </button>

                  <button className="flex-1 bg-gray-200 text-gray-800 text-sm py-2 rounded-xl font-semibold">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}

        {!loading && filtered.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            No dishes found.
          </div>
        )}
      </div>

      {/* FLOATING CART */}
      <button
        onClick={() =>
          navigate(`/cart?table=${tableId}`)
        }
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg"
      >
        <FiShoppingCart size={22} />
      </button>
    </div>
  );
}