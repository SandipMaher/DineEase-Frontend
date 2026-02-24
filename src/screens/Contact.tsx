"use client";

import React from "react";
import { colors } from "../common/Colors";
export default function Contact() {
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

        <div className="mt-4 text-sm" style={{ color: colors.neutral?.[700] }}>
          <p>Email: support@arrestaurant.com</p>
          <p className="mt-2">Phone: +91 9876543210</p>
          <p className="mt-2">Location: Your Restaurant Address</p>
        </div>
      </div>
    </div>
  );
}