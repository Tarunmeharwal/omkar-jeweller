"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft, ChevronRight, Star, Heart, Eye, ShoppingCart,
  ShieldCheck, Award, Banknote, Clock, Truck, BadgeCheck,
  Sparkles, ArrowRight, Phone, MessageCircle, MapPin,
  CalendarCheck, CheckCircle, Gem, Scale, HandCoins, Home as HomeIcon
} from "lucide-react";

/* ====== DATA ====== */
const slides = [
  { id: 1, image: "/hero_jewellery.png", subtitle: "Govt. Approved Gold Valuer", title: "Get the True Worth of Your Gold", desc: "Trusted gold valuation & instant payouts since 2011 in Andheri West, Mumbai.", cta: "Call Now", ctaIcon: <Phone size={16} /> },
  { id: 2, image: "/ring_collection.png", subtitle: "BIS Certified Jewellery", title: "Trusted Old Gold Buyer", desc: "Sell your gold with 100% transparency. Best market rates guaranteed.", cta: "WhatsApp Us", ctaIcon: <MessageCircle size={16} /> },
  { id: 3, image: "/bracelet_gold.png", subtitle: "Best Gold Rates in Andheri West", title: "Instant Valuation & Payout", desc: "Free evaluation, certified methods, and cash in hand — no waiting.", cta: "Get Valuation", ctaIcon: <Scale size={16} /> },
];

const services = [
  { icon: <HandCoins size={32} />, title: "Old Gold Buying", desc: "We offer the best market value for your old or unused gold with instant cash and a transparent process.", color: "#d4af37" },
  { icon: <Gem size={32} />, title: "Gold Selling", desc: "Buy BIS certified gold jewellery and bars at competitive prices with full purity guarantee.", color: "#b8860b" },
  { icon: <Scale size={32} />, title: "Gold Valuation", desc: "Government approved gold valuer providing accurate, certified valuation reports for all needs.", color: "#cd9b1d" },
  { icon: <Truck size={32} />, title: "Doorstep Services", desc: "Secure doorstep gold buying and valuation services across Mumbai. We come to you.", color: "#8b6914" },
];

const whyChoose = [
  { icon: <Clock size={30} />, title: "14+ Years of Trust", desc: "Since 2011, we've been a trusted name in gold valuation and jewellery services across Mumbai." },
  { icon: <Award size={30} />, title: "Govt. Approved Valuer", desc: "Officially recognized for providing certified gold valuation reports for legal, financial, and personal needs." },
  { icon: <Banknote size={30} />, title: "Best Market Price", desc: "We ensure the highest possible rates for your gold, based on real-time live market prices." },
  { icon: <BadgeCheck size={30} />, title: "BIS Hallmark Certified", desc: "We deal in only 100% genuine and certified jewellery with full transparency and trust." },
  { icon: <Truck size={30} />, title: "Doorstep Service", desc: "No need to travel — our team reaches your doorstep across Mumbai for buying and valuation." },
];

const processSteps = [
  { step: 1, title: "Bring Your Gold", desc: "Bring your gold or request a doorstep visit." },
  { step: 2, title: "Expert Evaluation", desc: "We evaluate your gold using certified methods." },
  { step: 3, title: "Govt. Certificate", desc: "You receive a government-approved valuation certificate." },
  { step: 4, title: "Best Market Price", desc: "We offer you the best market price based on live rates." },
  { step: 5, title: "Instant Cash", desc: "Get instant cash on the spot with a valid invoice." },
];

const testimonials = [
  { id: 1, text: "Excellent service! Very responsive on WhatsApp and professional staff. Got the best value for my old gold.", name: "Raj Malhotra", location: "Mumbai" },
  { id: 2, text: "Great experience from start to finish. Transparent valuation and instant payment. Highly recommended!", name: "Sneha Kapoor", location: "Andheri West" },
  { id: 3, text: "Prompt support and smooth service. The doorstep visit was very convenient. I will use again!", name: "Amit Singh", location: "Borivali" },
];

const categories = [
  { name: "Earrings", img: "/earrings_collection.png" },
  { name: "Finger Rings", img: "/ring_collection.png" },
  { name: "Pendants", img: "/hero_jewellery.png" },
  { name: "Mangalsutra", img: "/mangalsutra.png" },
  { name: "Bracelets", img: "/bracelet_gold.png" },
  { name: "Bangles", img: "/bracelet_gold.png" },
  { name: "Chains", img: "/hero_jewellery.png" },
];

const products = [
  { id: 1, name: "Royal Kundan Ring", price: "₹45,000", oldPrice: "₹52,000", badge: "Bestseller", img: "/ring_collection.png", rating: 4.8, reviews: 124 },
  { id: 2, name: "Diamond Drop Earrings", price: "₹32,500", oldPrice: "₹38,000", badge: "New", img: "/earrings_collection.png", rating: 4.9, reviews: 87 },
  { id: 3, name: "Bridal Necklace Set", price: "₹1,25,000", oldPrice: "₹1,45,000", badge: "Trending", img: "/hero_jewellery.png", rating: 5.0, reviews: 203 },
  { id: 4, name: "Gold Bracelet Heritage", price: "₹65,000", oldPrice: "₹72,000", badge: "", img: "/bracelet_gold.png", rating: 4.7, reviews: 56 },
  { id: 5, name: "Classic Mangalsutra", price: "₹28,500", oldPrice: "₹33,000", badge: "Popular", img: "/mangalsutra.png", rating: 4.8, reviews: 178 },
  { id: 6, name: "Solitaire Promise Ring", price: "₹78,000", oldPrice: "₹85,000", badge: "", img: "/ring_collection.png", rating: 4.9, reviews: 92 },
];

/* ====== COMPONENT ====== */
export default function Main() {
  const [cs, setCs] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCs(p => (p + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const next = () => setCs(p => (p + 1) % slides.length);
  const prev = () => setCs(p => (p === 0 ? slides.length - 1 : p - 1));

  return (
    <main>

      {/* ===== HERO SLIDER ===== */}
      <section style={{ height: "92vh", position: "relative", overflow: "hidden" }}>
        {slides.map((s, i) => (
          <div key={s.id} style={{
            position: "absolute", inset: 0,
            opacity: i === cs ? 1 : 0,
            transition: "opacity 1.2s ease, transform 8s linear",
            transform: i === cs ? "scale(1.06)" : "scale(1)",
            zIndex: i === cs ? 1 : 0,
          }}>
            <Image src={s.image} alt={s.title} fill style={{ objectFit: "cover", objectPosition: "center" }} priority={i === 0} />
            <div className="hero-overlay" style={{ position: "absolute", inset: 0 }} />
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              transform: `translate(-50%, -50%) translateY(${i === cs ? "0" : "20px"})`,
              opacity: i === cs ? 1 : 0, transition: "all 0.8s ease 0.4s",
              textAlign: "center", color: "#fff", width: "100%", maxWidth: "800px", padding: "0 2rem"
            }}>
              <span style={{
                display: "inline-block", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
                padding: "6px 20px", borderRadius: "var(--radius-full, 50px)", fontSize: "0.82rem",
                letterSpacing: "1px", marginBottom: "1.2rem", border: "1px solid rgba(255,255,255,0.2)"
              }}>{s.subtitle}</span>
              <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)", margin: "0 0 1rem", lineHeight: 1.15, textShadow: "0 4px 30px rgba(0,0,0,0.4)" }}>
                {s.title}
              </h2>
              <p style={{ fontSize: "1.05rem", opacity: 0.85, maxWidth: "600px", margin: "0 auto 2rem", lineHeight: 1.6 }}>{s.desc}</p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <a href="tel:+919821363022" className="btn-gold" style={{ textDecoration: "none" }}>
                  <Phone size={16} /> Call Now
                </a>
                <a href="https://wa.me/919821363022" target="_blank" rel="noopener noreferrer" className="btn-white" style={{ textDecoration: "none" }}>
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        ))}
        <div style={{ position: "absolute", inset: 0, zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 2rem", pointerEvents: "none" }}>
          {[prev, next].map((fn, idx) => (
            <button key={idx} onClick={fn} style={{
              pointerEvents: "auto", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "50%", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", cursor: "pointer", backdropFilter: "blur(8px)", transition: "all 0.3s"
            }}
              onMouseOver={e => { e.currentTarget.style.background = "var(--gold, #b8860b)"; e.currentTarget.style.borderColor = "var(--gold, #b8860b)"; }}
              onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; }}
            >
              {idx === 0 ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
            </button>
          ))}
        </div>
        <div style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", gap: "8px" }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCs(i)} style={{
              width: i === cs ? "32px" : "10px", height: "4px", borderRadius: "3px",
              background: i === cs ? "var(--gold-light, #f3e5ab)" : "rgba(255,255,255,0.5)",
              border: "none", cursor: "pointer", transition: "all 0.4s ease"
            }} />
          ))}
        </div>
      </section>

      {/* ===== MARQUEE TRUST STRIP ===== */}
      <div style={{ background: "#111", padding: "14px 0" }} className="marquee-wrap">
        <div className="marquee-inner">
          {[...Array(2)].map((_, rep) => (
            <React.Fragment key={rep}>
              <span>✦ BIS Hallmark Certified</span>
              <span>✦ Govt. Approved Gold Valuers</span>
              <span>✦ Instant Cash for Gold</span>
              <span>✦ Free Doorstep Service Mumbai</span>
              <span>✦ 14+ Years of Trust</span>
              <span>✦ Live Gold Rates</span>
              <span>✦ We Buy Gold • Silver • Diamonds</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--white, #fff)" }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>Featured Products</h2>
            <p>Handpicked masterpieces — BIS certified and hallmark verified</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {products.map(p => (
              <div key={p.id} className="product-card">
                <div className="p-img-wrap" style={{ position: "relative", height: "280px" }}>
                  <Image src={p.img} alt={p.name} fill style={{ objectFit: "cover" }} />
                  {p.badge && <span className="p-badge">{p.badge}</span>}
                  <button className="p-wish" aria-label="Add to Wishlist"><Heart size={16} /></button>
                  <div className="p-quick-actions">
                    <button style={{ background: "var(--gold, #b8860b)", color: "#fff", border: "none", borderRadius: "var(--radius-full, 50px)", padding: "8px 20px", fontSize: "0.8rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <ShoppingCart size={14} /> Add to Cart
                    </button>
                    <button style={{ background: "#fff", color: "var(--fg, #1a1a1a)", border: "none", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "var(--shadow-sm, 0 2px 8px rgba(0,0,0,0.04))" }}>
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-body">
                  <h4>{p.name}</h4>
                  <div className="p-price">
                    <span className="current">{p.price}</span>
                    <span className="old">{p.oldPrice}</span>
                  </div>
                  <div className="p-rating">
                    {[...Array(5)].map((_, si) => <Star key={si} size={13} fill="currentColor" />)}
                    <span style={{ marginLeft: "4px", color: "var(--fg-muted, #777)", fontSize: "0.8rem" }}>{p.rating} ({p.reviews})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <button className="btn-outline-gold">View All Products <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      {/* ===== SHOP BY CATEGORIES ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--bg, #fdfcf9)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>Find Your Perfect Match</h2>
            <p>Browse our curated jewellery categories handpicked for every occasion</p>
          </div>
          <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
            {categories.map((c, i) => (
              <div key={i} className="cat-circle">
                <div className="cat-img">
                  <Image src={c.img} alt={c.name} fill style={{ objectFit: "cover" }} />
                </div>
                <p>{c.name}</p>
              </div>
            ))}
            <div className="cat-circle">
              <div className="cat-img" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "var(--gold-gradient, linear-gradient(135deg, #d4af37, #b8860b))" }}>
                <ArrowRight size={28} color="#fff" />
              </div>
              <p>View All</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT US ===== */}
      <section id="about" style={{ display: "flex", flexWrap: "wrap", minHeight: "50vh" }}>
        <div style={{
          flex: "1 1 500px", padding: "5rem 8%",
          background: "var(--gold-gradient, linear-gradient(135deg, #d4af37, #b8860b))", color: "#fff",
          display: "flex", flexDirection: "column", justifyContent: "center"
        }}>
          <p style={{ textTransform: "uppercase", letterSpacing: "3px", fontSize: "0.8rem", opacity: 0.8, marginBottom: "0.8rem" }}>About Us</p>
          <h2 style={{ fontSize: "2.2rem", marginBottom: "1.5rem", lineHeight: 1.25 }}>
            Omkar Jewellers — Govt. Approved Gold Valuer & Old Gold Buyer in Mumbai
          </h2>
          <p style={{ fontSize: "1rem", lineHeight: 1.8, marginBottom: "1rem", opacity: 0.92 }}>
            Welcome to Omkar Jewellers, your trusted destination for buying and selling gold in Andheri West, Mumbai, since 2011. We are known for honest, transparent, and government-approved gold valuation services.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem", opacity: 0.92 }}>
            We are a BIS-certified gold shop and Govt. Approved Gold Valuer, offering accurate and reliable valuation certificates. Our clients include individuals, legal firms, banks, and financial institutions.
          </p>
          <div><button className="btn-white">Know More <ArrowRight size={16} /></button></div>
        </div>
        <div style={{ flex: "1 1 500px", minHeight: "50vh", position: "relative" }}>
          <Image src="/bracelet_gold.png" alt="About Omkar Jewellers" fill style={{ objectFit: "cover" }} />
        </div>
      </section>

      {/* ===== OUR SERVICES ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--bg, #fdfcf9)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Experience trust, transparency, and professionalism in every service we offer</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <div key={i} style={{
                background: "var(--white, #fff)", borderRadius: "var(--radius-md, 12px)",
                padding: "2.5rem 2rem", transition: "all 0.35s",
                border: "1px solid rgba(0,0,0,0.04)", position: "relative", overflow: "hidden"
              }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 15px 50px rgba(0,0,0,0.1)"; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{
                  position: "absolute", top: "-20px", right: "-20px", width: "80px", height: "80px",
                  borderRadius: "50%", background: s.color, opacity: 0.06
                }} />
                <div style={{
                  width: "60px", height: "60px", borderRadius: "var(--radius-md, 12px)",
                  background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "1.5rem", color: s.color
                }}>
                  {s.icon}
                </div>
                <h4 style={{ fontSize: "1.2rem", marginBottom: "0.8rem", color: "var(--fg, #1a1a1a)", fontFamily: "var(--font-cormorant, 'Cormorant Garamond'), serif", fontWeight: 600 }}>{s.title}</h4>
                <p style={{ fontSize: "0.9rem", color: "var(--fg-muted, #777)", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CALL US CTA STRIP ===== */}
      <section style={{ background: "#111", padding: "3rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
          <div style={{ color: "#fff" }}>
            <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.3rem", textTransform: "uppercase", letterSpacing: "2px" }}>Call us anytime</p>
            <h3 style={{ fontSize: "2rem", letterSpacing: "1px" }}>+91 98213 63022</h3>
          </div>
          <a href="tel:+919821363022" className="btn-gold" style={{ textDecoration: "none" }}>
            <Phone size={16} /> Contact Now
          </a>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--white, #fff)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>Why Choose Us</h2>
            <p>Trusted by thousands of families across Mumbai since 2011</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {whyChoose.map((item, i) => (
              <div key={i} className="trust-item">
                <div className="t-icon">{item.icon}</div>
                <h4 style={{ fontSize: "1.05rem", fontFamily: "var(--font-cormorant, 'Cormorant Garamond'), serif", fontWeight: 600, marginBottom: "0.5rem", color: "var(--fg, #1a1a1a)" }}>{item.title}</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--fg-muted, #777)", lineHeight: 1.55 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>




      {/* ===== OUR PROCESS ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--bg, #fdfcf9)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>Our Process</h2>
            <p>Sell your old gold seamlessly with our transparent 5-step methodology</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {processSteps.map(s => (
              <div key={s.step} className="step-card">
                <div className="step-num">{s.step}</div>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "0.8rem", color: "var(--fg, #1a1a1a)", fontFamily: "var(--font-cormorant, 'Cormorant Garamond'), serif", fontWeight: 600 }}>{s.title}</h4>
                <p style={{ fontSize: "0.88rem", color: "var(--fg-muted, #777)", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ===== TESTIMONIALS ===== */}
      <section style={{ padding: "5rem 2rem", background: "var(--bg, #fdfcf9)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-title">
            <h2>What Our Clients Say</h2>
            <p>Real feedback from our satisfied customers</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {testimonials.map(t => (
              <div key={t.id} className="testi-card">
                <div style={{ display: "flex", gap: "3px", marginBottom: "1.2rem", color: "var(--gold, #b8860b)" }}>
                  {[...Array(5)].map((_, si) => <Star key={si} size={16} fill="currentColor" />)}
                </div>
                <p style={{ fontSize: "1rem", color: "#555", fontStyle: "italic", marginBottom: "1.5rem", lineHeight: 1.7, position: "relative", zIndex: 1 }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "50%",
                    background: "var(--gold-gradient, linear-gradient(135deg, #d4af37, #b8860b))", color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.1rem", fontWeight: 700
                  }}>{t.name[0]}</div>
                  <div>
                    <h4 style={{ fontSize: "0.95rem", fontFamily: "var(--font-cormorant, 'Cormorant Garamond'), serif", fontWeight: 600, color: "var(--fg, #1a1a1a)" }}>{t.name}</h4>
                    <p style={{ fontSize: "0.8rem", color: "var(--fg-muted, #777)" }}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section style={{ background: "var(--gold-gradient, linear-gradient(135deg, #d4af37, #b8860b))", padding: "4rem 2rem", textAlign: "center", color: "#fff" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>Secure the Best Value for Your Gold</h2>
          <p style={{ fontSize: "1.05rem", opacity: 0.9, marginBottom: "2rem", lineHeight: 1.6 }}>
            Instant payouts, certified valuation, and unmatched trust. Connect now!
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="tel:+919821363022" className="btn-white" style={{ textDecoration: "none" }}>
              <Phone size={16} /> Call Now
            </a>
            <a href="https://wa.me/919821363022" target="_blank" rel="noopener noreferrer" className="btn-white" style={{ textDecoration: "none" }}>
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
