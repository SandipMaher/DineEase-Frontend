"use client";

import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiMaximize2 } from "react-icons/fi";
import customerAPI, { CUSTOMER_PATH, FILE_BASE_URL } from "../common/API";
import ARModal from "../ui/components/ARModal";

// declare global {
//   namespace JSX {
//     interface IntrinsicElements {
//       "model-viewer": React.DetailedHTMLProps<
//         React.HTMLAttributes<HTMLElement>,
//         HTMLElement
//       > & {
//         src?: string;
//         ar?: boolean;
//         "ar-modes"?: string;
//         "camera-controls"?: boolean;
//         "auto-rotate"?: boolean;
//         "shadow-intensity"?: string;
//         "environment-image"?: string;
//         exposure?: string;
//       };
//     }
//   }
// }

export default function ARView() {
  const nav = useNavigate();
  const { dishId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("tableId") || params.get("table") || "1";
    const [tableNumber, setTableNumber] = useState("");
  
  
  const [dish, setDish] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // const modelUrl =
  // dish?.video && dish.video.includes(".glb")
  //   ? `${FILE_BASE_URL}${dish.video}`
  //   : null;
  const modelUrl =
  dish?.video && dish.video.includes(".glb")
    ? dish.video
    : null;

  console.log("Model URL:", modelUrl);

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

    {!loading && modelUrl ? (
     <ARModal modelUrl={modelUrl}
     onClose={() => nav(-1)}
 />
    ) : (
      <div
        className="rounded-3xl border p-6 shadow-2xl text-center"
        style={{
          borderColor: colors.neutral?.[700] ?? "#374151",
          backgroundColor: colors.neutral?.[800] ?? "#1F2937",
        }}
      >
        <p style={{ color: colors.white }}>
          3D model not available for this dish
        </p>
      </div>
    )}

  </div>
</div>
    </div>
  );
}