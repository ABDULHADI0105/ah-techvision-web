import { useState, useRef } from "react";
import {
  MoveHorizontal,
  Gauge,
  AlertTriangle,
  CheckCircle2,
  Zap,
  ArrowUpRight,
  Layers,
  Clock,
  Image as ImageIcon,
} from "lucide-react";

const CASE_STUDIES = [
  {
    id: "commerce",
    label: "E-Commerce Flagship",
    url: "storefront-rebuild.ahtechvision.studio",
    beforeImg: "",
    afterImg: "",
    before: {
      score: 36,
      loadTime: "4.9s",
      badge: "Legacy Build",
      headline: "Welcome To Our Online Store — Best Deals & Products",
      subcopy:
        "Cluttered banners, slow product grids, unoptimized images, and buried checkout buttons.",
      cta: "Buy Now",
      issues: [
        "Heavy unoptimized product images slowing first paint",
        "Pop-ups & competing banners hurting mobile readability",
        "No clear value hierarchy above the fold",
      ],
    },
    after: {
      score: 95,
      loadTime: "0.7s",
      badge: "AH Flagship (95/100)",
      headline: "Curated collections engineered for effortless buying.",
      subcopy:
        "High-contrast editorial hierarchy, instant visual feedback, and streamlined conversion paths across mobile and desktop.",
      cta: "Explore Collection",
      wins: [
        "85–90%+ speed target with clean asset & layout tuning",
        "Sharp visual hierarchy & high-contrast gold accents",
        "Conversion-focused layout built to turn traffic into orders",
      ],
    },
  },
  {
    id: "agency",
    label: "Service & Studio Site",
    url: "studio-flagship.ahtechvision.studio",
    beforeImg: "",
    afterImg: "",
    before: {
      score: 41,
      loadTime: "4.2s",
      badge: "Outdated Layout",
      headline: "We Do Web Design And Development Services For You",
      subcopy:
        "Generic stock-heavy sections, inconsistent spacing, and unclear next steps for high-value clients.",
      cta: "Contact Us",
      issues: [
        "Generic positioning that blends in with competitors",
        "Render-blocking scripts & inconsistent spacing",
        "No low-friction proof before asking for a call",
      ],
    },
    after: {
      score: 96,
      loadTime: "0.6s",
      badge: "AH Flagship (96/100)",
      headline: "High-speed digital flagships built to win trust fast.",
      subcopy:
        "Authoritative dark-and-gold visual craft, clear service scope, and risk-free sample entry points.",
      cta: "Get a Free Sample",
      wins: [
        "Clear positioning tailored to high-value decision makers",
        "Sub-second perceived speed & crisp responsive rhythm",
        "Structured sections guiding visitors smoothly to action",
      ],
    },
  },
  {
    id: "platform",
    label: "Web App & Portal",
    url: "portal-upgrade.ahtechvision.studio",
    beforeImg: "",
    afterImg: "",
    before: {
      score: 39,
      loadTime: "4.6s",
      badge: "Dated Interface",
      headline: "System Dashboard — Manage Records & Users",
      subcopy:
        "Dense tables, cramped controls, and sluggish UI transitions that slow daily workflows.",
      cta: "Login",
      issues: [
        "Visual clutter & cramped controls on smaller screens",
        "Unstructured hierarchy making key actions hard to spot",
        "Slow initial load & jarring layout shifts",
      ],
    },
    after: {
      score: 94,
      loadTime: "0.8s",
      badge: "AH Flagship (94/100)",
      headline: "Precision workflows wrapped in a calm, modern UI.",
      subcopy:
        "Clean component architecture, scannable data density, and responsive layouts built for daily speed.",
      cta: "Request Walkthrough",
      wins: [
        "Cleaner information hierarchy & scannable UI blocks",
        "Responsive behavior across desktop, tablet & mobile",
        "Engineered for maintainability & fast interactions",
      ],
    },
  },
];

export default function BeforeAfter() {
  const [activeCaseId, setActiveCaseId] = useState("agency");
  const [sliderPos, setSliderPos] = useState(50);
  const [imgErrors, setImgErrors] = useState({});
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const currentCase =
    CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];

  const hasBeforeImg =
    Boolean(currentCase.beforeImg) && !imgErrors[`${currentCase.id}-before`];
  const hasAfterImg =
    Boolean(currentCase.afterImg) && !imgErrors[`${currentCase.id}-after`];

  const updateSliderFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPercent));
    setSliderPos(Math.round(clamped));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = (e) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <section
      id="before-after"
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
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "1000px",
          height: "420px",
          background:
            "radial-gradient(ellipse at top, rgba(217, 189, 122, 0.09), transparent 72%)",
          pointerEvents: "none",
        }}
      />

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
        {/* TOP HEADER */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "28px",
            alignItems: "end",
            marginBottom: "36px",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  width: "22px",
                  height: "1px",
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
                Before &amp; After Transformation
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
              From outdated to{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                unmistakably modern.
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
              Drag the comparison handle from end to end to inspect how we
              replace slow, cluttered pages with fast performance, sharp visual
              hierarchy, and clear conversion structure.
            </p>
          </div>
        </div>

        {/* SCENARIO TABS + QUICK SLIDER PRESETS */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {CASE_STUDIES.map((item) => {
              const active = item.id === activeCaseId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveCaseId(item.id)}
                  style={{
                    boxSizing: "border-box",
                    padding: "10px 16px",
                    borderRadius: "9999px",
                    fontSize: "12.5px",
                    fontWeight: active ? 700 : 500,
                    cursor: "pointer",
                    border: active
                      ? "1px solid #D9BD7A"
                      : "1px solid rgba(255, 255, 255, 0.1)",
                    backgroundColor: active
                      ? "#D9BD7A"
                      : "rgba(255, 255, 255, 0.025)",
                    color: active ? "#090A0F" : "#A1A1AA",
                  }}
                  className="transition-all duration-200 hover:border-[#D9BD7A]/60 hover:text-white"
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              fontSize: "12px",
            }}
          >
            <span style={{ color: "#8E929F", marginRight: "4px" }}>View:</span>
            {[
              { label: "Full After", val: 100 },
              { label: "50 / 50", val: 50 },
              { label: "Full Before", val: 0 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSliderPos(preset.val)}
                style={{
                  boxSizing: "border-box",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  fontSize: "11.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                  border:
                    sliderPos === preset.val
                      ? "1px solid rgba(217, 189, 122, 0.55)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                  backgroundColor:
                    sliderPos === preset.val
                      ? "rgba(217, 189, 122, 0.14)"
                      : "rgba(255, 255, 255, 0.02)",
                  color: sliderPos === preset.val ? "#E8D090" : "#A1A1AA",
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* INTERACTIVE BROWSER COMPARISON FRAME */}
        <div
          style={{
            boxSizing: "border-box",
            width: "100%",
            borderRadius: "22px",
            padding: "1px",
            background:
              "linear-gradient(145deg, rgba(217,189,122,0.45), rgba(255,255,255,0.06) 45%, rgba(217,189,122,0.2))",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.65)",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              boxSizing: "border-box",
              width: "100%",
              borderRadius: "21px",
              backgroundColor: "#0C0E14",
              overflow: "hidden",
            }}
          >
            {/* Browser Top Chrome */}
            <div
              style={{
                boxSizing: "border-box",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "14px 22px",
                backgroundColor: "#11141D",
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
                    opacity: 0.75,
                  }}
                />
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "9999px",
                    backgroundColor: "#F59E0B",
                    opacity: 0.75,
                  }}
                />
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "9999px",
                    backgroundColor: "#10B981",
                    opacity: 0.75,
                  }}
                />
              </div>

              <div
                style={{
                  padding: "5px 16px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  fontSize: "11.5px",
                  color: "#A1A1AA",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {currentCase.url}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "12px",
                  fontSize: "11.5px",
                }}
              >
                <span style={{ color: "#F87171", fontWeight: 600 }}>
                  Before: {currentCase.before.score}/100 ({currentCase.before.loadTime})
                </span>
                <span style={{ color: "#52525B" }}>|</span>
                <span style={{ color: "#E8D090", fontWeight: 700 }}>
                  After: {currentCase.after.score}/100 ({currentCase.after.loadTime})
                </span>
              </div>
            </div>

            {/* Draggable Comparison Stage */}
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                boxSizing: "border-box",
                position: "relative",
                width: "100%",
                minHeight: "410px",
                cursor: "ew-resize",
                userSelect: "none",
                touchAction: "none",
                overflow: "hidden",
              }}
            >
              {/* BASE LAYER: MODERN AH FLAGSHIP ("AFTER") */}
              {hasAfterImg ? (
                <img
                  src={currentCase.afterImg}
                  alt={`${currentCase.label} after redesign`}
                  onError={() =>
                    setImgErrors((prev) => ({
                      ...prev,
                      [`${currentCase.id}-after`]: true,
                    }))
                  }
                  style={{
                    width: "100%",
                    height: "410px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : (
                <div
                  style={{
                    boxSizing: "border-box",
                    position: "relative",
                    width: "100%",
                    minHeight: "410px",
                    padding: "36px 28px",
                    background:
                      "radial-gradient(circle at 80% 20%, rgba(217, 189, 122, 0.14), transparent 50%), linear-gradient(180deg, #0D0F16 0%, #090A0F 100%)",
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                    gap: "28px",
                    alignItems: "center",
                  }}
                >
                  {currentCase.afterImg && (
                    <img
                      src={currentCase.afterImg}
                      alt=""
                      aria-hidden="true"
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [`${currentCase.id}-after`]: true,
                        }))
                      }
                      style={{ display: "none" }}
                    />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "5px 12px",
                        borderRadius: "9999px",
                        backgroundColor: "rgba(217, 189, 122, 0.14)",
                        border: "1px solid rgba(217, 189, 122, 0.4)",
                        color: "#E8D090",
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: "16px",
                      }}
                    >
                      <Zap size={12} />
                      <span>{currentCase.after.badge}</span>
                    </div>

                    <h3
                      style={{
                        fontSize: "clamp(1.5rem, 2.6vw, 2.15rem)",
                        fontWeight: 800,
                        lineHeight: 1.15,
                        color: "#FFFFFF",
                        marginBottom: "12px",
                      }}
                    >
                      {currentCase.after.headline}
                    </h3>

                    <p
                      style={{
                        fontSize: "13.5px",
                        lineHeight: 1.65,
                        color: "#B4B4BC",
                        marginBottom: "22px",
                        maxWidth: "460px",
                      }}
                    >
                      {currentCase.after.subcopy}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "11px 20px",
                          borderRadius: "10px",
                          background:
                            "linear-gradient(135deg, #E6CE8E, #D9BD7A)",
                          color: "#090A0F",
                          fontSize: "11.5px",
                          fontWeight: 800,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        <span>{currentCase.after.cta}</span>
                        <ArrowUpRight size={14} strokeWidth={2.5} />
                      </span>

                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "11px 16px",
                          borderRadius: "10px",
                          border: "1px solid rgba(255,255,255,0.12)",
                          backgroundColor: "rgba(255,255,255,0.03)",
                          color: "#E4E4E7",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        <Gauge size={14} color="#10B981" />
                        <span>Load: {currentCase.after.loadTime}</span>
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      boxSizing: "border-box",
                      minWidth: 0,
                      padding: "22px",
                      borderRadius: "16px",
                      backgroundColor: "rgba(255, 255, 255, 0.025)",
                      border: "1px solid rgba(217, 189, 122, 0.25)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#E8D090",
                        marginBottom: "14px",
                      }}
                    >
                      Engineering &amp; UX Upgrades
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      {currentCase.after.wins.map((win) => (
                        <div
                          key={win}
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
                            color="#10B981"
                            style={{ marginTop: "2px", flexShrink: 0 }}
                          />
                          <span>{win}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* CLIPPED OVERLAY LAYER: OUTDATED WEBSITE ("BEFORE") */}
              {hasBeforeImg ? (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                    WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                >
                  <img
                    src={currentCase.beforeImg}
                    alt={`${currentCase.label} before redesign`}
                    onError={() =>
                      setImgErrors((prev) => ({
                        ...prev,
                        [`${currentCase.id}-before`]: true,
                      }))
                    }
                    style={{
                      width: "100%",
                      height: "410px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    boxSizing: "border-box",
                    position: "absolute",
                    inset: 0,
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                    WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                    padding: "36px 28px",
                    backgroundColor: "#141112",
                    backgroundImage:
                      "repeating-linear-gradient(45deg, rgba(239,68,68,0.03) 0px, rgba(239,68,68,0.03) 2px, transparent 2px, transparent 14px)",
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                    gap: "28px",
                    alignItems: "center",
                  }}
                >
                  {currentCase.beforeImg && (
                    <img
                      src={currentCase.beforeImg}
                      alt=""
                      aria-hidden="true"
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [`${currentCase.id}-before`]: true,
                        }))
                      }
                      style={{ display: "none" }}
                    />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "5px 12px",
                        borderRadius: "6px",
                        backgroundColor: "rgba(239, 68, 68, 0.14)",
                        border: "1px solid rgba(239, 68, 68, 0.35)",
                        color: "#FCA5A5",
                        fontSize: "10.5px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        marginBottom: "16px",
                      }}
                    >
                      <AlertTriangle size={12} />
                      <span>
                        {currentCase.before.badge} · {currentCase.before.score}/100
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "clamp(1.4rem, 2.4vw, 1.95rem)",
                        fontWeight: 700,
                        lineHeight: 1.2,
                        color: "#D4D4D8",
                        marginBottom: "12px",
                      }}
                    >
                      {currentCase.before.headline}
                    </h3>

                    <p
                      style={{
                        fontSize: "13px",
                        lineHeight: 1.6,
                        color: "#9CA3AF",
                        marginBottom: "20px",
                        maxWidth: "450px",
                      }}
                    >
                      {currentCase.before.subcopy}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "10px 16px",
                          borderRadius: "4px",
                          backgroundColor: "#27272A",
                          border: "1px solid rgba(255,255,255,0.14)",
                          color: "#D4D4D8",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        {currentCase.before.cta}
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          padding: "10px 14px",
                          borderRadius: "4px",
                          backgroundColor: "rgba(239,68,68,0.1)",
                          color: "#FCA5A5",
                          fontSize: "12px",
                        }}
                      >
                        <Clock size={13} />
                        <span>Slow load: {currentCase.before.loadTime}</span>
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      boxSizing: "border-box",
                      minWidth: 0,
                      padding: "22px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(0, 0, 0, 0.35)",
                      border: "1px dashed rgba(248, 113, 113, 0.35)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#F87171",
                        marginBottom: "14px",
                      }}
                    >
                      What Holds Back Older Sites
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      {currentCase.before.issues.map((issue) => (
                        <div
                          key={issue}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "10px",
                            fontSize: "12.5px",
                            color: "#A1A1AA",
                            lineHeight: 1.5,
                          }}
                        >
                          <span
                            style={{
                              width: "6px",
                              height: "6px",
                              borderRadius: "9999px",
                              backgroundColor: "#F87171",
                              marginTop: "6px",
                              flexShrink: 0,
                            }}
                          />
                          <span>{issue}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* VERTICAL DIVIDER LINE & DRAG HANDLE */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${sliderPos}%`,
                  transform: "translateX(-50%)",
                  width: "2px",
                  backgroundColor: "#D9BD7A",
                  boxShadow: "0 0 18px rgba(217, 189, 122, 0.65)",
                  pointerEvents: "none",
                  zIndex: 20,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "9999px",
                    background:
                      "linear-gradient(135deg, #F5E1AE, #D9BD7A)",
                    color: "#090A0F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 28px rgba(0, 0, 0, 0.65)",
                    border: "2px solid #090A0F",
                  }}
                >
                  <MoveHorizontal size={18} strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* Full-Range Slider Bar (0% to 100%) */}
            <div
              style={{
                boxSizing: "border-box",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
                padding: "14px 22px",
                backgroundColor: "#11141D",
                borderTop: "1px solid rgba(255, 255, 255, 0.07)",
                fontSize: "12px",
                color: "#A1A1AA",
              }}
            >
              <span>Before ({currentCase.before.score}/100)</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPos}
                aria-label="Compare before and after website transformation"
                onChange={(e) => setSliderPos(Number(e.target.value))}
                style={{
                  flex: "1 1 220px",
                  accentColor: "#D9BD7A",
                  cursor: "pointer",
                }}
              />
              <span style={{ color: "#E8D090", fontWeight: 700 }}>
                After ({currentCase.after.score}/100)
              </span>
            </div>
          </div>
        </div>

        {/* 3-PILLAR PROOF STRIP */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "18px",
          }}
        >
          {[
            {
              icon: Gauge,
              title: "85–90%+ Speed Focus",
              text: "Lean assets, clean rendering, and performance-first builds that respect visitor patience.",
            },
            {
              icon: Layers,
              title: "Cohesive Brand Craft",
              text: "Consistent typography, spacing, and dark-and-gold visual polish from header to footer.",
            },
            {
              icon: ImageIcon,
              title: "Real Visual Proof",
              text: "Swap in real before/after captures anytime to showcase actual client and studio upgrades.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                style={{
                  boxSizing: "border-box",
                  minWidth: 0,
                  padding: "22px",
                  borderRadius: "16px",
                  backgroundColor: "#0C0E14",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(217, 189, 122, 0.1)",
                    border: "1px solid rgba(217, 189, 122, 0.28)",
                    color: "#E6CE8E",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={17} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      marginBottom: "5px",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: "#A1A1AA",
                    }}
                  >
                    {pillar.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}