import { useState } from "react";
import {
  Sparkles,
  Gauge,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Layers,
} from "lucide-react";

const SAMPLE_STEPS = [
  {
    step: "01",
    title: "Share your current URL or idea",
    desc: "Tell us what feels outdated, slow, or under-converting—no long brief needed.",
    tag: "2 mins",
  },
  {
    step: "02",
    title: "We craft your custom preview",
    desc: "Get a tailored homepage concept or speed diagnostic built around your brand.",
    tag: "Zero cost",
  },
  {
    step: "03",
    title: "Decide with full confidence",
    desc: "Love the direction and move forward—or walk away with zero obligation.",
    tag: "No lock-in",
  },
];

const AUDIT_METRICS = [
  { label: "Performance Score Target", before: "36", after: "92+", unit: "/100" },
  { label: "First Contentful Paint", before: "3.9s", after: "0.8s", unit: "" },
  { label: "Layout Stability (CLS)", before: "0.28", after: "0.01", unit: "" },
];

export default function FreeSample() {
  const [mode, setMode] = useState("sample"); // "sample" | "audit"
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="free-sample"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#08090D",
        color: "#FFFFFF",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      {/* Self-Contained Smooth Animations */}
      <style>{`
        @keyframes ahFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes ahPulseGold {
          0%, 100% { box-shadow: 0 0 0 0 rgba(217, 189, 122, 0.35); }
          50% { box-shadow: 0 0 0 10px rgba(217, 189, 122, 0); }
        }
        @keyframes ahBarFill {
          0% { transform: scaleX(0.25); opacity: 0.6; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes ahFadeSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .ah-float {
          animation: ahFloatSlow 5.5s ease-in-out infinite;
        }
        .ah-pulse-dot {
          animation: ahPulseGold 2.4s infinite;
        }
        .ah-bar-animate {
          transform-origin: left;
          animation: ahBarFill 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .ah-panel-enter {
          animation: ahFadeSlide 0.35s ease-out forwards;
        }
      `}</style>

      {/* Ambient Radial Gold Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "12%",
          right: "-8%",
          width: "540px",
          height: "540px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217, 189, 122, 0.11) 0%, transparent 70%)",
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
          padding: "92px 24px 96px",
        }}
      >
        {/* TOP HEADER */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "28px",
            alignItems: "end",
            marginBottom: "48px",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              <span
                className="ah-pulse-dot"
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "9999px",
                  backgroundColor: "#D9BD7A",
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#D9BD7A",
                }}
              >
                A more confident way to begin
              </span>
            </div>

            <h2
              style={{
                fontSize: "clamp(2.1rem, 4vw, 3.3rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              See the difference{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                before you say yes.
              </span>
            </h2>
          </div>

          <div style={{ maxWidth: "460px" }}>
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.72,
                color: "#A1A1AA",
              }}
            >
              Hiring a studio shouldn&apos;t feel like a gamble. Preview the
              direction, speed potential, and craft quality upfront—then decide
              how far you want to take it.
            </p>
          </div>
        </div>

        {/* INTERACTIVE SPLIT LAYOUT */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "32px",
            alignItems: "stretch",
          }}
        >
          {/* LEFT: TWO CONFIDENT PATHWAYS + INTERACTIVE STEPS */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {/* Option Cards Switcher */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              {/* Option 1: Free Homepage Sample */}
              <button
                type="button"
                onClick={() => setMode("sample")}
                style={{
                  textAlign: "left",
                  padding: "22px",
                  borderRadius: "16px",
                  cursor: "pointer",
                  backgroundColor:
                    mode === "sample" ? "#11131C" : "#0C0E14",
                  border:
                    mode === "sample"
                      ? "1px solid rgba(217, 189, 122, 0.6)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow:
                    mode === "sample"
                      ? "0 14px 36px rgba(217, 189, 122, 0.12)"
                      : "none",
                }}
                className="transition-all duration-300 hover:-translate-y-0.5"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "14px",
                  }}
                >
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor:
                        mode === "sample"
                          ? "rgba(217, 189, 122, 0.18)"
                          : "rgba(255, 255, 255, 0.04)",
                      color: mode === "sample" ? "#E6CE8E" : "#A1A1AA",
                    }}
                  >
                    <Sparkles size={17} />
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      padding: "4px 9px",
                      borderRadius: "9999px",
                      backgroundColor:
                        mode === "sample"
                          ? "rgba(217, 189, 122, 0.15)"
                          : "rgba(255, 255, 255, 0.04)",
                      color: mode === "sample" ? "#E8D090" : "#8E929F",
                    }}
                  >
                    Visual Proof
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "16.5px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "6px",
                  }}
                >
                  Free homepage sample
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "#A1A1AA",
                  }}
                >
                  See how your current site or brand translates into a sharp,
                  modern luxury flagship.
                </p>
              </button>

              {/* Option 2: Free Speed Audit */}
              <button
                type="button"
                onClick={() => setMode("audit")}
                style={{
                  textAlign: "left",
                  padding: "22px",
                  borderRadius: "16px",
                  cursor: "pointer",
                  backgroundColor: mode === "audit" ? "#11131C" : "#0C0E14",
                  border:
                    mode === "audit"
                      ? "1px solid rgba(217, 189, 122, 0.6)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow:
                    mode === "audit"
                      ? "0 14px 36px rgba(217, 189, 122, 0.12)"
                      : "none",
                }}
                className="transition-all duration-300 hover:-translate-y-0.5"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "14px",
                  }}
                >
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor:
                        mode === "audit"
                          ? "rgba(217, 189, 122, 0.18)"
                          : "rgba(255, 255, 255, 0.04)",
                      color: mode === "audit" ? "#E6CE8E" : "#A1A1AA",
                    }}
                  >
                    <Gauge size={17} />
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      padding: "4px 9px",
                      borderRadius: "9999px",
                      backgroundColor:
                        mode === "audit"
                          ? "rgba(217, 189, 122, 0.15)"
                          : "rgba(255, 255, 255, 0.04)",
                      color: mode === "audit" ? "#E8D090" : "#8E929F",
                    }}
                  >
                    85–90%+ Speed
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "16.5px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: "6px",
                  }}
                >
                  Free speed diagnostic
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.6,
                    color: "#A1A1AA",
                  }}
                >
                  Pinpoint bottlenecks slowing down load times and conversions
                  with a clear fix plan.
                </p>
              </button>
            </div>

            {/* Interactive How It Works Steps */}
            <div
              style={{
                padding: "22px",
                borderRadius: "18px",
                backgroundColor: "#0C0E14",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#D9BD7A",
                  }}
                >
                  How a risk-free start works
                </span>
                <span style={{ fontSize: "12px", color: "#8E929F" }}>
                  Click a step
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {SAMPLE_STEPS.map((item, idx) => {
                  const selected = activeStep === idx;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "14px",
                        padding: "14px 16px",
                        borderRadius: "12px",
                        textAlign: "left",
                        cursor: "pointer",
                        backgroundColor: selected
                          ? "rgba(217, 189, 122, 0.09)"
                          : "rgba(255, 255, 255, 0.02)",
                        border: selected
                          ? "1px solid rgba(217, 189, 122, 0.4)"
                          : "1px solid rgba(255, 255, 255, 0.05)",
                      }}
                      className="transition-all duration-200 hover:border-[#D9BD7A]/35"
                    >
                      <div style={{ display: "flex", gap: "12px" }}>
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 800,
                            color: selected ? "#E6CE8E" : "#71717A",
                            paddingTop: "2px",
                          }}
                        >
                          {item.step}
                        </span>
                        <div>
                          <div
                            style={{
                              fontSize: "13.5px",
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
                              lineHeight: 1.5,
                              color: "#A1A1AA",
                            }}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>

                      <span
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 700,
                          color: "#E8D090",
                          whiteSpace: "nowrap",
                          padding: "3px 8px",
                          borderRadius: "9999px",
                          backgroundColor: "rgba(217, 189, 122, 0.12)",
                        }}
                      >
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: FLOATING ANIMATED SHOWCASE PANEL */}
          <div className="ah-float" style={{ display: "flex" }}>
            <div
              style={{
                width: "100%",
                borderRadius: "22px",
                padding: "1px",
                background:
                  "linear-gradient(150deg, rgba(217,189,122,0.5), rgba(255,255,255,0.06) 45%, rgba(217,189,122,0.22))",
                boxShadow: "0 28px 75px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div
                key={mode}
                className="ah-panel-enter"
                style={{
                  height: "100%",
                  borderRadius: "21px",
                  backgroundColor: "#0D0F16",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  {/* Top Bar */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      paddingBottom: "18px",
                      marginBottom: "22px",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "9999px",
                          backgroundColor: "#D9BD7A",
                        }}
                      />
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#E8D090",
                        }}
                      >
                        {mode === "sample"
                          ? "Homepage Sample Preview"
                          : "Speed Transformation Snapshot"}
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: "11px",
                        color: "#A1A1AA",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <Clock size={13} color="#D9BD7A" />
                      Complimentary
                    </span>
                  </div>

                  {mode === "sample" ? (
                    <>
                      <h3
                        style={{
                          fontSize: "21px",
                          fontWeight: 800,
                          color: "#FFFFFF",
                          marginBottom: "10px",
                          lineHeight: 1.25,
                        }}
                      >
                        Experience the visual direction before committing a
                        single rupee or dollar.
                      </h3>
                      <p
                        style={{
                          fontSize: "13.5px",
                          lineHeight: 1.65,
                          color: "#A1A1AA",
                          marginBottom: "22px",
                        }}
                      >
                        We map out your hero hierarchy, gold-and-dark luxury
                        polish, and conversion flow so you can judge the craft
                        firsthand.
                      </p>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          marginBottom: "24px",
                        }}
                      >
                        {[
                          "Tailored homepage layout direction & visual hierarchy",
                          "Clear positioning for high-value client conversions",
                          "Mobile-first responsiveness & modern UI polish",
                        ].map((bullet) => (
                          <div
                            key={bullet}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              padding: "12px 14px",
                              borderRadius: "12px",
                              backgroundColor: "rgba(255, 255, 255, 0.025)",
                              border: "1px solid rgba(255, 255, 255, 0.06)",
                            }}
                          >
                            <CheckCircle2
                              size={16}
                              color="#D9BD7A"
                              style={{ flexShrink: 0 }}
                            />
                            <span
                              style={{
                                fontSize: "13px",
                                color: "#E4E4E7",
                                fontWeight: 500,
                              }}
                            >
                              {bullet}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3
                        style={{
                          fontSize: "21px",
                          fontWeight: 800,
                          color: "#FFFFFF",
                          marginBottom: "10px",
                          lineHeight: 1.25,
                        }}
                      >
                        Turn sluggish pages into fast, 85–90%+ performance
                        experiences.
                      </h3>
                      <p
                        style={{
                          fontSize: "13.5px",
                          lineHeight: 1.65,
                          color: "#A1A1AA",
                          marginBottom: "22px",
                        }}
                      >
                        Every second of delay costs visitors. See where your
                        current build is losing speed and how we bring it up to
                        flagship standards.
                      </p>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "14px",
                          marginBottom: "24px",
                        }}
                      >
                        {AUDIT_METRICS.map((m) => (
                          <div
                            key={m.label}
                            style={{
                              padding: "14px 16px",
                              borderRadius: "12px",
                              backgroundColor: "rgba(255, 255, 255, 0.025)",
                              border: "1px solid rgba(255, 255, 255, 0.06)",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                fontSize: "12.5px",
                                marginBottom: "8px",
                              }}
                            >
                              <span style={{ color: "#D4D4D8", fontWeight: 600 }}>
                                {m.label}
                              </span>
                              <span>
                                <span
                                  style={{
                                    color: "#F87171",
                                    marginRight: "8px",
                                    textDecoration: "line-through",
                                  }}
                                >
                                  {m.before}
                                  {m.unit}
                                </span>
                                <strong style={{ color: "#E8D090" }}>
                                  {m.after}
                                  {m.unit}
                                </strong>
                              </span>
                            </div>
                            <div
                              style={{
                                height: "6px",
                                width: "100%",
                                borderRadius: "9999px",
                                backgroundColor: "rgba(255,255,255,0.07)",
                                overflow: "hidden",
                              }}
                            >
                              <div
                                className="ah-bar-animate"
                                style={{
                                  height: "100%",
                                  width: "92%",
                                  borderRadius: "9999px",
                                  background:
                                    "linear-gradient(90deg, #D9BD7A, #10B981)",
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Action Footer Inside Card */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <a
                      href="#contact"
                      style={{
                        flex: "1 1 210px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        padding: "14px 20px",
                        borderRadius: "12px",
                        background:
                          "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 55%, #C5A358 100%)",
                        color: "#090A0F",
                        fontSize: "12px",
                        fontWeight: 800,
                        letterSpacing: "0.07em",
                        textTransform: "uppercase",
                        textDecoration: "none",
                        boxShadow: "0 8px 24px rgba(217, 189, 122, 0.24)",
                      }}
                      className="transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                    >
                      <span>
                        {mode === "sample"
                          ? "Request free homepage sample"
                          : "Request free speed check"}
                      </span>
                      <ArrowUpRight size={16} strokeWidth={2.5} />
                    </a>

                    <a
                      href="#before-after"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "14px 16px",
                        borderRadius: "12px",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        color: "#E4E4E7",
                        fontSize: "12px",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                      className="transition-colors duration-200 hover:border-[#D9BD7A]/50 hover:text-[#E8D090]"
                    >
                      <Layers size={14} color="#D9BD7A" />
                      <span>Compare speed</span>
                    </a>
                  </div>

                  <div
                    style={{
                      marginTop: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      fontSize: "12px",
                      color: "#8E929F",
                    }}
                  >
                    <ShieldCheck size={14} color="#D9BD7A" />
                    <span>No pressure, no hidden strings—built to earn trust first.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}