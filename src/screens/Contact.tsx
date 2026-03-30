"use client";

import React, { useEffect, useState } from "react";
import { colors } from "../common/Colors";
import customerAPI from "../common/API";
import { useSearchParams } from "react-router-dom";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const tableId = searchParams.get("tableId");

  const [contact, setContact] = useState({
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        if (!tableId) return;

        const res: any = await customerAPI(
          "GET",
          `/menu/public/menu/${tableId}`
        );

        const d = res.data.contact;
        console.log(res);

        setContact({
          email: d?.email || "",
          phone: d?.phone || "",
          address: d?.address || "",
        });
      } catch (err) {
        console.error("Failed to fetch contact", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [tableId]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: `linear-gradient(180deg, ${colors.neutral?.[50]} 0%, ${colors.neutral?.[100]} 100%)`,
      }}
    >
      <div
        className="w-full max-w-md rounded-3xl border p-6 shadow-sm"
        style={{
          backgroundColor: colors.white,
          borderColor: colors.neutral?.[200],
        }}
      >
        <h1
          className="text-xl font-extrabold"
          style={{ color: colors.neutral?.[900] }}
        >
          Contact Us
        </h1>

        <div
          className="mt-4 text-sm"
          style={{ color: colors.neutral?.[700] }}
        >
          {loading ? (
            <p>Loading contact details...</p>
          ) : (
            <>
              <p>Email: {contact.email || "Not available"}</p>
              <p className="mt-2">
                Phone: {contact.phone || "Not available"}
              </p>
              <p className="mt-2">
                Location: {contact.address || "Not available"}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}