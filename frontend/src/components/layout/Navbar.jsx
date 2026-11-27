import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Free Sample", href: "#free-sample" },
  { name: "Speed", href: "#before-after" },
  { name: "Process", href: "#process" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#services");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-28% 0px -62% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        width: "100%",
        backgroundColor: scrolled ? "rgba(8, 9, 13, 0.92)" : "#08090D",
        borderBottom: "1px solid rgba(217, 189, 122, 0.16)",
        backdropFilter: "blur(16px)",
      }}
      className="transition-all duration-300"
    >
      {/* Top Gold Accent Line */}
      <div
        style={{
          height: "1px",
          width: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(217,189,122,0.5), transparent)",
        }}
      />

      {/* Centered 1280px Container */}
      <nav
        aria-label="Primary Navigation"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          height: "84px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LOGO */}
        <a
          href="#home"
          onClick={closeMenu}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            textDecoration: "none",
          }}
          className="group shrink-0"
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              border: "1px solid rgba(217, 189, 122, 0.45)",
              background:
                "linear-gradient(135deg, rgba(217,189,122,0.18), rgba(217,189,122,0.03))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="transition-all duration-300 group-hover:scale-105"
          >
            <span
              style={{
                color: "#E6CE8E",
                fontSize: "17px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
              }}
            >
              AH
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#FFFFFF",
                fontSize: "15.5px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                lineHeight: 1.2,
              }}
            >
              AH <span style={{ color: "#D9BD7A" }}>TECHVISION</span>
            </span>
            <span
              style={{
                color: "#8E929F",
                fontSize: "8.5px",
                fontWeight: 600,
                letterSpacing: "0.26em",
                marginTop: "5px",
                textTransform: "uppercase",
              }}
            >
              Digital Innovation Studio
            </span>
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <div
          style={{
            alignItems: "center",
            gap: "8px",
            padding: "6px 10px",
            borderRadius: "9999px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backgroundColor: "rgba(255, 255, 255, 0.025)",
          }}
          className="hidden lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.href)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  fontSize: "12.5px",
                  fontWeight: isActive ? 600 : 500,
                  letterSpacing: "0.02em",
                  textDecoration: "none",
                  color: isActive ? "#E8D090" : "#A1A1AA",
                  backgroundColor: isActive
                    ? "rgba(217, 189, 122, 0.14)"
                    : "transparent",
                }}
                className="transition-all duration-200 hover:bg-white/5 hover:text-white"
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* DESKTOP CTA BUTTON */}
        <div className="hidden lg:flex">
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 22px",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 50%, #C5A358 100%)",
              color: "#090A0F",
              fontSize: "11.5px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              boxShadow: "0 6px 24px rgba(217, 189, 122, 0.25)",
            }}
            className="group transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={15}
              strokeWidth={2.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "rgba(255,255,255,0.03)",
            color: "#FFFFFF",
          }}
          className="flex items-center justify-center lg:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* MOBILE DRAWER */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "#090A0F",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "16px 24px 28px",
          }}
          className="lg:hidden"
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.href);
                    closeMenu();
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 4px",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    color: isActive ? "#E6CE8E" : "#D4D4D8",
                    fontSize: "14px",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={16} />
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={closeMenu}
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "14px",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg, #E6CE8E 0%, #D9BD7A 50%, #C5A358 100%)",
                color: "#090A0F",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              <Sparkles size={15} />
              Let&apos;s Talk
              <ArrowUpRight size={16} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}