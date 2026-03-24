"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, Globe, MessageCircle, Share2, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0a0a0a", color: "#e5e5e5" }}>
      
      {/* Main Footer Grid */}
      <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "5rem 2rem 3rem", display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1.5fr", gap: "3rem" }}>
        
        {/* Brand */}
        <div>
          <Image src="/assets/main-logo.png" alt="Omkar Jewellers" width={180} height={50}
            style={{ objectFit: "contain", marginBottom: "1.5rem", filter: "brightness(2)" }} />
          <p style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "rgba(255,255,255,0.55)", marginBottom: "1.5rem", maxWidth: "300px" }}>
            Omkar Jewellers is a trusted name in Mumbai for selling old gold and certified gold valuation.
            Govt. approved gold valuers offering instant cash, BIS Hallmark verification, and doorstep services.
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              { icon: <Globe size={18} />, href: "#" },
              { icon: <MessageCircle size={18} />, href: "#" },
              { icon: <Share2 size={18} />, href: "#" },
            ].map((s, i) => (
              <a key={i} href={s.href} style={{
                width: "40px", height: "40px", borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.15)", display: "flex",
                alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.6)",
                transition: "all 0.3s"
              }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1.5rem", letterSpacing: "0.5px", fontFamily: "var(--font-outfit,'Outfit'),sans-serif", color: "#fff" }}>Company</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {["Home", "About Us", "Why Us", "Our Services", "Contact Us"].map(item => (
              <li key={item}>
                <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: "6px" }}
                  onMouseOver={e => { e.currentTarget.style.color = "var(--gold-light)"; e.currentTarget.style.paddingLeft = "6px"; }}
                  onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; e.currentTarget.style.paddingLeft = "0"; }}
                >
                  <ArrowRight size={12} /> {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1.5rem", letterSpacing: "0.5px", fontFamily: "var(--font-outfit,'Outfit'),sans-serif", color: "#fff" }}>Quick Links</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            {["Offers", "Gold Rate Today", "Sell Old Gold", "Privacy Policy", "Terms & Conditions"].map(item => (
              <li key={item}>
                <Link href="#"
                  style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.55)", transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: "6px" }}
                  onMouseOver={e => { e.currentTarget.style.color = "var(--gold-light)"; e.currentTarget.style.paddingLeft = "6px"; }}
                  onMouseOut={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; e.currentTarget.style.paddingLeft = "0"; }}
                >
                  <ArrowRight size={12} /> {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1.5rem", letterSpacing: "0.5px", fontFamily: "var(--font-outfit,'Outfit'),sans-serif", color: "#fff" }}>Get In Touch</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--gold-light)" }}>
                <Phone size={16} />
              </div>
              <div>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>Call Us</p>
                <a href="tel:+919821363022" style={{ fontSize: "0.95rem", color: "#fff", fontWeight: 500 }}>+91 98213 63022</a>
              </div>
            </li>
            <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--gold-light)" }}>
                <Mail size={16} />
              </div>
              <div>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>Email</p>
                <a href="mailto:hasmukh19849@gmail.com" style={{ fontSize: "0.9rem", color: "#fff" }}>hasmukh19849@gmail.com</a>
              </div>
            </li>
            <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--gold-light)" }}>
                <MapPin size={16} />
              </div>
              <div>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>Visit Us</p>
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
                  Shop No. 8, Marvadi Chawl, Swami Vivekananda Rd, Andheri West, Mumbai 400058
                </p>
              </div>
            </li>
            <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--gold-light)" }}>
                <Clock size={16} />
              </div>
              <div>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>Working Hours</p>
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.7)" }}>Mon - Sat: 10 AM – 8 PM</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Google Maps Embed */}
      <div style={{ padding: "0 2rem 2rem", maxWidth: "1300px", margin: "0 auto" }}>
        <div style={{
          borderRadius: "var(--radius-md, 12px)",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          height: "280px"
        }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.9397078477!2d72.8329!3d19.1334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b631c7e1e16d%3A0x9d3f2e71d7e1e16d!2sSwami%20Vivekananda%20Rd%2C%20Andheri%20West%2C%20Mumbai%2C%20Maharashtra%20400058!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.3) contrast(1.1)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Omkar Jewellers Location - Andheri West, Mumbai"
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.08)", padding: "1.5rem 2rem",
        maxWidth: "1300px", margin: "0 auto",
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem"
      }}>
        <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)" }}>&copy; 2025 Omkar Jewellers | All Rights Reserved</p>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.3)" }}>Designed with</span>
          <span style={{ color: "var(--gold)" }}>♥</span>
        </div>
      </div>
    </footer>
  );
}
