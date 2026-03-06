"use client";

import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiShoppingCart } from "react-icons/fi";

const demoDishMap: Record<
  string,
  {
    id: string;
    name: string;
    price: number;
    qtyLabel: string;
    description: string;
    ingredients: string[];
    specs: { label: string; value: string }[];
  }
> = {
  d1: {
    id: "d1",
    name: "Paneer Butter Masala",
    price: 220,
    qtyLabel: "250g",
    description: "A rich, creamy tomato-based gravy with soft paneer cubes.",
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Spices", "Cashew"],
    specs: [
      { label: "Spice Level", value: "Medium" },
      { label: "Serves", value: "1–2" },
      { label: "Cuisine", value: "North Indian" },
    ],
  },
  d2: {
    id: "d2",
    name: "Veg Biryani",
    price: 180,
    qtyLabel: "1 Plate",
    description: "Aromatic basmati rice cooked with vegetables and spices.",
    ingredients: ["Basmati Rice", "Vegetables", "Whole Spices", "Herbs"],
    specs: [
      { label: "Spice Level", value: "Medium" },
      { label: "Serves", value: "1" },
      { label: "Cuisine", value: "Indian" },
    ],
  },
};

export default function DishDetails() {
  const nav = useNavigate();
  const { dishId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  const dish = (dishId && demoDishMap[dishId]) || null;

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

          <button
            onClick={() => nav("/cart")}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold"
            style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
          >
            <FiShoppingCart />
            Cart
          </button>
        </div>

        {/* Card */}
        <div
          className="mt-5 rounded-3xl border p-6 shadow-sm"
          style={{ backgroundColor: colors.white ?? "#fff", borderColor: colors.neutral?.[200] ?? "#E5E7EB" }}
        >
          {!dish ? (
            <div className="text-center">
              <p className="text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
                Dish not found.
              </p>
              <button
                onClick={() => nav(`/menu?table=${tableId}`)}
                className="mt-4 rounded-2xl px-5 py-3 text-sm font-bold"
                style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
              >
                Go to Menu
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                  Table #{tableId}
                </p>
                <h1 className="text-2xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                  {dish.name}
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="text-xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                    ₹{dish.price}
                  </span>
                  <span className="text-sm font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                    {dish.qtyLabel}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold"
                    style={{ backgroundColor: colors.neutral?.[100] ?? "#F3F4F6", color: colors.neutral?.[700] ?? "#374151" }}
                  >
                    Dine-In
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
                  {dish.description}
                </p>
              </div>

              {/* Ingredients */}
              <div className="mt-6">
                <h2 className="text-base font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                  Ingredients
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {dish.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-full px-3 py-1 text-xs font-bold"
                      style={{ backgroundColor: colors.neutral?.[100] ?? "#F3F4F6", color: colors.neutral?.[800] ?? "#1F2937" }}
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specs */}
              <div className="mt-6">
                <h2 className="text-base font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                  Specifications
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {dish.specs.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border p-4"
                      style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB", backgroundColor: colors.neutral?.[50] ?? "#F9FAFB" }}
                    >
                      <p className="text-xs font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
                        {s.label}
                      </p>
                      <p className="mt-1 text-sm font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => nav(`/ar/${dish.id}?table=${tableId}`)}
                  className="w-full rounded-2xl px-5 py-3 text-sm font-extrabold transition sm:flex-1"
                  style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
                >
                  View in AR
                </button>

                <button
                  onClick={() => nav(`/cart?table=${tableId}`)}
                  className="w-full rounded-2xl px-5 py-3 text-sm font-extrabold transition sm:flex-1"
                  style={{ backgroundColor: colors.neutral?.[900] ?? "#111827", color: colors.white ?? "#fff" }}
                >
                  Add to Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}




// return (
//   <div
//     className="min-h-screen"
//     style={{
//       background: `linear-gradient(180deg, ${colors.neutral?.[50] ?? "#F9FAFB"} 0%, ${colors.neutral?.[100] ?? "#F3F4F6"} 100%)`,
//     }}
//   >
//     <div className="mx-auto w-full max-w-md px-4 py-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <button
//           onClick={() => nav(-1)}
//           className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all active:scale-95 shadow-md"
//           style={{ 
//             backgroundColor: colors.white ?? "#fff", 
//             border: `1px solid ${colors.neutral?.[200] ?? "#E5E7EB"}`, 
//             color: colors.neutral?.[900] ?? "#111827" 
//           }}
//         >
//           <FiArrowLeft />
//           Back
//         </button>

//         <button
//           onClick={() => nav(`/cart?tableId=${tableId}`)}
//           className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all active:scale-95 shadow-md"
//           style={{ 
//             backgroundColor: colors.primary ?? "#16A34A", 
//             color: colors.white ?? "#fff" 
//           }}
//         >
//           <FiShoppingCart />
//           Cart
//         </button>
//       </div>

//       {/* Card */}
//       <div
//         className="mt-5 rounded-3xl border p-6 shadow-lg"
//         style={{ 
//           backgroundColor: colors.white ?? "#fff", 
//           borderColor: colors.neutral?.[200] ?? "#E5E7EB" 
//         }}
//       >
//         {!dish ? (
//           <div className="text-center py-8">
//             <p className="text-sm font-semibold" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
//               Dish not found.
//             </p>
//             <button
//               onClick={() => nav(`/menu?tableId=${tableId}`)}
//               className="mt-4 rounded-2xl px-5 py-3 text-sm font-bold"
//               style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
//             >
//               Go to Menu
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="flex flex-col gap-2">
//               <p className="text-xs font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
//                 Table #{tableId}
//               </p>
//               <h1 className="text-2xl font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
//                 {dish.name}
//               </h1>

//               <div className="mt-2 flex flex-wrap items-center gap-3">
//                 <span className="text-xl font-extrabold" style={{ color: colors.primary }}>
//                   ₹{dish.price}
//                 </span>
//                 {dish.qtyLabel && (
//                   <span className="text-sm font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
//                     {dish.qtyLabel}
//                   </span>
//                 )}
//                 <span
//                   className="rounded-full px-3 py-1 text-xs font-bold"
//                   style={{ backgroundColor: colors.neutral?.[100] ?? "#F3F4F6", color: colors.neutral?.[700] ?? "#374151" }}
//                 >
//                   Dine-In
//                 </span>
//               </div>

//               <p className="mt-4 text-sm leading-6" style={{ color: colors.neutral?.[700] ?? "#374151" }}>
//                 {dish.description}
//               </p>
//             </div>

//             {/* Ingredients */}
//             {dish.ingredients && dish.ingredients.length > 0 && (
//               <div className="mt-6">
//                 <h2 className="text-base font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
//                   Ingredients
//                 </h2>
//                 <div className="mt-3 flex flex-wrap gap-2">
//                   {dish.ingredients.map((ing) => (
//                     <span
//                       key={ing}
//                       className="rounded-full px-3 py-1 text-xs font-bold"
//                       style={{ backgroundColor: colors.neutral?.[100] ?? "#F3F4F6", color: colors.neutral?.[800] ?? "#1F2937" }}
//                     >
//                       {ing}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Specs */}
//             {dish.specs && dish.specs.length > 0 && (
//               <div className="mt-6">
//                 <h2 className="text-base font-bold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
//                   Specifications
//                 </h2>
//                 <div className="mt-3 grid grid-cols-2 gap-3">
//                   {dish.specs.map((s) => (
//                     <div
//                       key={s.label}
//                       className="rounded-2xl border p-4"
//                       style={{ borderColor: colors.neutral?.[200] ?? "#E5E7EB", backgroundColor: colors.neutral?.[50] ?? "#F9FAFB" }}
//                     >
//                       <p className="text-xs font-semibold" style={{ color: colors.neutral?.[600] ?? "#4B5563" }}>
//                         {s.label}
//                       </p>
//                       <p className="mt-1 text-sm font-extrabold" style={{ color: colors.neutral?.[900] ?? "#111827" }}>
//                         {s.value}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Actions */}
//             <div className="mt-8 flex flex-col gap-3">
//               <button
//                 onClick={() => nav(`/ar/${dish.id}?tableId=${tableId}`)}
//                 className="w-full rounded-2xl py-4 text-sm font-extrabold transition-all active:scale-[0.98] hover:opacity-90 shadow-lg"
//                 style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
//               >
//                 View in AR
//               </button>

//               <button
//                 onClick={() => nav(`/cart?tableId=${tableId}`)}
//                 className="w-full rounded-2xl py-4 text-sm font-extrabold transition-all active:scale-[0.98] hover:bg-gray-100 border"
//                 style={{ 
//                   backgroundColor: colors.white ?? "#fff", 
//                   color: colors.neutral?.[900] ?? "#111827",
//                   borderColor: colors.neutral?.[200] ?? "#E5E7EB"
//                 }}
//               >
//                 Add to Cart
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   </div>
// );
// }