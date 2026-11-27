import { useState } from "react";
import {
  ArrowUpRight,
  Layers,
  Gauge,
  Smartphone,
  Database,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const PORTFOLIO_FILTERS = [
  "All Work",
  "WordPress & Wix",
  "E-Commerce & Mobile",
  "Full-Stack & ERP",
];

function CardVisual({ project, failedLocal, onLocalError }) {
  const hasLocal = Boolean(project.localImage) && !failedLocal;

  if (hasLocal) {
    return (
      <img
        src={project.localImage}
        alt={project.title}
        onError={onLocalError}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        padding: "16px 18px",
        boxSizing: "border-box",
        background: project.bgGradient,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Row: Code + Category + Speed Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
        }}
      >
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "9999px",
            backgroundColor: "rgba(8, 9, 13, 0.72)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            fontSize: "10px",
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: "#E8D090",
          }}
        >
          #{project.code} · {project.category}
        </span>

        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            padding: "4px 10px",
            borderRadius: "9999px",
            backgroundColor: "rgba(8, 9, 13, 0.75)",
            border: "1px solid rgba(217, 189, 122, 0.42)",
            color: "#F5E1AE",
            fontSize: "10px",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          <Gauge size={11} />
          <span>{project.metric}</span>
        </span>
      </div>

      {/* Mini UI Preview Window Inside Card */}
      <div
        style={{
          borderRadius: "12px",
          backgroundColor: "rgba(9, 10, 15, 0.86)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          padding: "12px 14px",
          boxShadow: "0 12px 28px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "8px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "9999px",
                backgroundColor: "#F87171",
                opacity: 0.8,
              }}
            />
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "9999px",
                backgroundColor: "#FBBF24",
                opacity: 0.8,
              }}
            />
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "9999px",
                backgroundColor: "#34D399",
                opacity: 0.8,
              }}
            />
            <span
              style={{
                marginLeft: "6px",
                fontSize: "10px",
                color: "#A1A1AA",
                fontWeight: 600,
              }}
            >
              {project.previewLabel}
            </span>
          </div>

          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              color: "#E8D090",
            }}
          >
            {project.previewStat}
          </span>
        </div>

        {/* Visual Metric Bars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: "10px",
            alignItems: "center",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              height: "7px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: project.barWidth,
                height: "100%",
                borderRadius: "9999px",
                background:
                  "linear-gradient(90deg, #D9BD7A 0%, #F5E1AE 100%)",
              }}
            />
          </div>

          <div
            style={{
              fontSize: "10px",
              color: "#D4D4D8",
              textAlign: "right",
              fontWeight: 600,
            }}
          >
            {project.highlightTag}
          </div>
        </div>

        {/* Stack Chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.stack.map((tech) => (
            <span
              key={tech}
              style={{
                padding: "3px 8px",
                borderRadius: "6px",
                backgroundColor: "rgba(217, 189, 122, 0.1)",
                border: "1px solid rgba(217, 189, 122, 0.24)",
                fontSize: "10px",
                color: "#F5E1AE",
                fontWeight: 600,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    id: "wordpress-flagship",
    code: "01",
    category: "WordPress & Wix",
    title: "WordPress Flagship & 90+ Speed Rebuild",
    stack: ["WordPress", "Custom Theme", "Speed Tuning"],
    metric: "92/100 Speed",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 80% 20%, rgba(217, 189, 122, 0.28), transparent 58%), linear-gradient(135deg, #171A26 0%, #0B0D14 100%)",
    previewLabel: "wp-flagship.ahtechvision.studio",
    previewStat: "0.7s Load",
    barWidth: "92%",
    highlightTag: "Core Web Vitals Ready",
    summary:
      "Rebuilt a slow, plugin-heavy WordPress site into a crisp editorial flagship with streamlined layout sections and fast load times.",
    challenge:
      "Bloated page-builder styles and unoptimized media were hurting mobile speed and hiding key service calls to action.",
    outcome:
      "Cleaner custom styling, faster asset delivery, and a clear structure guiding visitors to request samples or inquiries.",
  },
  {
    id: "wix-redesign",
    code: "02",
    category: "WordPress & Wix",
    title: "Wix Studio Conversion & Brand Redesign",
    stack: ["Wix Redesign", "UI Hierarchy", "Mobile Polish"],
    metric: "88% Speed Focus",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 18% 22%, rgba(230, 206, 142, 0.24), transparent 58%), linear-gradient(135deg, #191612 0%, #0B0C11 100%)",
    previewLabel: "wix-flagship.ahtechvision.studio",
    previewStat: "Mobile Polished",
    barWidth: "88%",
    highlightTag: "High-Trust Layout",
    summary:
      "Modernized an outdated Wix site with sharper typography, refined spacing, and high-trust conversion sections across desktop and mobile.",
    challenge:
      "Dated visual blocks and crowded sections made the brand look generic and slowed down visitor engagement.",
    outcome:
      "Cohesive dark-and-gold visual polish, structured service flow, and responsive spacing across viewports.",
  },
  {
    id: "watchhub",
    code: "03",
    category: "E-Commerce & Mobile",
    title: "WATCHHUB — Luxury Timepiece App",
    stack: ["Flutter", "Firebase", "Provider"],
    metric: "94/100 Smooth UI",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 85% 25%, rgba(217, 189, 122, 0.24), transparent 58%), linear-gradient(135deg, #141822 0%, #0A0C12 100%)",
    previewLabel: "watchhub · mobile store",
    previewStat: "60fps Cart",
    barWidth: "94%",
    highlightTag: "Firestore Sync",
    summary:
      "Mobile watch storefront featuring custom welcome motion, real-time Firestore catalog sync, and responsive cart state.",
    challenge:
      "Deliver an upscale browsing experience on mobile devices with smooth cart updates and zero sluggish screen transitions.",
    outcome:
      "Structured Firestore collections, reactive cart state, and clean product cards built for quick discovery.",
  },
  {
    id: "elegance-salon",
    code: "04",
    category: "E-Commerce & Mobile",
    title: "Elegance Salon — Booking & Studio Web",
    stack: ["Responsive UI", "Booking Flow", "Custom Styling"],
    metric: "89% Speed Target",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 20% 75%, rgba(217, 189, 122, 0.22), transparent 58%), linear-gradient(135deg, #18141C 0%, #0B0C10 100%)",
    previewLabel: "elegance-salon.web",
    previewStat: "Fast Booking",
    barWidth: "89%",
    highlightTag: "Service Showcase",
    summary:
      "Modern grooming and salon web experience pairing refined visual presentation with intuitive service booking workflows.",
    challenge:
      "Replace cluttered appointment pages with a clear service overview and streamlined client request journey.",
    outcome:
      "Cohesive dark/gold brand styling, structured service tiers, and clear call-to-action placement.",
  },
  {
    id: "enterprise-erp",
    code: "05",
    category: "Full-Stack & ERP",
    title: "Multi-Location Factory & Ledger ERP",
    stack: ["PHP", "MySQL", "Role Dashboards"],
    metric: "Multi-Site Ready",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 80% 70%, rgba(217, 189, 122, 0.22), transparent 58%), linear-gradient(135deg, #111722 0%, #090B10 100%)",
    previewLabel: "erp-ledger · multi-site",
    previewStat: "Relational DB",
    barWidth: "91%",
    highlightTag: "Production & Billing",
    summary:
      "Operational management system tracking production logs, regional employee ledgers, vendor balances, and billing.",
    challenge:
      "Consolidate scattered spreadsheets and manual billing records into a structured relational database model.",
    outcome:
      "Normalized tables, clearer ledger visibility, and faster operational reporting across locations.",
  },
  {
    id: "tracktrail",
    code: "06",
    category: "Full-Stack & ERP",
    title: "TrackTrail — Job & Talent Portal",
    stack: ["PHP", "MySQL", "Auth & Listings"],
    metric: "Clean Workflow",
    localImage: "",
    bgGradient:
      "radial-gradient(circle at 25% 20%, rgba(217, 189, 122, 0.22), transparent 58%), linear-gradient(135deg, #151720 0%, #090B10 100%)",
    previewLabel: "tracktrail.portal",
    previewStat: "Structured Flow",
    barWidth: "87%",
    highlightTag: "Jobs & Accounts",
    summary:
      "Dynamic recruitment platform supporting candidate registration, structured job listings, and database-backed management.",
    challenge:
      "Keep job discovery and applicant workflows straightforward without bloated interface friction.",
    outcome:
      "Organized listing views, account registration flows, and reliable backend data persistence.",
  },
];

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState("All Work");
  const [openCaseId, setOpenCaseId] = useState(null);
  const [failedLocal, setFailedLocal] = useState({});

  const visibleProjects =
    selectedFilter === "All Work"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedFilter);

  return (
    <section
      id="portfolio"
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
          top: "12%",
          right: "10%",
          width: "520px",
          height: "520px",
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(217, 189, 122, 0.08) 0%, transparent 72%)",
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
        {/* SECTION HEADER */}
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
                04 / PORTFOLIO SHOWCASE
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
              Digital worlds with{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #F5E1AE 0%, #D9BD7A 55%, #B89347 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                a point of view.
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
              Selected builds across WordPress, Wix, custom web flagships,
              full-stack systems, and mobile commerce—crafted for clarity, speed,
              and real-world usability.
            </p>
          </div>
        </div>

        {/* FILTER TABS */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "36px",
            paddingBottom: "20px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
          }}
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setSelectedFilter(filter);
                  setOpenCaseId(null);
                }}
                style={{
                  boxSizing: "border-box",
                  padding: "10px 18px",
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
                {filter}
              </button>
            );
          })}
        </div>

        {/* PORTFOLIO GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 350px), 1fr))",
            gap: "22px",
          }}
        >
          {visibleProjects.map((project) => {
            const isOpen = openCaseId === project.id;

            return (
              <article
                key={project.id}
                style={{
                  boxSizing: "border-box",
                  minWidth: 0,
                  borderRadius: "20px",
                  backgroundColor: "#0C0E14",
                  border: isOpen
                    ? "1px solid rgba(217, 189, 122, 0.55)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
                className="group transition-all duration-300 hover:-translate-y-1 hover:border-[#D9BD7A]/40"
              >
                <div>
                  {/* Visual Preview Header */}
                  <div
                    style={{
                      position: "relative",
                      height: "205px",
                      overflow: "hidden",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    <CardVisual
                      project={project}
                      failedLocal={Boolean(failedLocal[project.id])}
                      onLocalError={() =>
                        setFailedLocal((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                    />
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: "24px" }}>
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: 700,
                        lineHeight: 1.35,
                        color: "#FFFFFF",
                        marginBottom: "10px",
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "13.5px",
                        lineHeight: 1.65,
                        color: "#A1A1AA",
                      }}
                    >
                      {project.summary}
                    </p>

                    {isOpen && (
                      <div
                        style={{
                          marginTop: "18px",
                          paddingTop: "16px",
                          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                          fontSize: "12.5px",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              color: "#E8D090",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              fontSize: "10.5px",
                              marginBottom: "4px",
                            }}
                          >
                            Challenge
                          </div>
                          <p style={{ color: "#D4D4D8", lineHeight: 1.55 }}>
                            {project.challenge}
                          </p>
                        </div>

                        <div>
                          <div
                            style={{
                              color: "#10B981",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              fontSize: "10.5px",
                              marginBottom: "4px",
                            }}
                          >
                            Outcome
                          </div>
                          <p style={{ color: "#D4D4D8", lineHeight: 1.55 }}>
                            {project.outcome}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div
                  style={{
                    padding: "14px 24px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "12px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCaseId((prev) =>
                        prev === project.id ? null : project.id
                      )
                    }
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      color: isOpen ? "#E8D090" : "#D4D4D8",
                      fontWeight: 600,
                      fontSize: "12px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Layers size={14} color="#D9BD7A" />
                    <span>{isOpen ? "Hide case notes" : "View case notes"}</span>
                  </button>

                  <a
                    href="#free-sample"
                    style={{
                      color: "#E8D090",
                      fontWeight: 700,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span>Sample like this</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* BOTTOM STRIP */}
        <div
          style={{
            marginTop: "48px",
            padding: "24px 28px",
            borderRadius: "16px",
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
            {[
              { icon: Sparkles, text: "WordPress, Wix & custom UI craft" },
              { icon: Database, text: "Full-stack & relational/NoSQL data flows" },
              { icon: Smartphone, text: "Responsive web & mobile experiences" },
              { icon: CheckCircle2, text: "Free homepage sample before starting" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.text}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    fontSize: "12.5px",
                    color: "#D4D4D8",
                  }}
                >
                  <Icon size={15} color="#D9BD7A" />
                  <span>{item.text}</span>
                </span>
              );
            })}
          </div>

          <a
            href="#contact"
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
            <span>Start a project</span>
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
}