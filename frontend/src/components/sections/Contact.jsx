import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Gauge,
  Globe,
  Send,
} from "lucide-react";

const FOCUS_OPTIONS = [
  "Free Homepage Sample",
  "85–90%+ Speed Optimization",
  "Custom Website / Redesign",
  "Full-Stack / E-Commerce",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    focus: "Free Homepage Sample",
    websiteUrl: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      style={{
        boxSizing: "border-box",
        position: "relative",
        overflowX: "clip",
        width: "100%",
        backgroundColor: "#08090D",
        color: "#FFFFFF",
      }}
    >
      {/* Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          right: "8%",
          width: "520px",
          height: "520px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217, 189, 122, 0.1) 0%, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      {/* Main 1280px Container */}
      <div
        style={{
          boxSizing: "border-box",
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "92px 24px 56px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
            gap: "44px",
            alignItems: "start",
            paddingBottom: "72px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* LEFT COLUMN: HEADLINE + EXACT COPY + STUDIO HIGHLIGHTS */}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "11.5px",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: "#E8D090",
                }}
              >
                06 / START A CONVERSATION
              </span>
              <span
                style={{
                  width: "24px",
                  height: "1px",
                  backgroundColor: "rgba(217, 189, 122, 0.55)",
                }}
              />
            </div>

            <h2
              style={{
                fontSize: "clamp(2.15rem, 4vw, 3.35rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
                marginBottom: "20px",
              }}
            >
              Your next digital flagship{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                starts here.
              </span>
            </h2>

            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.75,
                color: "#A1A1AA",
                maxWidth: "490px",
                marginBottom: "32px",
              }}
            >
              Tell us what you are building, changing, or trying to improve. We
              will shape a clear next step around your project.
            </p>

            {/* Studio Value Points */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                maxWidth: "490px",
              }}
            >
              {[
                {
                  icon: Sparkles,
                  title: "Free Homepage Sample & Direction",
                  desc: "See a tailored visual direction before locking in a full build.",
                },
                {
                  icon: Gauge,
                  title: "85–90%+ Speed & Performance Focus",
                  desc: "Engineered for fast load times, clean structure, and conversions.",
                },
                {
                  icon: Globe,
                  title: "Independent Studio · Global Delivery",
                  desc: "Clear milestones, responsive communication, and zero guesswork.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      boxSizing: "border-box",
                      padding: "16px 18px",
                      borderRadius: "14px",
                      backgroundColor: "#0C0E14",
                      border: "1px solid rgba(255, 255, 255, 0.07)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "rgba(217, 189, 122, 0.12)",
                        border: "1px solid rgba(217, 189, 122, 0.3)",
                        color: "#E6CE8E",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#FFFFFF",
                          marginBottom: "3px",
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: "12.5px",
                          lineHeight: 1.55,
                          color: "#A1A1AA",
                        }}
                      >
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: CONVERSATION FORM CARD */}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                boxSizing: "border-box",
                borderRadius: "22px",
                padding: "1px",
                background:
                  "linear-gradient(145deg, rgba(217,189,122,0.5), rgba(255,255,255,0.06) 45%, rgba(217,189,122,0.22))",
                boxShadow: "0 28px 75px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div
                style={{
                  boxSizing: "border-box",
                  borderRadius: "21px",
                  backgroundColor: "#0C0E14",
                  padding: "30px",
                }}
              >
                {submitted ? (
                  <div
                    style={{
                      padding: "28px 12px",
                      textAlign: "left",
                    }}
                  >
                    <div
                      style={{
                        width: "46px",
                        height: "46px",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "rgba(16, 185, 129, 0.14)",
                        border: "1px solid rgba(16, 185, 129, 0.35)",
                        color: "#34D399",
                        marginBottom: "18px",
                      }}
                    >
                      <CheckCircle2 size={22} />
                    </div>

                    <h3
                      style={{
                        fontSize: "21px",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        marginBottom: "10px",
                      }}
                    >
                      Project brief ready to review.
                    </h3>

                    <p
                      style={{
                        fontSize: "13.5px",
                        lineHeight: 1.65,
                        color: "#A1A1AA",
                        marginBottom: "20px",
                      }}
                    >
                      Thank you,{" "}
                      <strong style={{ color: "#E8D090" }}>
                        {formData.name}
                      </strong>
                      . We&apos;ve recorded your request for{" "}
                      <strong style={{ color: "#FFFFFF" }}>
                        {formData.focus}
                      </strong>{" "}
                      and will shape a clear next step around your project.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          focus: "Free Homepage Sample",
                          websiteUrl: "",
                          message: "",
                        });
                      }}
                      style={{
                        padding: "12px 20px",
                        borderRadius: "10px",
                        border: "1px solid rgba(217, 189, 122, 0.45)",
                        backgroundColor: "rgba(217, 189, 122, 0.12)",
                        color: "#E8D090",
                        fontSize: "12px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "18px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingBottom: "14px",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#E8D090",
                        }}
                      >
                        Project Brief
                      </span>
                      <span style={{ fontSize: "12px", color: "#8E929F" }}>
                        No obligation
                      </span>
                    </div>

                    {/* Name & Email */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
                        gap: "14px",
                      }}
                    >
                      <div>
                        <label
                          htmlFor="ah-name"
                          style={{
                            display: "block",
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#D4D4D8",
                            marginBottom: "7px",
                          }}
                        >
                          Your Name *
                        </label>
                        <input
                          id="ah-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          style={{
                            boxSizing: "border-box",
                            width: "100%",
                            padding: "12px 14px",
                            borderRadius: "10px",
                            backgroundColor: "#08090D",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            color: "#FFFFFF",
                            fontSize: "13.5px",
                            outline: "none",
                          }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ah-email"
                          style={{
                            display: "block",
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#D4D4D8",
                            marginBottom: "7px",
                          }}
                        >
                          Email Address *
                        </label>
                        <input
                          id="ah-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@domain.com"
                          value={formData.email}
                          onChange={handleChange}
                          style={{
                            boxSizing: "border-box",
                            width: "100%",
                            padding: "12px 14px",
                            borderRadius: "10px",
                            backgroundColor: "#08090D",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            color: "#FFFFFF",
                            fontSize: "13.5px",
                            outline: "none",
                          }}
                        />
                      </div>
                    </div>

                    {/* Focus Selector Pills */}
                    <div>
                      <span
                        style={{
                          display: "block",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#D4D4D8",
                          marginBottom: "8px",
                        }}
                      >
                        What are you looking to do?
                      </span>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        {FOCUS_OPTIONS.map((option) => {
                          const selected = formData.focus === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  focus: option,
                                }))
                              }
                              style={{
                                boxSizing: "border-box",
                                padding: "8px 13px",
                                borderRadius: "9999px",
                                fontSize: "11.5px",
                                fontWeight: selected ? 700 : 500,
                                cursor: "pointer",
                                border: selected
                                  ? "1px solid #D9BD7A"
                                  : "1px solid rgba(255, 255, 255, 0.1)",
                                backgroundColor: selected
                                  ? "rgba(217, 189, 122, 0.18)"
                                  : "rgba(255, 255, 255, 0.02)",
                                color: selected ? "#F5E1AE" : "#A1A1AA",
                              }}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Website URL */}
                    <div>
                      <label
                        htmlFor="ah-url"
                        style={{
                          display: "block",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#D4D4D8",
                          marginBottom: "7px",
                        }}
                      >
                        Current Website URL (Optional)
                      </label>
                      <input
                        id="ah-url"
                        name="websiteUrl"
                        type="text"
                        placeholder="https://yourcurrentsite.com"
                        value={formData.websiteUrl}
                        onChange={handleChange}
                        style={{
                          boxSizing: "border-box",
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: "10px",
                          backgroundColor: "#08090D",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          color: "#FFFFFF",
                          fontSize: "13.5px",
                          outline: "none",
                        }}
                      />
                    </div>

                    {/* Project Details */}
                    <div>
                      <label
                        htmlFor="ah-message"
                        style={{
                          display: "block",
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#D4D4D8",
                          marginBottom: "7px",
                        }}
                      >
                        What are you building, changing, or trying to improve?
                      </label>
                      <textarea
                        id="ah-message"
                        name="message"
                        rows={4}
                        placeholder="Share your goals, timeline, or what feels slow or outdated right now..."
                        value={formData.message}
                        onChange={handleChange}
                        style={{
                          boxSizing: "border-box",
                          width: "100%",
                          padding: "12px 14px",
                          borderRadius: "10px",
                          backgroundColor: "#08090D",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          color: "#FFFFFF",
                          fontSize: "13.5px",
                          lineHeight: 1.6,
                          resize: "vertical",
                          outline: "none",
                        }}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      style={{
                        boxSizing: "border-box",
                        width: "100%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        padding: "15px 24px",
                        borderRadius: "12px",
                        border: "none",
                        cursor: "pointer",
                        background:
                          "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 55%, #C5A358 100%)",
                        color: "#090A0F",
                        fontSize: "12.5px",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        boxShadow: "0 10px 28px rgba(217, 189, 122, 0.24)",
                      }}
                      className="transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                    >
                      <Send size={15} />
                      <span>Start a conversation</span>
                      <ArrowUpRight size={16} strokeWidth={2.5} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STUDIO FOOTER BAR */}
        <div
          style={{
            paddingTop: "28px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "12.5px",
            color: "#8E929F",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "8px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(217, 189, 122, 0.4)",
                color: "#E6CE8E",
                fontSize: "11px",
                fontWeight: 800,
              }}
            >
              AH
            </span>
            <span>
              <strong style={{ color: "#FFFFFF" }}>AH TECHVISION</strong> ·
              Digital Innovation Studio
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
            <a
              href="#services"
              style={{ color: "#A1A1AA", textDecoration: "none" }}
            >
              Services
            </a>
            <a
              href="#free-sample"
              style={{ color: "#A1A1AA", textDecoration: "none" }}
            >
              Free Sample
            </a>
            <a
              href="#before-after"
              style={{ color: "#A1A1AA", textDecoration: "none" }}
            >
              Speed
            </a>
            <a
              href="#process"
              style={{ color: "#A1A1AA", textDecoration: "none" }}
            >
              Process
            </a>
            <a
              href="#portfolio"
              style={{ color: "#A1A1AA", textDecoration: "none" }}
            >
              Portfolio
            </a>
            <a href="#faq" style={{ color: "#A1A1AA", textDecoration: "none" }}>
              FAQ
            </a>
          </div>

          <span>© {new Date().getFullYear()} AH Techvision. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}