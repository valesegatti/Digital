/*
 * CTA — Minimalist Modern
 * Clean gradient background, elegant manifesto card
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const manifestoLines = [
  "Security is a process, not a product.",
  "People are the perimeter.",
  "Awareness is the first patch.",
  "Order defeats entropy.",
  "The best firewall is a trained mind.",
];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="cta"
      style={{
        background: "linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(16, 185, 129, 0.08) 100%)",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "8rem 4rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
        className="cta-inner"
      >
        {/* Left: text + button */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--accent-emerald)",
              textTransform: "uppercase",
              marginBottom: "1rem",
              letterSpacing: "1px",
            }}
          >
            // 03 — let's build together
          </motion.div>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--text-primary)",
              marginBottom: "1.5rem",
            }}
          >
            Build a
            <br />
            Resilient Culture.
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.85,
              marginBottom: "2.5rem",
            }}
          >
            Security is a process, not just a product. Whether you need a process audit, team coaching,
            or technical documentation — let's engineer awareness together.
          </p>

          <motion.a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: "white",
              background: "var(--accent-indigo)",
              padding: "1.1rem 2.5rem",
              textDecoration: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 18, height: 18, fill: "white" }}>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
            Connect on LinkedIn
          </motion.a>
        </motion.div>

        {/* Right: manifesto */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            padding: "2.5rem",
            background: "white",
            borderRadius: "16px",
            border: "1px solid rgba(226, 232, 240, 0.6)",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--accent-indigo)",
              textTransform: "uppercase",
              marginBottom: "1.75rem",
              letterSpacing: "1px",
            }}
          >
            // security.manifesto
          </div>

          {manifestoLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              style={{
                display: "flex",
                gap: "1rem",
                fontSize: "14px",
                color: "var(--text-secondary)",
                lineHeight: 1.9,
                marginBottom: "1rem",
              }}
            >
              <span style={{ color: "var(--accent-emerald)", fontWeight: 700, userSelect: "none" }}>→</span>
              <span style={{ fontWeight: 500 }}>{line}</span>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            style={{
              display: "flex",
              gap: "1rem",
              fontSize: "14px",
              lineHeight: 1.9,
            }}
          >
            <span style={{ color: "var(--accent-emerald)", fontWeight: 700, userSelect: "none" }}>→</span>
            <span style={{ color: "var(--accent-emerald)", fontWeight: 700 }}>#BeAware</span>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cta-inner {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
            padding: 4rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
