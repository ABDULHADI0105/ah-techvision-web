import { ArrowUpRight, Sparkles, Zap, ShieldCheck, Globe, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#08090D",
        color: "#FFFFFF",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      {/* Ambient Background Glows & Architectural Grid */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 18% 22%, rgba(217, 189, 122, 0.12), transparent 42%), radial-gradient(circle at 82% 35%, rgba(217, 189, 122, 0.08), transparent 45%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          pointerEvents: "none",
        }}
      />

      {/* Main 1280px Container */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "76px 24px 88px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          {/* LEFT COLUMN: COPY & CTAs */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            {/* Top Eyebrow Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 16px",
                borderRadius: "9999px",
                border: "1px solid rgba(217, 189, 122, 0.32)",
                backgroundColor: "rgba(217, 189, 122, 0.08)",
                marginBottom: "28px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "9999px",
                  backgroundColor: "#D9BD7A",
                  boxShadow: "0 0 10px #D9BD7A",
                }}
              />
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#E8D090",
                  textTransform: "uppercase",
                }}
              >
                Independent digital studio · Global delivery
              </span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontSize: "clamp(2.35rem, 4.4vw, 3.75rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
                marginBottom: "24px",
              }}
            >
              We transform outdated websites into{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 50%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                high-speed, luxury digital flagships.
              </span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: "clamp(1rem, 1.25vw, 1.125rem)",
                lineHeight: 1.72,
                color: "#A1A1AA",
                maxWidth: "590px",
                marginBottom: "36px",
              }}
            >
              From bespoke custom websites and{" "}
              <strong style={{ color: "#E4E4E7", fontWeight: 600 }}>
                85–90%+ speed optimization
              </strong>{" "}
              to full-stack React, Laravel, WordPress, e-commerce, and brand
              identity—engineered to convert visitors into high-value clients.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px",
                marginBottom: "44px",
                width: "100%",
              }}
            >
              {/* Primary Gold CTA */}
              <a
                href="#free-sample"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  padding: "16px 28px",
                  borderRadius: "12px",
                  background:
                    "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 50%, #C5A358 100%)",
                  color: "#090A0F",
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxShadow: "0 10px 32px rgba(217, 189, 122, 0.28)",
                }}
                className="group transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <Sparkles size={16} />
                <span>Get a free homepage sample</span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2.5}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Secondary Outline CTA */}
              <a
                href="#services"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  padding: "16px 26px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  color: "#F4F4F5",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
                className="group transition-all duration-300 hover:border-[#D9BD7A]/50 hover:bg-[#D9BD7A]/10 hover:text-[#E8D090]"
              >
                <span>Explore all services</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Tech Stack & Trust Strip */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "24px",
                paddingTop: "24px",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                width: "100%",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Zap size={16} color="#D9BD7A" />
                <span style={{ fontSize: "12.5px", color: "#D4D4D8", fontWeight: 500 }}>
                  90+ PageSpeed Guaranteed
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Layers size={16} color="#D9BD7A" />
                <span style={{ fontSize: "12.5px", color: "#D4D4D8", fontWeight: 500 }}>
                  React · Laravel · WordPress
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Globe size={16} color="#D9BD7A" />
                <span style={{ fontSize: "12.5px", color: "#D4D4D8", fontWeight: 500 }}>
                  Zero-Risk Free Preview
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: LUXURY AGENCY SHOWCASE / PERFORMANCE CARD */}
          <div style={{ position: "relative" }}>
            {/* Outer Glow Frame */}
            <div
              style={{
                borderRadius: "22px",
                padding: "1px",
                background:
                  "linear-gradient(145deg, rgba(217,189,122,0.45), rgba(255,255,255,0.06) 45%, rgba(217,189,122,0.2))",
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div
                style={{
                  borderRadius: "21px",
                  backgroundColor: "#0D0F15",
                  padding: "28px",
                }}
              >
                {/* Browser Top Bar */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingBottom: "20px",
                    marginBottom: "24px",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "9999px",
                        backgroundColor: "#EF4444",
                        opacity: 0.8,
                      }}
                    />
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "9999px",
                        backgroundColor: "#F59E0B",
                        opacity: 0.8,
                      }}
                    />
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "9999px",
                        backgroundColor: "#10B981",
                        opacity: 0.8,
                      }}
                    />
                  </div>

                  <div
                    style={{
                      padding: "5px 14px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      fontSize: "11px",
                      color: "#A1A1AA",
                      letterSpacing: "0.04em",
                    }}
                  >
                    flagship-audit.ahtechvision.studio
                  </div>

                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "#10B981",
                      backgroundColor: "rgba(16, 185, 129, 0.12)",
                      padding: "4px 10px",
                      borderRadius: "9999px",
                    }}
                  >
                    LIVE BENCHMARK
                  </span>
                </div>

                {/* Before vs After Performance Split */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                    marginBottom: "22px",
                  }}
                >
                  {/* Before Card */}
                  <div
                    style={{
                      padding: "20px",
                      borderRadius: "16px",
                      backgroundColor: "rgba(239, 68, 68, 0.05)",
                      border: "1px solid rgba(239, 68, 68, 0.18)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#F87171",
                      }}
                    >
                      Legacy Website
                    </span>
                    <div
                      style={{
                        fontSize: "34px",
                        fontWeight: 800,
                        color: "#FCA5A5",
                        margin: "8px 0 4px",
                        lineHeight: 1,
                      }}
                    >
                      38<span style={{ fontSize: "16px", opacity: 0.7 }}>/100</span>
                    </div>
                    <p style={{ fontSize: "12px", color: "#9CA3AF" }}>
                      4.8s load · High bounce rate
                    </p>
                  </div>

                  {/* After Card */}
                  <div
                    style={{
                      padding: "20px",
                      borderRadius: "16px",
                      background:
                        "linear-gradient(145deg, rgba(217,189,122,0.14), rgba(16,185,129,0.08))",
                      border: "1px solid rgba(217, 189, 122, 0.42)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#E8D090",
                      }}
                    >
                      AH Flagship Rebuild
                    </span>
                    <div
                      style={{
                        fontSize: "34px",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        margin: "8px 0 4px",
                        lineHeight: 1,
                      }}
                    >
                      96<span style={{ fontSize: "16px", color: "#D9BD7A" }}>/100</span>
                    </div>
                    <p style={{ fontSize: "12px", color: "#D4D4D8" }}>
                      0.7s load · Conversion-engineered
                    </p>
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: "14px",
                    backgroundColor: "rgba(255, 255, 255, 0.025)",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: "12.5px", color: "#E4E4E7", fontWeight: 600 }}>
                      Custom UI/UX & Brand Identity
                    </span>
                    <span style={{ fontSize: "11px", color: "#D9BD7A", fontWeight: 700 }}>
                      Bespoke
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: "12.5px", color: "#E4E4E7", fontWeight: 600 }}>
                      Full-Stack & E-Commerce Architecture
                    </span>
                    <span style={{ fontSize: "11px", color: "#D9BD7A", fontWeight: 700 }}>
                      Scalable
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: "12.5px", color: "#E4E4E7", fontWeight: 600 }}>
                      Core Web Vitals & Speed Optimization
                    </span>
                    <span style={{ fontSize: "11px", color: "#10B981", fontWeight: 700 }}>
                      85–90%+ Score
                    </span>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div
                  style={{
                    marginTop: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "12px",
                    color: "#A1A1AA",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <ShieldCheck size={15} color="#D9BD7A" />
                    Free homepage mockup before commitment
                  </span>
                  <span style={{ color: "#E8D090", fontWeight: 600 }}>48h Turnaround</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}