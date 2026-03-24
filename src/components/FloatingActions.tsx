"use client";
import React, { useState } from "react";
import { MessageCircle, X, CalendarCheck, User, Phone, Mail, Clock, MapPin, ChevronRight, CheckCircle } from "lucide-react";

export default function FloatingActions() {
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", time: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowModal(false);
      setForm({ name: "", phone: "", email: "", date: "", time: "", service: "", message: "" });
    }, 3000);
  };

  return (
    <>
      {/* WhatsApp Floating Button — Bottom Left */}
      <a
        href="https://wa.me/919821363022?text=Hi%20Omkar%20Jewellers%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: "fixed",
          bottom: "28px",
          left: "28px",
          zIndex: 999,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)",
          cursor: "pointer",
          transition: "all 0.3s ease",
          animation: "pulseWhatsapp 2s ease infinite",
        }}
        onMouseOver={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(37,211,102,0.5)"; }}
        onMouseOut={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.4)"; }}
      >
        {/* WhatsApp SVG Icon */}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* WhatsApp label tooltip */}
      <div style={{
        position: "fixed",
        bottom: "40px",
        left: "100px",
        zIndex: 998,
        background: "#fff",
        padding: "8px 16px",
        borderRadius: "8px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
        fontSize: "0.82rem",
        fontWeight: 500,
        color: "#333",
        pointerEvents: "none",
        animation: "fadeInTooltip 0.5s ease forwards 2s",
        opacity: 0,
      }}>
        Chat with us! 💬
      </div>

      {/* Appointment Floating Button — Bottom Right */}
      <button
        onClick={() => setShowModal(true)}
        aria-label="Book Appointment"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "var(--gold-gradient)",
          color: "#fff",
          border: "none",
          borderRadius: "var(--radius-full, 50px)",
          padding: "14px 28px",
          fontSize: "0.9rem",
          fontWeight: 600,
          boxShadow: "0 4px 25px rgba(184,134,11,0.35)",
          cursor: "pointer",
          transition: "all 0.3s ease",
          letterSpacing: "0.3px",
        }}
        onMouseOver={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 35px rgba(184,134,11,0.45)"; }}
        onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 25px rgba(184,134,11,0.35)"; }}
      >
        <CalendarCheck size={18} />
        Book Appointment
      </button>

      {/* Modal Overlay */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            animation: "fadeInModal 0.3s ease",
          }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          {/* Backdrop */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }} />

          {/* Modal Content */}
          <div style={{
            position: "relative",
            background: "#fff",
            borderRadius: "var(--radius-lg, 20px)",
            width: "100%",
            maxWidth: "520px",
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "0 25px 80px rgba(0,0,0,0.2)",
            animation: "scaleInModal 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}>

            {/* Modal Header */}
            <div style={{
              background: "var(--gold-gradient)",
              padding: "2rem 2rem 1.5rem",
              borderRadius: "var(--radius-lg, 20px) var(--radius-lg, 20px) 0 0",
              color: "#fff",
              position: "relative"
            }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  position: "absolute", top: "16px", right: "16px",
                  background: "rgba(255,255,255,0.2)", border: "none",
                  borderRadius: "50%", width: "36px", height: "36px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", cursor: "pointer", transition: "all 0.2s"
                }}
                onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.35)"}
                onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
              >
                <X size={18} />
              </button>
              <CalendarCheck size={32} style={{ marginBottom: "0.8rem", opacity: 0.9 }} />
              <h3 style={{ fontSize: "1.5rem", marginBottom: "0.3rem", fontFamily: "var(--font-playfair,'Playfair Display'),serif" }}>Book an Appointment</h3>
              <p style={{ fontSize: "0.88rem", opacity: 0.85 }}>Fill in your details & we&apos;ll get back to you shortly</p>
            </div>

            {/* Form */}
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ padding: "2rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

                  {/* Name */}
                  <div>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      <User size={14} /> Full Name *
                    </label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter your full name"
                      style={{
                        width: "100%", padding: "12px 16px", border: "2px solid #eee",
                        borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                        outline: "none", transition: "border-color 0.3s", fontFamily: "inherit"
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                      onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      <Phone size={14} /> Phone Number *
                    </label>
                    <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98XXXXXXXX" type="tel"
                      style={{
                        width: "100%", padding: "12px 16px", border: "2px solid #eee",
                        borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                        outline: "none", transition: "border-color 0.3s", fontFamily: "inherit"
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                      onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      <Mail size={14} /> Email Address
                    </label>
                    <input name="email" value={form.email} onChange={handleChange} placeholder="youremail@example.com" type="email"
                      style={{
                        width: "100%", padding: "12px 16px", border: "2px solid #eee",
                        borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                        outline: "none", transition: "border-color 0.3s", fontFamily: "inherit"
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                      onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                    />
                  </div>

                  {/* Date & Time Row */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                        <CalendarCheck size={14} /> Preferred Date *
                      </label>
                      <input name="date" value={form.date} onChange={handleChange} required type="date"
                        style={{
                          width: "100%", padding: "12px 16px", border: "2px solid #eee",
                          borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                          outline: "none", transition: "border-color 0.3s", fontFamily: "inherit"
                        }}
                        onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                        onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                      />
                    </div>
                    <div>
                      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                        <Clock size={14} /> Preferred Time
                      </label>
                      <input name="time" value={form.time} onChange={handleChange} type="time"
                        style={{
                          width: "100%", padding: "12px 16px", border: "2px solid #eee",
                          borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                          outline: "none", transition: "border-color 0.3s", fontFamily: "inherit"
                        }}
                        onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                        onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                      />
                    </div>
                  </div>

                  {/* Service Type */}
                  <div>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      <MapPin size={14} /> Service Type *
                    </label>
                    <select name="service" value={form.service} onChange={handleChange} required
                      style={{
                        width: "100%", padding: "12px 16px", border: "2px solid #eee",
                        borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                        outline: "none", transition: "border-color 0.3s", fontFamily: "inherit",
                        background: "#fff", appearance: "none", cursor: "pointer"
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                      onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                    >
                      <option value="">Select a service...</option>
                      <option value="sell-gold">Sell Old Gold</option>
                      <option value="gold-valuation">Gold Valuation</option>
                      <option value="buy-jewellery">Buy Jewellery</option>
                      <option value="doorstep-visit">Doorstep Visit</option>
                      <option value="custom-order">Custom Order</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.82rem", fontWeight: 600, color: "#555", marginBottom: "6px" }}>
                      <MessageCircle size={14} /> Additional Message
                    </label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Any special requirements or notes..." rows={3}
                      style={{
                        width: "100%", padding: "12px 16px", border: "2px solid #eee",
                        borderRadius: "var(--radius-sm, 8px)", fontSize: "0.92rem",
                        outline: "none", transition: "border-color 0.3s", fontFamily: "inherit",
                        resize: "vertical"
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = "var(--gold, #b8860b)"}
                      onBlur={e => e.currentTarget.style.borderColor = "#eee"}
                    />
                  </div>
                </div>

                {/* Submit */}
                <button type="submit" style={{
                  width: "100%", marginTop: "1.5rem",
                  background: "var(--gold-gradient, linear-gradient(135deg, #d4af37, #b8860b))",
                  color: "#fff", border: "none", borderRadius: "var(--radius-full, 50px)",
                  padding: "14px", fontSize: "1rem", fontWeight: 600,
                  cursor: "pointer", transition: "all 0.3s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  letterSpacing: "0.5px"
                }}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(184,134,11,0.3)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  Confirm Appointment <ChevronRight size={18} />
                </button>

                <p style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.78rem", color: "#999" }}>
                  We&apos;ll confirm your appointment within 30 minutes via call or WhatsApp.
                </p>
              </form>
            ) : (
              /* Success State */
              <div style={{ padding: "3rem 2rem", textAlign: "center" }}>
                <div style={{
                  width: "80px", height: "80px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #22c55e, #16a34a)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1.5rem", animation: "scaleInModal 0.4s ease"
                }}>
                  <CheckCircle size={40} color="#fff" />
                </div>
                <h3 style={{ fontSize: "1.4rem", marginBottom: "0.5rem", color: "#1a1a1a", fontFamily: "var(--font-playfair,'Playfair Display'),serif" }}>Appointment Booked!</h3>
                <p style={{ color: "#777", fontSize: "0.95rem", lineHeight: 1.6 }}>
                  Thank you, {form.name || "Customer"}! We&apos;ll contact you shortly to confirm your visit.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Inline CSS Animations for this component */}
      <style jsx global>{`
        @keyframes pulseWhatsapp {
          0%, 100% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
          50% { box-shadow: 0 4px 20px rgba(37,211,102,0.4), 0 0 0 12px rgba(37,211,102,0.12); }
        }
        @keyframes fadeInTooltip {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInModal {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleInModal {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
