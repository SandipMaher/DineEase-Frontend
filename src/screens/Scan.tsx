"use client";

import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import API from "../common/API";

export default function Scan() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const tableId = params.get("table");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tableId) {
      alert("Invalid QR Code");
      return;
    }

    const verifyTable = async () => {
      try {
        // 🔥 Find which restaurant this table belongs to
        const table = await API("GET", `/tables/${tableId}`);

        if (!table?._id || !table?.restaurantId) {
          alert("Invalid Table");
          return;
        }

        // ✅ Redirect to menu with context
        navigate(
          `/menu?table=${tableId}&restro=${table.restaurantId}`,
          { replace: true }
        );
      } catch (err) {
        alert("Table not found");
      } finally {
        setLoading(false);
      }
    };

    verifyTable();
  }, [tableId, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-sm font-semibold">
        {loading ? "Verifying table..." : "Redirecting..."}
      </p>
    </div>
  );
}