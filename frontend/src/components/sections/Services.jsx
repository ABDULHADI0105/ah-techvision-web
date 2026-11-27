import { useState } from "react";
import {
  Code2,
  Gauge,
  Globe,
  ShoppingBag,
  Sparkles,
  Layers,
  Palette,
  FileText,
  Smartphone,
  Server,
  Search,
  Wrench,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

const CATEGORIES = [
  "All Services",
  "Web & Full-Stack",
  "Speed & Optimization",
  "Brand & Growth",
];

const SERVICES_DATA = [
  {
    id: 1,
    category: "Web & Full-Stack",
    code: "01",
    title: "Custom Web Platforms & Flagships",
    summary:
      "Bespoke, high-converting websites engineered from scratch with modern architecture and tailored user journeys.",
    deliverables: [
      "Custom UI/UX architecture & responsive layout system",
      "Clean component structure with smooth motion & transitions",
      "SEO-ready semantic markup & conversion-focused sections",
    ],
    timeline: "2–4 Weeks",
    icon: Globe,
  },
  {
    id: 2,
    category: "Web & Full-Stack",
    code: "02",
    title: "Full-Stack React & Laravel Systems",
    summary:
      "Scalable web applications, custom admin panels, APIs, and relational/NoSQL databases built for real operations.",
    deliverables: [
      "React / Next.js frontend paired with Laravel / Node.js backend",
      "Role-based dashboards, authentication & REST APIs",
      "MySQL / MongoDB schema design & deployment setup",
    ],
    timeline: "3–6 Weeks",
    icon: Code2,
  },
  {
    id: 3,
    category: "Speed & Optimization",
    code: "03",
    title: "85–90%+ Speed Optimization",
    summary:
      "Aggressive performance tuning for slow websites—slashing load times and improving Core Web Vitals scores.",
    deliverables: [
      "Asset compression, modern image formats & lazy loading",
      "Render-blocking script cleanup & caching strategy",
      "Before/after PageSpeed & Core Web Vitals benchmark report",
    ],
    timeline: "3–7 Days",
    icon: Gauge,
  },
  {
    id: 4,
    category: "Web & Full-Stack",
    code: "04",
    title: "E-Commerce & Conversion Stores",
    summary:
      "High-trust online storefronts with streamlined product discovery, cart flows, and frictionless checkout.",
    deliverables: [
      "Custom product catalogs, filters & variant management",
      "Mobile-first shopping cart & order workflow",
      "Speed-tuned storefront built to maximize conversions",
    ],
    timeline: "2–5 Weeks",
    icon: ShoppingBag,
  },
  {
    id: 5,
    category: "Brand & Growth",
    code: "05",
    title: "High-Converting Landing Pages",
    summary:
      "Focused campaign and launch pages crafted to turn paid traffic, demos, and free-sample offers into leads.",
    deliverables: [
      "Clear value hierarchy, social proof & strong CTAs",
      "Fast load times across mobile & desktop viewports",
      "Lead capture flow ready for campaigns & analytics",
    ],
    timeline: "4–7 Days",
    icon: Sparkles,
  },
  {
    id: 6,
    category: "Web & Full-Stack",
    code: "06",
    title: "WordPress & Custom Theme Craft",
    summary:
      "Tailored WordPress builds and custom theme refinements without bloated plugins or sluggish page builders.",
    deliverables: [
      "Custom layout styling & responsive mobile polish",
      "Plugin audit & bloat removal for smoother editing",
      "Easy client content management for marketing teams",
    ],
    timeline: "1–3 Weeks",
    icon: Layers,
  },
  {
    id: 7,
    category: "Brand & Growth",
    code: "07",
    title: "Brand Identity & Visual Systems",
    summary:
      "Cohesive color palettes, typography scales, monograms, and visual rules that make your brand unmistakable.",
    deliverables: [
      "Logo / monogram refinements & dark/light color tokens",
      "Typography pairing & UI component styling rules",
      "Consistent visual direction across web & social assets",
    ],
    timeline: "1–2 Weeks",
    icon: Palette,
  },
  {
    id: 8,
    category: "Speed & Optimization",
    code: "08",
    title: "Legacy Redesign & Modernization",
    summary:
      "Transform dated, cluttered websites into crisp, authoritative digital flagships without losing brand equity.",
    deliverables: [
      "Modern visual overhaul aligned with current positioning",
      "Structural cleanup of outdated pages & sections",
      "Smooth migration path with zero guesswork",
    ],
    timeline: "2–4 Weeks",
    icon: Wrench,
  },
  {
    id: 9,
    category: "Brand & Growth",
    code: "09",
    title: "Conversion Copy & Offer Positioning",
    summary:
      "Sharp, persuasive messaging that clarifies what you build, why it matters, and why clients should act now.",
    deliverables: [
      "Headline, hero positioning & value proposition copy",
      "Service descriptions, FAQs & call-to-action copy",
      "Tone calibration for international & local clients",
    ],
    timeline: "3–6 Days",
    icon: FileText,
  },
  {
    id: 10,
    category: "Web & Full-Stack",
    code: "10",
    title: "Mobile & Cross-Device Experiences",
    summary:
      "Responsive web and mobile-ready experiences designed for thumb-friendly navigation and crisp alignment.",
    deliverables: [
      "Breakpoint testing across mobile, tablet & widescreen",
      "Touch-friendly menus, cards & interactive controls",
      "Consistent performance on cellular connections",
    ],
    timeline: "1–3 Weeks",
    icon: Smartphone,
  },
  {
    id: 11,
    category: "Speed & Optimization",
    code: "11",
    title: "Technical SEO & Performance Audit",
    summary:
      "Actionable diagnostics covering site speed, metadata structure, indexing health, and technical bottlenecks.",
    deliverables: [
      "Full speed, structure & UX bottleneck breakdown",
      "Prioritized fix roadmap ranked by business impact",
      "Clear guidance before committing to a full build",
    ],
    timeline: "2–4 Days",
    icon: Search,
  },
  {
    id: 12,
    category: "Web & Full-Stack",
    code: "12",
    title: "Deployment, Hosting & Ongoing Care",
    summary:
      "Reliable production launches, environment configuration, and post-launch support so your site stays sharp.",
    deliverables: [
      "Production build, domain & hosting/cloud setup",
      "Post-launch bug fixes & stability verification",
      "Optional ongoing updates & speed monitoring",
    ],
    timeline: "Ongoing",
    icon: Server,
  },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All Services");
  const [expandedId, setExpandedId] = useState(null);

  const filteredServices =
    activeCategory === "All Services"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === activeCategory);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      style={{
        position: "relative",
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
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: "960px",
          height: "360px",
          background:
            "radial-gradient(ellipse at top, rgba(217, 189, 122, 0.08), transparent 70%)",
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
          padding: "88px 24px 96px",
        }}
      >
        {/* SECTION HEADER */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "28px",
            alignItems: "end",
            marginBottom: "36px",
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
                Services
              </span>
            </div>

            <h2
              style={{
                fontSize: "clamp(2rem, 3.8vw, 3.15rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: "#FFFFFF",
              }}
            >
              Digital craft,{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                built around your next move.
              </span>
            </h2>
          </div>

          <div
            style={{
              maxWidth: "440px",
              justifySelf: "start",
            }}
          >
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.7,
                color: "#A1A1AA",
              }}
            >
              Focused, senior-level execution across design, full-stack
              engineering, and performance—structured so you get clarity, speed,
              and measurable ROI.
            </p>
          </div>
        </div>

        {/* FILTER TABS */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "40px",
            paddingBottom: "20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
          }}
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedId(null);
                }}
                style={{
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  fontSize: "12.5px",
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: "0.02em",
                  cursor: "pointer",
                  border: isActive
                    ? "1px solid #D9BD7A"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  backgroundColor: isActive
                    ? "#D9BD7A"
                    : "rgba(255, 255, 255, 0.025)",
                  color: isActive ? "#090A0F" : "#A1A1AA",
                }}
                className="transition-all duration-200 hover:border-[#D9BD7A]/60 hover:text-white"
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* SERVICES GRID (3 COLUMNS ON DESKTOP) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 350px), 1fr))",
            gap: "20px",
          }}
        >
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            const isExpanded = expandedId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => toggleExpand(service.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleExpand(service.id);
                  }
                }}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "26px",
                  borderRadius: "18px",
                  backgroundColor: isExpanded ? "#10121A" : "#0C0E14",
                  border: isExpanded
                    ? "1px solid rgba(217, 189, 122, 0.5)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  cursor: "pointer",
                  textAlign: "left",
                }}
                className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#D9BD7A]/40 hover:bg-[#10121A]"
              >
                <div>
                  {/* Card Top Row: Icon + Category + Expand Arrow */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "22px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "11px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "rgba(217, 189, 122, 0.1)",
                          border: "1px solid rgba(217, 189, 122, 0.28)",
                          color: "#E6CE8E",
                        }}
                      >
                        <IconComponent size={18} />
                      </div>

                      <span
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#D9BD7A",
                        }}
                      >
                        {service.category}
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
                        backgroundColor: "rgba(255, 255, 255, 0.04)",
                        color: isExpanded ? "#E6CE8E" : "#A1A1AA",
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.25s ease",
                      }}
                    >
                      <ChevronDown size={15} />
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: "#FFFFFF",
                      marginBottom: "10px",
                    }}
                  >
                    {service.title}
                  </h3>

                  {/* Service Summary */}
                  <p
                    style={{
                      fontSize: "13.5px",
                      lineHeight: 1.65,
                      color: "#A1A1AA",
                    }}
                  >
                    {service.summary}
                  </p>

                  {/* Expandable Deliverables */}
                  {isExpanded && (
                    <div
                      style={{
                        marginTop: "20px",
                        paddingTop: "18px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#E6CE8E",
                          marginBottom: "10px",
                        }}
                      >
                        What&apos;s Included
                      </p>
                      <ul
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          marginBottom: "16px",
                          paddingLeft: 0,
                          listStyle: "none",
                        }}
                      >
                        {service.deliverables.map((point) => (
                          <li
                            key={point}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "8px",
                              fontSize: "12.5px",
                              lineHeight: 1.5,
                              color: "#D4D4D8",
                            }}
                          >
                            <span
                              style={{
                                width: "5px",
                                height: "5px",
                                borderRadius: "9999px",
                                backgroundColor: "#D9BD7A",
                                marginTop: "7px",
                                flexShrink: 0,
                              }}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingTop: "10px",
                          fontSize: "12px",
                        }}
                      >
                        <span style={{ color: "#8E929F" }}>
                          Typical turnaround:{" "}
                          <strong style={{ color: "#E4E4E7" }}>
                            {service.timeline}
                          </strong>
                        </span>
                        <a
                          href="#free-sample"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            color: "#E6CE8E",
                            fontWeight: 700,
                            textDecoration: "none",
                          }}
                        >
                          <span>Free sample</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div
                  style={{
                    marginTop: "22px",
                    paddingTop: "14px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "11.5px",
                    color: "#71717A",
                  }}
                >
                  <span>#{service.code}</span>
                  <span style={{ color: isExpanded ? "#D9BD7A" : "#A1A1AA" }}>
                    {isExpanded ? "Hide scope" : "View scope"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM CTA STRIP */}
        <div
          style={{
            marginTop: "48px",
            padding: "24px 28px",
            borderRadius: "16px",
            backgroundColor: "rgba(217, 189, 122, 0.06)",
            border: "1px solid rgba(217, 189, 122, 0.24)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "17px",
                fontWeight: 700,
                color: "#FFFFFF",
                marginBottom: "4px",
              }}
            >
              Not sure which package fits your current website?
            </h3>
            <p style={{ fontSize: "13px", color: "#A1A1AA" }}>
              Start with a free homepage sample or speed audit before making a
              commitment.
            </p>
          </div>

          <a
            href="#free-sample"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "13px 22px",
              borderRadius: "10px",
              background:
                "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 60%, #C5A358 100%)",
              color: "#090A0F",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            <span>Get a free homepage sample</span>
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
}