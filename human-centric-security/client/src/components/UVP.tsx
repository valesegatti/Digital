/*
 * UVP — Minimalist Modern
 * Clean gradient background, elegant quote with accent color
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function UVP() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="uvp"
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
          gridTemplateColumns: "1fr 1.5fr",
          gap: "5rem",
          alignItems: "center",
        }}
        className="uvp-inner"
      >
        {/* Left: badge */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "white",
              background: "var(--accent-indigo)",
              padding: "0.6rem 1.2rem",
              display: "inline-block",
              marginBottom: "1.5rem",
              borderRadius: "8px",
            }}
          >
            UVP
          </span>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "1rem",
              lineHeight: 1.8,
              fontWeight: 500,
            }}
          >
            What makes the
            <br />
            approach different.
          </p>
        </motion.div>

        {/* Right: quote + text */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <blockquote
            style={{
              fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
              fontWeight: 700,
              color: "var(--text-primary)",
              lineHeight: 1.6,
              borderLeft: "4px solid var(--accent-indigo)",
              paddingLeft: "2rem",
              marginBottom: "2rem",
              marginLeft: 0,
            }}
          >
            "I don't just secure systems —{" "}
            <span style={{ color: "var(--accent-emerald)" }}>
              I secure the people who use them.
            </span>
            "
          </blockquote>

          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.85, marginBottom: "1.5rem" }}>
            My approach combines hardware-level understanding with high-level process auditing and security
            coaching. Where most solutions patch vulnerabilities in code, I patch vulnerabilities in
            culture. Because a misconfigured human is the most exploited attack vector of all.
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.85 }}>
            Technical threats are translated into actionable human habits. Complex signals become legible
            strategies. The invisible is made visible, documented, and defended.
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .uvp-inner {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 4rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
