import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { colors } from "../../common/Colors";

type NavbarProps = {
  transparent?: boolean;
};

export default function Navbar({ transparent = false }: NavbarProps) {
  const navigate = useNavigate();

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: transparent
      ? isActive
        ? colors.primary
        : "rgba(255,255,255,0.90)"
      : isActive
      ? colors.primary
      : (colors.neutral[700] ?? "#374151"),
    fontWeight: 700 as const,
    textDecoration: "none",
  });

  return (
    <div
      className={`w-full px-4 sm:px-6 md:px-10 py-4 ${
        transparent ? "absolute top-0 left-0 z-50 border-b border-white/20" : "border-b"
      }`}
      style={{
        backgroundColor: transparent ? "transparent" : colors.white,
        borderColor: transparent ? "rgba(255,255,255,0.2)" : colors.neutral[200],
      }}
    >
      <div className="mx-auto max-w-[1200px] flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="font-extrabold text-lg tracking-wide"
          style={{ color: transparent ? colors.white : colors.black }}
        >
          DigiMark
        </button>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-6 text-sm">
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/services" style={linkStyle}>
            Services
          </NavLink>
          <NavLink to="/case-studies" style={linkStyle}>
            Case Studies
          </NavLink>
          <NavLink to="/about" style={linkStyle}>
            About
          </NavLink>
          <NavLink to="/contact" style={linkStyle}>
            Contact
          </NavLink>
        </div>

        {/* Right buttons (optional like screenshot) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="text-sm font-semibold transition"
            style={{
              color: transparent ? "rgba(255,255,255,0.9)" : colors.neutral[700],
            }}
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="rounded-full px-5 py-2 text-sm font-bold transition"
            style={{
              backgroundColor: colors.primary,
              color: colors.black,
            }}
          >
            Register
          </button>
        </div>

        {/* Mobile menu placeholder */}
        <button
          className="md:hidden text-sm font-semibold"
          style={{ color: transparent ? colors.white : colors.black }}
          onClick={() => {}}
        >
          Menu
        </button>
      </div>
    </div>
  );
}