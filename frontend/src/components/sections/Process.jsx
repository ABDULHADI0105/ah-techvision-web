import { useState } from "react";
import {
  SearchCheck,
  Compass,
  Gauge,
  Rocket,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    number: "01",
    phase: "Discovery & Free Proof",
    title: "Audit, sample & clear scope",
    duration: "Day 1–2",
    icon: SearchCheck,
    summary:
      "We inspect your current website, bottlenecks, and goals—then deliver a free homepage sample or speed diagnostic before you commit.",
    deliverables: [
      "Review of current UX, positioning & speed bottlenecks",
      "Complimentary homepage preview or performance check",
      "Transparent milestone plan with zero guesswork",
    ],
    milestone: "You approve the direction before full build begins",
  },
  {
    number: "02",
    phase: "Architecture & UI Craft",
    title: "Luxury flagship design & structure",
    duration: "Days 3–8",
    icon: Compass,
    summary:
      "We shape a cohesive visual system, conversion-focused layout hierarchy, and responsive components tailored to your brand.",
    deliverables: [
      "Sharp typography, spacing & dark/light/gold visual system",
      "Mobile-first & desktop layout structure across key pages",
      "Clear conversion paths built for high-value inquiries",
    ],
    milestone: "Visual & structural sign-off on core screens",
  },
  {
    number: "03",
    phase: "Engineering & 85–90%+ Speed",
    title: "Clean code, full-stack & tuning",
    duration: "Weeks 2–4",
    icon: Gauge,
    summary:
      "Built with clean React, Laravel, WordPress, or e-commerce architecture—tuned for fast load times, smooth interactions, and maintainability.",
    deliverables: [
      "Modular frontend/backend implementation & integrations",
      "Asset optimization, script hygiene & speed benchmarks",
      "Cross-browser & multi-device quality checks",
    ],
    milestone: "Staging build tested for speed & responsiveness",
  },
  {
    number: "04",
    phase: "Launch & Care",
    title: "Production rollout & support",
    duration: "Launch & Beyond",
    icon: Rocket,
    summary:
      "We deploy cleanly to production, verify live performance, and stay available for refinements or ongoing care as your business grows.",
    deliverables: [
      "Smooth domain, environment & production deployment",
      "Post-launch speed & stability verification",
      "Clear handover notes & optional ongoing support",
    ],
    milestone: "Live flagship ready to convert visitors",
  },
];

export default function Process() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeStepIndex];
  const ActiveIcon = currentStep.icon;

  return (
    <section
      id="process"
      style={{
        boxSizing: "border-box",
        position: "relative",
        overflowX: "clip",
        width: "100%",
        backgroundColor: "#08090D",
        color: "#FFFFFF",
        borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: "520px",
          height: "520px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217, 189, 122, 0.08) 0%, transparent 72%)",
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
          padding: "92px 24px 96px",
        }}
      >
        {/* SECTION HEADER */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "28px",
            alignItems: "end",
            marginBottom: "44px",
          }}
        >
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
                03 / HOW IT WORKS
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
                fontSize: "clamp(2.1rem, 4vw, 3.3rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              A thoughtful process.{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                No guesswork.
              </span>
            </h2>
          </div>

          <div style={{ minWidth: 0, maxWidth: "460px" }}>
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.72,
                color: "#A1A1AA",
              }}
            >
              Every project follows a calm, predictable four-step rhythm so you
              always know what is being built, when milestones land, and how
              quality is verified.
            </p>
          </div>
        </div>

        {/* 4-STEP CARDS ROW */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "18px",
            marginBottom: "28px",
          }}
        >
          {PROCESS_STEPS.map((item, index) => {
            const Icon = item.icon;
            const isSelected = index === activeStepIndex;

            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setActiveStepIndex(index)}
                style={{
                  boxSizing: "border-box",
                  minWidth: 0,
                  textAlign: "left",
                  padding: "24px",
                  borderRadius: "18px",
                  cursor: "pointer",
                  backgroundColor: isSelected ? "#11131C" : "#0C0E14",
                  border: isSelected
                    ? "1px solid rgba(217, 189, 122, 0.6)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: isSelected
                    ? "0 16px 40px rgba(217, 189, 122, 0.12)"
                    : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
                className="transition-all duration-300 hover:-translate-y-1 hover:border-[#D9BD7A]/45"
              >
                <div>
                  {/* Step Number + Icon */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "18px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 800,
                        letterSpacing: "0.14em",
                        color: isSelected ? "#E8D090" : "#71717A",
                      }}
                    >
                      STEP {item.number}
                    </span>

                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isSelected
                          ? "rgba(217, 189, 122, 0.16)"
                          : "rgba(255, 255, 255, 0.04)",
                        border: isSelected
                          ? "1px solid rgba(217, 189, 122, 0.4)"
                          : "1px solid rgba(255, 255, 255, 0.08)",
                        color: isSelected ? "#E6CE8E" : "#A1A1AA",
                      }}
                    >
                      <Icon size={17} />
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#D9BD7A",
                      marginBottom: "6px",
                    }}
                  >
                    {item.phase}
                  </div>

                  <h3
                    style={{
                      fontSize: "17px",
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: "#FFFFFF",
                      marginBottom: "10px",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.62,
                      color: "#A1A1AA",
                    }}
                  >
                    {item.summary}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: "14px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "12px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      color: "#8E929F",
                    }}
                  >
                    <Clock size={13} color="#D9BD7A" />
                    <span>{item.duration}</span>
                  </span>

                  <span
                    style={{
                      fontWeight: 700,
                      color: isSelected ? "#E8D090" : "#A1A1AA",
                    }}
                  >
                    {isSelected ? "Active" : "Inspect"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* SELECTED STEP DEEP-DIVE PANEL */}
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            borderRadius: "20px",
            padding: "1px",
            background:
              "linear-gradient(145deg, rgba(217,189,122,0.42), rgba(255,255,255,0.06) 45%, rgba(217,189,122,0.18))",
          }}
        >
          <div
            style={{
              boxSizing: "border-box",
              borderRadius: "19px",
              backgroundColor: "#0C0E14",
              padding: "28px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              gap: "28px",
              alignItems: "center",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "12px",
                }}
              >
                <ActiveIcon size={16} color="#D9BD7A" />
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#E8D090",
                  }}
                >
                  Step {currentStep.number} Breakdown · {currentStep.duration}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  marginBottom: "10px",
                }}
              >
                {currentStep.title}
              </h3>

              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.65,
                  color: "#A1A1AA",
                  marginBottom: "16px",
                }}
              >
                {currentStep.summary}
              </p>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(217, 189, 122, 0.08)",
                  border: "1px solid rgba(217, 189, 122, 0.25)",
                  fontSize: "12.5px",
                  color: "#E8D090",
                  fontWeight: 600,
                }}
              >
                <span>Checkpoint:</span>
                <span style={{ color: "#FFFFFF" }}>
                  {currentStep.milestone}
                </span>
              </div>
            </div>

            <div
              style={{
                boxSizing: "border-box",
                minWidth: 0,
                padding: "22px",
                borderRadius: "16px",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.07)",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#A1A1AA",
                  marginBottom: "14px",
                }}
              >
                Key Deliverables in This Stage
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginBottom: "20px",
                }}
              >
                {currentStep.deliverables.map((point) => (
                  <div
                    key={point}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#E4E4E7",
                      lineHeight: 1.5,
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color="#D9BD7A"
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <a
                href="#free-sample"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  background:
                    "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 55%, #C5A358 100%)",
                  color: "#090A0F",
                  fontSize: "11.5px",
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                <span>Start with Step 01 (Free Sample)</span>
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}