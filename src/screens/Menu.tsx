"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiSlash } from "react-icons/fi";
import customerAPI, { CUSTOMER_PATH, FILE_BASE_URL } from "../common/API.ts"; // ✅ use customer API
import { colors } from "../common/Colors";
import ARModal from "../ui/components/ARModal";
import { FiMinus, FiPlus } from "react-icons/fi";
import { MdBlock } from "react-icons/md";
import Footer from "../ui/components/Footer.tsx";
type Dish = {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  video: string;
  isVeg: boolean;
  isAvailable: boolean;
  categoryId: {
    _id: string;
    name: string;
  };
};

export default function Menu() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tableId = params.get("tableId");

  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [arLoading, setArLoading] = useState(false);

  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantLogo, setRestaurantLogo] = useState("");
  const [restaurantLocation, setRestaurantLocation] = useState("");
  const [tableNumber, setTableNumber] = useState("");

  const [vegFilter, setVegFilter] = useState("all");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const [cartCount, setCartCount] = useState(0);

  const [arModel, setArModel] = useState<string | null>(null);

  const [refresh, setRefresh] = useState(0);

const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
};
const getCartItem = (id: string) => {
  return getCart().find((item: any) => item._id === id);
};

  // const addToCart = (dish: Dish) => {
  //   const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

  //   const itemIndex = existingCart.findIndex(
  //     (item: any) => item._id === dish._id,
  //   );

  //   if (itemIndex > -1) {
  //     existingCart[itemIndex].qty += 1;
  //   } else {
  //     existingCart.push({
  //       _id: dish._id,
  //       name: dish.name,
  //       price: dish.price,
  //       image: dish.image,
  //       qty: 1,
  //     });
  //   }

  //   localStorage.setItem("cart", JSON.stringify(existingCart));

  //   updateCartCount(); // ✅ update UI counter
  // };
const addToCart = (dish: Dish) => {
  const cart = getCart();

  const index = cart.findIndex((i: any) => i._id === dish._id);

  if (index > -1) {
    cart[index].qty += 1;
  } else {
    cart.push({
      _id: dish._id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      qty: 1,
    });
  }


  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  setRefresh((p) => p + 1); // 🔥 IMPORTANT
};

 const decQty = (id: string) => {
  const cart = getCart();

  const updated = cart
    .map((item: any) =>
      item._id === id ? { ...item, qty: item.qty - 1 } : item
    )
    .filter((item: any) => item.qty > 0);

  localStorage.setItem("cart", JSON.stringify(updated));
  updateCartCount();
  setRefresh((p) => p + 1); // 🔥 IMPORTANT
};

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    // count unique items only
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCartCount();
  }, []);


  
  // /* ================= FETCH MENU ================= */
  // useEffect(() => {
  //   if (!tableId) return;
  //   const fetchMenu = async () => {
  //     try {
  //       setLoading(true);

  //       const dishRes: any = await customerAPI(
  //         "GET",
  //         `${CUSTOMER_PATH.GetDishes}?tableId=${tableId}`,
  //       );

  //       const categoryRes: any = await customerAPI(
  //         "GET",
  //         `${CUSTOMER_PATH.GetCategories}?tableId=${tableId}`,
  //       );

  //       // If backend returns { data: [...] }
  //       const dishData = dishRes.data || dishRes;
  //       const categoryData = categoryRes.data || categoryRes;

  //       setDishes(dishData);

  //       setCategories(["All", ...categoryData.map((c: any) => c.name)]);
  //     } catch (error) {
  //       console.error("Failed to fetch menu", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchMenu();
  // }, [tableId]);

  // useEffect(() => {
  //   if (!tableId) return;

  //   const fetchTableInfo = async () => {
  //     try {
  //       const tableRes: any = await customerAPI(
  //         "GET",
  //         CUSTOMER_PATH.GetPublicTable(tableId),
  //       );

  //       const tableData = tableRes.data || tableRes;

  //       setRestaurantName(tableData.restaurantName);
  //       setTableNumber(tableData.tableNumber);
  //     } catch (err) {
  //       console.error("Failed to fetch table info", err);
  //     }
  //   };

  //   fetchTableInfo();
  // }, [tableId]);

  useEffect(() => {
    if (!tableId) return;

    const fetchMenu = async () => {
      try {
        setLoading(true);

        const res: any = await customerAPI(
          "GET",
          CUSTOMER_PATH.GetPublicMenu(tableId),
        );

        const data = res.data || res;

        setRestaurantName(data.restaurantName);
        setRestaurantLogo(data.restaurantLogo);
        setRestaurantLocation(data.restaurantLocation);
        setTableNumber(data.tableNumber);
        setDishes(data.dishes);
        setCategories(["All", ...data.categories.map((c: any) => c.name)]);
      } catch (err) {
        console.error("Menu load failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [tableId]);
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

  useEffect(() => {
    if (!dishes.length) return;

    // preload only first 2-3 dishes (safe for mobile)
    dishes.slice(0, 3).forEach((dish) => {
      if (dish.video && dish.video.includes(".glb")) {
        fetch(dish.video, { cache: "force-cache" })
          .then(() => {
            console.log("Preloaded:", dish.video);
          })
          .catch(() => {});
      }
    });
  }, [dishes]);

  /* ================= UI ================= */
  return (
   <div
    className="w-full flex justify-center px-2 sm:px-4"
    style={{ backgroundColor: colors.background }}
  >
    <div className="
      w-full 
      max-w-md 
      sm:mt-4 
      sm:rounded-3xl 
      sm:shadow-xl 
      overflow-hidden
      bg-white
      pb-24
    ">
      {/* HEADER */}
      <div
        className="sticky top-0 px-4 pt-6 pb-4 z-20"
        style={{ backgroundColor: colors.white }}
      >
        <div className="w-full px-3 sm:px-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Restaurant Logo */}
              <img
                src={restaurantLogo || "/restaurant.png"}
                alt="logo"
                className="h-10 w-10 rounded-full object-cover"
              />

              {/* Name + City */}
              <div className="flex flex-col leading-tight">
                <h1 className="text-sm sm:text-lg font-bold truncate max-w-[140px] sm:max-w-none">
                  {restaurantName || "Restaurant"}
                </h1>

                <span className="text-[10px] sm:text-xs text-gray-500 truncate max-w-[140px] sm:max-w-none">
                  📍 {restaurantLocation}
                </span>
              </div>
            </div>

            <div
              className="px-4 py-1 rounded-xl font-semibold shadow"
              style={{
                backgroundColor: colors.primary,
                color: colors.white,
              }}
            >
              Table {tableNumber || "..."}
            </div>
          </div>

          {/* SEARCH */}
          <div className="mt-4 flex items-center bg-gray-100 border rounded-full px-4 py-2"
               style={{borderColor:colors.neutral[400]}}
               >
            <FiSearch className="text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="bg-transparent w-full ml-2 outline-none text-sm"
            />
          </div>

          {/* CATEGORIES */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => {
              const active = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition border"
                  style={{
                    backgroundColor: active ? colors.primary : colors.white,
                    color: active ? colors.white : colors.neutral[700],
                    borderColor: active ? colors.primary : colors.neutral[400],
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DISH LIST */}
      <div className="px-2 sm:px-4 mt-4">
        <div className="w-full space-y-4">
          {loading && (
            <div className="text-center text-gray-500 mt-10">
              Loading menu...
            </div>
          )}

          {!loading &&
            filtered.map((dish) => {
  const hasAR = dish.video && dish.video.includes(".glb"); 
  const cartEntry = getCartItem(dish._id);

  return(
              
              <div
                key={dish._id}
                className="p-3 flex gap-3 items-center rounded-2xl items-start"
                style={{
                  backgroundColor: colors.card,
                  boxShadow: colors.shadow,
                }}
              >
                <img
                  src={dish.image || "/foodimage.jpg"}
                  alt={dish.name}
                  className="w-20 h-20 rounded-full object-cover border shadow-sm flex-shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between min-w-0 gap-5">
                  <div className="flex items-center justify-between gap-2">
                    {/* Name + Veg Icon */}
                    <div className="flex items-center gap-2 ">
                      {/* Veg / NonVeg Icon */}
                      <div
                        className="w-4 h-4 border rounded-sm flex items-center justify-center"
                        style={{
                          borderColor: dish.isVeg ? "#16a34a" : "#dc2626",
                        }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: dish.isVeg ? "#16a34a" : "#dc2626",
                          }}
                        />
                      </div>

                      <h3 className="font-bold text-sm sm:text-base truncate">
                        {dish.name}
                      </h3>
                    </div>

                    {/* Price */}
                    <p
                      className="font-semibold text-sm whitespace-nowrap"
                      style={{ color: colors.textPrimary }}
                    >
                      ₹{dish.price}
                    </p>
                  </div>

                  {/* Side-by-side buttons - exactly like your original */}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => {
                         if (!hasAR) return;

                        setArLoading(true);
                        setArModel(dish.video);

                        setTimeout(() => {
                          setArLoading(false);
                        }, 1500);
                      }}
                      disabled={!hasAR}
                      className="flex-1 h-[40px] flex items-center justify-center text-xs sm:text-sm rounded-2xl font-semibold border"
                      style={{
                backgroundColor: hasAR ? colors.neutral[200] : "#e5e7eb",
                color: hasAR ? colors.textPrimary : colors.neutral[500],
                borderColor: colors.neutral[400],
                cursor: hasAR ? "pointer" : "not-allowed",
                opacity: hasAR ? 1 : 0.6,
              }}
                    >
                      {hasAR ? "View in AR" : " ⃠ View in AR"}
                    </button>

                    {/* <button
                      onClick={() => addToCart(dish)}
                      className="flex-1 text-xs sm:text-sm py-2 rounded-xl font-semibold 
                      hover:bg-gray-300 hover:shadow-md 
                      active:scale-95 active:translate-y-[1px] active:shadow-inner
                      transition-all duration-150"
                      style={{
                        backgroundColor: colors.primary,
                        color: colors.white,
                      }}
                    >
                      Add to Cart
                    </button> */}
                    {cartEntry ? (
  <div className="flex-1 h-[40px] flex items-center justify-between bg-white border rounded-2xl"
       style={{
        borderColor:colors.primary
       }}>
    <button
      onClick={() => decQty(dish._id)}
      className="h-8 w-8 flex items-center justify-center font-bold"
    >
      <FiMinus size={14} />
    </button>

    <span className="text-sm font-bold text-green-600">
      {cartEntry.qty}
    </span>

    <button
      onClick={() => addToCart(dish)}
      className="h-8 w-8 flex items-center justify-center font-bold text-green-600"
    >
      <FiPlus size={14} />
    </button>
  </div>
) : (
  <button
    onClick={() => addToCart(dish)}
    className="flex-1 h-[40px] text-xs sm:text-sm rounded-2xl font-semibold"
    style={{
      backgroundColor: colors.primary,
      color: colors.white,
    }}
  >
    Add to Cart
  </button>
)}
                  </div>
                </div>
              </div>
  );
})}

          {!loading && filtered.length === 0 && (
            <div className="text-center text-gray-500 mt-10">
              No dishes found.
            </div>
          )}
        </div>
      </div>

      {/* FOOTER LINE
<div className="text-center py-6 text-sm font-medium text-gray-500">
  <Footer/>
</div> */}

      {/* FLOATING CART */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <button
          onClick={() => navigate(`/cart?tableId=${tableId}`)}
          className="relative text-white w-14 h-14 flex items-center justify-center rounded-full shadow-xl transition-all active:scale-90"
          style={{
            backgroundColor: colors.primary,
            color: colors.white,
          }}
        >
          <FiShoppingCart size={24} />

          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
      {arLoading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white px-6 py-4 rounded-xl shadow-lg text-center">
            <div className="animate-spin w-6 h-6 border-2 border-gray-300 border-t-green-500 rounded-full mx-auto mb-2" />
            <p className="text-sm font-medium">Opening AR...</p>
          </div>
        </div>
      )}
      {arModel && (
        <ARModal
          modelUrl={arModel}
          onClose={() => {
            setArModel(null);
            setArLoading(false);
          }}
        />
      )}
    </div>
    </div>
  );
}
