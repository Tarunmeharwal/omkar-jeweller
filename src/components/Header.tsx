"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search, Heart, User, ShoppingBag, Phone,
  LayoutGrid, Sparkles, Diamond, Gem,
  Sun, Layers, Users, Gift, MoreHorizontal, Circle, Truck, ChevronDown
} from "lucide-react";

const categories = [
  { name: "All Jewellery", icon: <LayoutGrid size={16} /> },
  { name: "Gold", icon: <Circle size={16} /> },
  { name: "Diamond", icon: <Diamond size={16} /> },
  { name: "Earrings", icon: <Sparkles size={16} /> },
  { name: "Rings", icon: <Gem size={16} /> },
  { name: "Daily Wear", icon: <Sun size={16} /> },
  { name: "Collections", icon: <Layers size={16} /> },
  { name: "Wedding", icon: <Users size={16} /> },
  { name: "Gifting", icon: <Gift size={16} /> },
  { name: "More", icon: <MoreHorizontal size={16} /> },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "all 0.35s ease" }}>

      {/* Top Announcement Bar */}
      <div style={{
        background: "var(--gold-gradient)",
        color: "#fff",
        textAlign: "center",
        padding: "8px 2rem",
        fontSize: "0.82rem",
        fontWeight: 500,
        letterSpacing: "0.5px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        transition: "all 0.3s",
        height: scrolled ? "0px" : "36px",
        overflow: "hidden",
        opacity: scrolled ? 0 : 1
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Truck size={14} /> Free Shipping on Orders Above ₹5,000
        </span>
        <span>|</span>
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Phone size={14} /> Call: +91 98213 63022
        </span>
      </div>

      {/* Main Header */}
      <div style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.97)" : "#fff",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.06)" : "0 1px 0 rgba(0,0,0,0.06)",
        transition: "all 0.35s ease"
      }}>
        <div style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: scrolled ? "0.8rem 2rem" : "1.1rem 2rem",
          display: "grid",
          gridTemplateColumns: "1fr 2.2fr 1fr",
          alignItems: "center",
          gap: "1rem",
          transition: "padding 0.3s ease"
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/assets/main-logo.png"
              alt="Omkar Jewellers"
              width={170}
              height={48}
              style={{ objectFit: "contain", transition: "all 0.3s", transform: scrolled ? "scale(0.9)" : "scale(1)" }}
              priority
            />
          </Link>

          {/* Search */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: searchFocused ? "#fff" : "#f7f5f0",
              border: searchFocused ? "2px solid var(--gold)" : "2px solid transparent",
              borderRadius: "50px",
              padding: "10px 22px",
              width: "100%",
              maxWidth: "550px",
              transition: "all 0.3s ease",
              boxShadow: searchFocused ? "0 4px 20px rgba(184,134,11,0.12)" : "none"
            }}>
              <Search size={18} style={{ color: searchFocused ? "var(--gold)" : "#999", marginRight: "10px", transition: "color 0.3s" }} />
              <input
                type="text"
                placeholder="Search gold, diamond, rings, earrings..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  width: "100%",
                  fontSize: "0.92rem",
                  color: "#333",
                  fontFamily: "inherit"
                }}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "1.2rem" }}>
            <Link href="/wishlist" aria-label="Wishlist"
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", color: "#555", transition: "all 0.2s", fontSize: "0.7rem" }}
              onMouseOver={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.color = "#555"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Heart size={22} strokeWidth={1.5} />
              <span style={{ fontFamily: "inherit" }}>Wishlist</span>
            </Link>

            <Link href="/login" aria-label="Login"
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", color: "#555", transition: "all 0.2s", fontSize: "0.7rem" }}
              onMouseOver={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.color = "#555"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <User size={22} strokeWidth={1.5} />
              <span style={{ fontFamily: "inherit" }}>Account</span>
            </Link>

            <Link href="/cart" aria-label="Cart"
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", color: "#555", transition: "all 0.2s", fontSize: "0.7rem", position: "relative" }}
              onMouseOver={e => { e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.color = "#555"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ position: "relative" }}>
                <ShoppingBag size={22} strokeWidth={1.5} />
                <span style={{
                  position: "absolute", top: "-5px", right: "-8px", fontSize: "0.6rem",
                  background: "var(--maroon)", color: "#fff", width: "17px", height: "17px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  borderRadius: "50%", fontWeight: "bold"
                }}>0</span>
              </div>
              <span style={{ fontFamily: "inherit" }}>Cart</span>
            </Link>
          </div>
        </div>

        {/* Category Bar */}
        <div style={{
          borderTop: "1px solid #f0ede6",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: scrolled ? "0" : "0 2rem",
          height: scrolled ? "0px" : "52px",
          overflow: "hidden",
          opacity: scrolled ? 0 : 1,
          transition: "all 0.35s ease",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem"
        }}>
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={`#${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                color: "#555",
                fontSize: "0.88rem",
                fontWeight: 500,
                borderRadius: "var(--radius-full)",
                transition: "all 0.25s",
                whiteSpace: "nowrap"
              }}
              onMouseOver={e => {
                e.currentTarget.style.backgroundColor = "var(--cream)";
                e.currentTarget.style.color = "var(--gold-dark)";
              }}
              onMouseOut={e => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#555";
              }}
            >
              {cat.icon}
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
