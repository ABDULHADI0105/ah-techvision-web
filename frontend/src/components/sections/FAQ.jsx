import { useState } from "react";
import { ChevronDown, ArrowUpRight, Sparkles } from "lucide-react";

const FAQ_CATEGORIES = ["All", "Free Sample & Speed", "Process & Stack"];

const FAQ_ITEMS = [
  {
    id: "free-sample-how",
    category: "Free Sample & Speed",
    question: "How does the free homepage sample work?",
    answer:
      "Share your current website URL (or a quick note on what you want to build). We put together a tailored homepage preview or initial direction so you can see the visual polish and structure before committing to a full project.",
  },
  {
    id: "speed-optimization",
    category: "Free Sample & Speed",
    question: "How do you achieve 85–90%+ speed optimization?",
    answer:
      "We diagnose heavy media, render-blocking assets, layout shifts, and bloated code or plugins—then optimize asset loading, clean up scripts, and refine structure so pages load fast and score strongly on performance benchmarks.",
  },
  {
    id: "stack-and-platforms",
    category: "Process & Stack",
    question: "Which platforms and technologies do you work with?",
    answer:
      "We build across custom React/frontend architectures, Laravel and full-stack web apps, WordPress, Wix redesigns, e-commerce storefronts, and mobile experiences—choosing the stack that fits your goals rather than forcing a one-size-fits-all tool.",
  },
  {
    id: "project-timeline",
    category: "Process & Stack",
    question: "How long does a website project take?",
    answer:
      "Focused speed audits or landing pages often take a few days, while bespoke multi-section websites or full-stack builds typically take 2 to 6 weeks depending on scope, content readiness, and integrations.",
  },
  {
    id: "outdated-site-upgrade",
    category: "Free Sample & Speed",
    question: "Can I upgrade an outdated website without starting from zero?",
    answer:
      "Yes. Whether your current site is on WordPress, Wix, or custom code, we can modernize the UI, improve mobile responsiveness, fix speed bottlenecks, and keep what already works for your business.",
  },
  {
    id: "global-delivery",
    category: "Process & Stack",
    question: "Do you work with international clients as well as local ones?",
    answer:
      "Yes. As an independent digital studio with global delivery, we collaborate smoothly across time zones with clear milestones, transparent updates, and structured deliverables.",
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState("free-sample-how");

  const visibleFaqs =
    activeCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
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
          bottom: "8%",
          left: "12%",
          width: "480px",
          height: "480px",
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "44px",
            alignItems: "start",
          }}
        >
          {/* LEFT COLUMN: HEADING + FILTER + DIRECT PROMPT */}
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
                  textTransform: "uppercase",
                  color: "#E8D090",
                }}
              >
                FAQ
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
                fontSize: "clamp(2.1rem, 4vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
                marginBottom: "18px",
              }}
            >
              Good questions,{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                clear answers.
              </span>
            </h2>

            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.72,
                color: "#A1A1AA",
                maxWidth: "430px",
                marginBottom: "28px",
              }}
            >
              Straightforward answers on free samples, speed optimization,
              timelines, and how we build without guesswork.
            </p>

            {/* Category Filter Pills */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "32px",
              }}
            >
              {FAQ_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      boxSizing: "border-box",
                      padding: "9px 16px",
                      borderRadius: "9999px",
                      fontSize: "12px",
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
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Still Have a Question Card */}
            <div
              style={{
                boxSizing: "border-box",
                padding: "22px",
                borderRadius: "16px",
                backgroundColor: "#0C0E14",
                border: "1px solid rgba(217, 189, 122, 0.24)",
                maxWidth: "430px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#E8D090",
                  marginBottom: "6px",
                }}
              >
                <Sparkles size={14} />
                <span>Have a specific requirement?</span>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  lineHeight: 1.6,
                  color: "#A1A1AA",
                  marginBottom: "14px",
                }}
              >
                Send over your current link or project brief and we&apos;ll
                point you to the right starting step.
              </p>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  color: "#E8D090",
                  textDecoration: "none",
                }}
              >
                <span>Ask a question</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: ACCORDION LIST */}
          <div
            style={{
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            {visibleFaqs.map((item, idx) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  style={{
                    boxSizing: "border-box",
                    borderRadius: "16px",
                    backgroundColor: isOpen ? "#10131C" : "#0C0E14",
                    border: isOpen
                      ? "1px solid rgba(217, 189, 122, 0.5)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    overflow: "hidden",
                  }}
                  className="transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    style={{
                      boxSizing: "border-box",
                      width: "100%",
                      padding: "20px 22px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      textAlign: "left",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "12px",
                        minWidth: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11.5px",
                          fontWeight: 800,
                          color: isOpen ? "#E8D090" : "#71717A",
                          flexShrink: 0,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          fontSize: "15.5px",
                          fontWeight: 700,
                          lineHeight: 1.4,
                          color: "#FFFFFF",
                        }}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "9999px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        backgroundColor: isOpen
                          ? "rgba(217, 189, 122, 0.16)"
                          : "rgba(255, 255, 255, 0.04)",
                        color: isOpen ? "#E6CE8E" : "#A1A1AA",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                      }}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: "0 22px 22px 46px",
                        fontSize: "13.5px",
                        lineHeight: 1.7,
                        color: "#B4B4BC",
                      }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}