/*
 * About — Minimalist Modern
 * Clean layout with subtle card design, indigo accents
 * Elegant animations on scroll
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const pillars = [
    {
      label: "Order",
      text: "Structured thinking from hardware schematics to security policies. Chaos is the adversary.",
    },
    {
      label: "Methodology",
      text: "Systematic auditing, documented processes, and reproducible security frameworks.",
    },
    {
      label: "Leadership",
      text: "Security culture starts at the top and spreads through every human node in the network.",
    },
  ];

  return (
    <section id="about" style={{ position: "relative", zIndex: 1, background: "var(--bg-secondary)" }}>
      <div
        ref={ref}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "8rem 4rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "start",
        }}
        className="about-wrap"
      >
        {/* Text column */}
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
            // 01 — the method
          </motion.div>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--text-primary)",
              marginBottom: "2rem",
            }}
          >
            Order. Methodology.
            <br />
            Leadership.
          </h2>

          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.8, marginBottom: "1.5rem" }}>
            My path is unconventional by design. As{" "}
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              Editor-in-Chief of my school publication
            </span>
            , I learned early that the hardest engineering problem isn't technical — it's communication.
            Breaking down complex systems into clarity that moves people to act.
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.8, marginBottom: "1.5rem" }}>
            As a <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>tutor</span>, I refined
            the most underestimated security tool in existence: human understanding.{" "}
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>Electronic Engineering</span>{" "}
            gave me the analytical framework — circuit-level precision, signal integrity, systems thinking
            — to approach every problem with rigor.
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", fontWeight: 400, lineHeight: 1.8 }}>
            Together, these disciplines form a single philosophy:{" "}
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              security is not installed, it is understood.
            </span>
          </p>

          {/* Pillars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "3rem" }}>
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                style={{
                  padding: "1.5rem",
                  background: "rgba(255, 255, 255, 0.5)",
                  borderRadius: "12px",
                  border: "1px solid rgba(226, 232, 240, 0.8)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--accent-indigo)",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                    letterSpacing: "0.5px",
                  }}
                >
                  {p.label}
                </div>
                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 400, lineHeight: 1.7 }}>
                  {p.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visual column - Cards */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -4 }}
            style={{
              padding: "2rem",
              background: "white",
              borderRadius: "16px",
              border: "1px solid rgba(226, 232, 240, 0.6)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600, marginBottom: "1rem" }}>
              // profile.json
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontFamily: "monospace", lineHeight: 1.8 }}>
              <div>{"{"}</div>
              <div>
                &nbsp;&nbsp;<span style={{ color: "var(--accent-indigo)" }}>"role"</span>:{" "}
                <span style={{ color: "var(--accent-emerald)" }}>"Cybersecurity Engineer"</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span style={{ color: "var(--accent-indigo)" }}>"background"</span>: [
              </div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "var(--accent-emerald)" }}>"Electronic Engineering"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "var(--accent-emerald)" }}>"Security Coaching"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "var(--accent-emerald)" }}>"Technical Communication"</span></div>
              <div>&nbsp;&nbsp;],</div>
              <div>
                &nbsp;&nbsp;<span style={{ color: "var(--accent-indigo)" }}>"approach"</span>:{" "}
                <span style={{ color: "var(--accent-emerald)" }}>"human-centric"</span>,
              </div>
              <div>
                &nbsp;&nbsp;<span style={{ color: "var(--accent-indigo)" }}>"status"</span>:{" "}
                <span style={{ color: "var(--accent-emerald)" }}>"open_to_connect"</span>
              </div>
              <div>{"}"}</div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -4 }}
            style={{
              padding: "2rem",
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%)",
              borderRadius: "16px",
              border: "1px solid rgba(226, 232, 240, 0.6)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
            }}
          >
            <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 600, marginBottom: "1rem" }}>
              // security_audit.sh
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", fontFamily: "monospace", lineHeight: 1.8 }}>
              <div>
                <span style={{ color: "var(--accent-indigo)" }}>$</span> run security_audit.sh
              </div>
              <div style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>——————————————————</div>
              <div style={{ marginTop: "0.5rem" }}>
                <span style={{ color: "var(--accent-emerald)" }}>✓</span> Hardware layer ...{" "}
                <span style={{ color: "var(--accent-emerald)", fontWeight: 600 }}>SECURED</span>
              </div>
              <div>
                <span style={{ color: "var(--accent-emerald)" }}>✓</span> Process layer ...{" "}
                <span style={{ color: "var(--accent-emerald)", fontWeight: 600 }}>AUDITED</span>
              </div>
              <div>
                <span style={{ color: "var(--accent-emerald)" }}>✓</span> Human layer ...{" "}
                <span style={{ color: "var(--accent-emerald)", fontWeight: 600 }}>TRAINED</span>
              </div>
              <div style={{ color: "var(--text-muted)", marginTop: "0.5rem" }}>——————————————————</div>
              <div style={{ marginTop: "0.5rem" }}>
                <span style={{ color: "var(--accent-indigo)" }}>RESILIENCE_SCORE</span>:{" "}
                <span style={{ color: "var(--accent-emerald)" }}>98.7%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-wrap {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            padding: 4rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
