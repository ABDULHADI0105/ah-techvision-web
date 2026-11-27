import { useState } from "react";
import {
  Phone,
  Mail,
  Globe,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";

const STUDIO_PHONE = "+92 300 4829174";
const STUDIO_EMAIL = "hello@ahtechvision.studio";

const QUICK_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Free Sample", href: "#free-sample" },
  { name: "Speed", href: "#before-after" },
  { name: "Process", href: "#process" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "FAQ", href: "#faq" },
];

const CORE_SERVICES = [
  { name: "Custom Websites", href: "#services" },
  { name: "85–90%+ Speed Tuning", href: "#before-after" },
  { name: "React & Laravel Builds", href: "#services" },
  { name: "WordPress & Wix Craft", href: "#portfolio" },
  { name: "E-Commerce & Stores", href: "#services" },
];

export default function Footer() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(STUDIO_PHONE);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  return (
    <footer
      style={{
        boxSizing: "border-box",
        position: "relative",
        overflowX: "clip",
        width: "100%",
        backgroundColor: "#06070A",
        color: "#FFFFFF",
        borderTop: "1px solid rgba(217, 189, 122, 0.18)",
      }}
    >
      {/* Top Gold Hairline Glow */}
      <div
        aria-hidden="true"
        style={{
          height: "1px",
          width: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(217, 189, 122, 0.55), transparent)",
        }}
      />

      {/* Main 1280px Container */}
      <div
        style={{
          boxSizing: "border-box",
          width: "100%",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "72px 24px 36px",
        }}
      >
        {/* Top Footer Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "40px",
            paddingBottom: "52px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
          }}
        >
          {/* Brand Column */}
          <div style={{ minWidth: 0, maxWidth: "340px" }}>
            <a
              href="#home"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "12px",
                  border: "1px solid rgba(217, 189, 122, 0.45)",
                  background:
                    "linear-gradient(135deg, rgba(217,189,122,0.2), rgba(217,189,122,0.03))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    color: "#E6CE8E",
                    fontSize: "16px",
                    fontWeight: 800,
                  }}
                >
                  AH
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#FFFFFF",
                  }}
                >
                  AH <span style={{ color: "#D9BD7A" }}>TECHVISION</span>
                </div>
                <div
                  style={{
                    fontSize: "8px",
                    fontWeight: 600,
                    letterSpacing: "0.26em",
                    color: "#8E929F",
                    textTransform: "uppercase",
                    marginTop: "4px",
                  }}
                >
                  Digital Innovation Studio
                </div>
              </div>
            </a>

            <p
              style={{
                fontSize: "13.5px",
                lineHeight: 1.7,
                color: "#A1A1AA",
                marginBottom: "18px",
              }}
            >
              Independent digital studio crafting fast, luxury websites,
              full-stack builds, and 85–90%+ speed transformations with global
              delivery.
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "6px 12px",
                borderRadius: "9999px",
                backgroundColor: "rgba(217, 189, 122, 0.08)",
                border: "1px solid rgba(217, 189, 122, 0.25)",
                fontSize: "11.5px",
                color: "#E8D090",
                fontWeight: 600,
              }}
            >
              <Sparkles size={13} />
              <span>Free homepage sample available</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#E8D090",
                marginBottom: "16px",
              }}
            >
              Navigation
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "11px",
              }}
            >
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    style={{
                      color: "#A1A1AA",
                      textDecoration: "none",
                      fontSize: "13.5px",
                      transition: "color 0.2s ease",
                    }}
                    className="hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#E8D090",
                marginBottom: "16px",
              }}
            >
              Capabilities
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "11px",
              }}
            >
              {CORE_SERVICES.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    style={{
                      color: "#A1A1AA",
                      textDecoration: "none",
                      fontSize: "13.5px",
                    }}
                    className="hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Line & Contact Column */}
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#E8D090",
                marginBottom: "16px",
              }}
            >
              Direct Line
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {/* Random Phone Number + Copy Button */}
              <div
                style={{
                  boxSizing: "border-box",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  backgroundColor: "#0C0E14",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <a
                  href={`tel:${STUDIO_PHONE.replace(/\s+/g, "")}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    fontSize: "13.5px",
                    fontWeight: 700,
                  }}
                >
                  <Phone size={15} color="#D9BD7A" />
                  <span>{STUDIO_PHONE}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  style={{
                    padding: "6px 8px",
                    borderRadius: "8px",
                    border: "1px solid rgba(217, 189, 122, 0.28)",
                    backgroundColor: "rgba(217, 189, 122, 0.08)",
                    color: "#E8D090",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "11px",
                    fontWeight: 600,
                  }}
                >
                  {copiedPhone ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedPhone ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a
                href={`mailto:${STUDIO_EMAIL}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#D4D4D8",
                  textDecoration: "none",
                  fontSize: "13px",
                }}
              >
                <Mail size={15} color="#D9BD7A" />
                <span>{STUDIO_EMAIL}</span>
              </a>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#A1A1AA",
                  fontSize: "13px",
                }}
              >
                <Globe size={15} color="#D9BD7A" />
                <span>Karachi · Global Remote Delivery</span>
              </div>
            </div>

            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 18px",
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
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div
          style={{
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            fontSize: "12px",
            color: "#71717A",
          }}
        >
          <span>
            © {new Date().getFullYear()} AH Techvision. All rights reserved.
          </span>
          <span>Engineered for speed, clarity &amp; conversion.</span>
        </div>
      </div>
    </footer>
  );
}