/*
 * Footer — Minimalist Modern
 * Clean background, elegant typography
 */
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        borderTop: "1px solid rgba(226, 232, 240, 0.6)",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "3rem 4rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
        background: "var(--bg-secondary)",
      }}
      className="footer-wrap"
    >
      <span
        style={{
          fontSize: "13px",
          fontWeight: 500,
          color: "var(--text-muted)",
          letterSpacing: "0.3px",
        }}
      >
        © 2025 — Human-Centric Security Engineering
      </span>
      <span
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--accent-indigo)",
          letterSpacing: "0.3px",
        }}
      >
        #EngineeringAwareness · #BeAware
      </span>

      <style>{`
        @media (max-width: 900px) {
          .footer-wrap {
            flex-direction: column !important;
            gap: 1rem !important;
            text-align: center !important;
            padding: 2rem 1.5rem !important;
          }
        }
      `}</style>
    </motion.footer>
  );
}
