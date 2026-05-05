/*
 * Services — Minimalist Modern
 * Clean card grid with subtle shadows, hover animations
 * Accent colors for visual hierarchy
 */
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Cyber-Process Auditing",
    desc: "Turning chaotic workflows into orderly, secure systems. I map human processes with the same precision as circuit diagrams — every node, every signal, every failure point.",
    tag: "#ProcessSecurity",
    color: "var(--accent-indigo)",
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32, stroke: "currentColor", fill: "none", strokeWidth: 1.5 }}>
        <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Security Coaching",
    desc: "Translating technical threats into actionable human habits. From phishing awareness to password hygiene — engineering literacy for every member of the team.",
    tag: "#HumanFirewall",
    color: "var(--accent-emerald)",
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32, stroke: "currentColor", fill: "none", strokeWidth: 1.5 }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Technical Communication",
    desc: "Making the invisible — code, signals, protocols — visible and understandable. Technical writing, documentation, and security briefings that humans actually read.",
    tag: "#ClearSignal",
    color: "var(--accent-amber)",
    icon: (
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32, stroke: "currentColor", fill: "none", strokeWidth: 1.5 }}>
        <polyline points="16 18 22 12 16 6"/>
        <polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" style={{ position: "relative", zIndex: 1 }}>
      <div
        ref={ref}
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "8rem 4rem",
        }}
        className="services-wrap"
      >
        {/* Header */}
        <div style={{ marginBottom: "4rem" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--accent-emerald)",
              textTransform: "uppercase",
              marginBottom: "1rem",
              letterSpacing: "1px",
            }}
          >
            // 02 — expertise &amp; services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--text-primary)",
            }}
          >
            What I Deliver
          </motion.h2>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2rem",
          }}
          className="services-grid"
        >
          {services.map((s, i) => (
            <ServiceCard key={s.num} service={s} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .services-wrap { padding: 4rem 1.5rem !important; }
          .services-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  inView,
}: {
  service: (typeof services)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
      whileHover={{ y: -8 }}
      style={{
        padding: "2.5rem",
        background: "white",
        borderRadius: "16px",
        border: "1px solid rgba(226, 232, 240, 0.6)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Accent top border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: service.color,
        }}
      />

      <div style={{ color: service.color, marginBottom: "1.5rem", fontSize: "24px", fontWeight: 700 }}>
        {service.num}
      </div>

      <div style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, color: service.color }}>
        {service.icon}
      </div>

      <h3
        style={{
          fontSize: "1.1rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: "1rem",
        }}
      >
        {service.title}
      </h3>
      <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 400, lineHeight: 1.8, marginBottom: "1.5rem" }}>
        {service.desc}
      </p>
      <span
        style={{
          display: "inline-block",
          fontSize: "12px",
          fontWeight: 600,
          color: service.color,
          letterSpacing: "0.5px",
        }}
      >
        {service.tag}
      </span>
    </motion.div>
  );
}
