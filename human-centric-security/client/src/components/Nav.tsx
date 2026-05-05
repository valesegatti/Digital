/*
 * Nav — Minimalist Modern
 * Clean white background with subtle shadow, indigo accent on hover
 * Elegant typography, generous spacing
 */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { href: "#about", label: "Method" },
  { href: "#uvp", label: "Approach" },
  { href: "#services", label: "Services" },
  { href: "#cta", label: "Connect" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.5rem 4rem",
        background: scrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(226, 232, 240, 0.5)",
        boxShadow: scrolled ? "0 4px 12px rgba(0, 0, 0, 0.08)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <a
        href="#hero"
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--accent-indigo)",
          textDecoration: "none",
          letterSpacing: "-0.5px",
        }}
      >
        SEC_ENG
      </a>

      {/* Desktop links */}
      <ul
        style={{
          display: "flex",
          gap: "3rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
        className="nav-desktop"
      >
        {navLinks.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "var(--text-secondary)",
                textDecoration: "none",
                letterSpacing: "0.3px",
                position: "relative",
                display: "inline-block",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = "var(--accent-indigo)";
                const underline = (e.currentTarget as HTMLElement).querySelector(".underline") as HTMLElement;
                if (underline) underline.style.width = "100%";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                const underline = (e.currentTarget as HTMLElement).querySelector(".underline") as HTMLElement;
                if (underline) underline.style.width = "0%";
              }}
            >
              {label}
              <span
                className="underline"
                style={{
                  position: "absolute",
                  bottom: "-4px",
                  left: 0,
                  width: "0%",
                  height: "2px",
                  background: "var(--accent-indigo)",
                  transition: "width 0.3s ease",
                }}
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="nav-mobile-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "var(--text-primary)",
          cursor: "pointer",
          fontSize: "20px",
          padding: "0.5rem",
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(226, 232, 240, 0.5)",
            padding: "1rem 1.5rem",
          }}
          className="nav-mobile-menu"
        >
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                fontSize: "14px",
                color: "var(--text-secondary)",
                textDecoration: "none",
                padding: "0.75rem 0",
                borderBottom: "1px solid rgba(226, 232, 240, 0.3)",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--accent-indigo)")}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")}
            >
              {label}
            </a>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
