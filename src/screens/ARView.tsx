"use client";

import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colors } from "../common/Colors";
import { FiArrowLeft, FiMaximize2 } from "react-icons/fi";

export default function ARView() {
  const nav = useNavigate();
  const { dishId } = useParams();
  const [params] = useSearchParams();
  const tableId = params.get("table") || "1";

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.neutral?.[900] ?? "#111827" }}>
      {/* Top overlay */}
      <div className="fixed left-0 right-0 top-0 z-20">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
          <button
            onClick={() => nav(-1)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-extrabold"
            style={{ backgroundColor: colors.white ?? "#fff", color: colors.neutral?.[900] ?? "#111827" }}
          >
            <FiArrowLeft />
            Back
          </button>

          <div
            className="rounded-xl px-3 py-2 text-xs font-bold"
            style={{ backgroundColor: colors.neutral?.[800] ?? "#1F2937", color: colors.white ?? "#fff" }}
          >
            Dish: {dishId} • Table #{tableId}
          </div>
        </div>
      </div>

      {/* AR canvas placeholder */}
      <div className="flex min-h-screen items-center justify-center px-4">
        <div
          className="w-full max-w-3xl rounded-3xl border p-6 text-center"
          style={{
            borderColor: colors.neutral?.[700] ?? "#374151",
            backgroundColor: colors.neutral?.[800] ?? "#1F2937",
          }}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: colors.primary ?? "#16A34A" }}>
            <FiMaximize2 style={{ color: colors.white ?? "#fff" }} />
          </div>

          <h1 className="mt-4 text-xl font-extrabold" style={{ color: colors.white ?? "#fff" }}>
            AR View (UI Placeholder)
          </h1>
          <p className="mt-2 text-sm" style={{ color: colors.neutral?.[200] ?? "#E5E7EB" }}>
            Here we will integrate WebXR / Three.js to place the realistic 3D dish model on the table.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => nav(`/cart?table=${tableId}`)}
              className="w-full rounded-2xl px-5 py-3 text-sm font-extrabold sm:flex-1"
              style={{ backgroundColor: colors.primary ?? "#16A34A", color: colors.white ?? "#fff" }}
            >
              Add to Cart
            </button>
            <button
              onClick={() => nav(`/dish/${dishId}?table=${tableId}`)}
              className="w-full rounded-2xl px-5 py-3 text-sm font-extrabold sm:flex-1"
              style={{ backgroundColor: colors.white ?? "#fff", color: colors.neutral?.[900] ?? "#111827" }}
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}