/*
 * Hero — Minimalist Modern
 * Clean white background, large typography, indigo and emerald accents
 * Elegant staggered animations, generous whitespace
 */
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 4rem 6rem",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Tag */}
        <motion.div
          variants={itemVariants}
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: "var(--accent-emerald)",
            textTransform: "uppercase",
            marginBottom: "2rem",
            letterSpacing: "1px",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "24px",
              height: "2px",
              background: "var(--accent-emerald)",
            }}
          />
          Electronic Engineering · Cybersecurity
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1px",
            color: "var(--text-primary)",
            marginBottom: "1.5rem",
            maxWidth: "900px",
          }}
        >
          Protecting Data through{" "}
          <span style={{ color: "var(--accent-indigo)" }}>
            Human-Centric
          </span>
          <br />
          Engineering
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: "1.15rem",
            fontWeight: 400,
            color: "var(--text-secondary)",
            maxWidth: "700px",
            marginBottom: "0.5rem",
            lineHeight: 1.8,
          }}
        >
          Bridging the gap between complex electronic systems and human awareness.
          <br />
          Because{" "}
          <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
            the strongest firewall is a trained mind.
          </span>
        </motion.p>

        <motion.p
          variants={itemVariants}
          style={{
            fontSize: "14px",
            color: "var(--accent-emerald)",
            fontWeight: 600,
            letterSpacing: "0.5px",
            marginBottom: "2.5rem",
          }}
        >
          #BeAware
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          style={{ display: "flex", gap: "1.25rem", alignItems: "center", flexWrap: "wrap" }}
        >
          <motion.a
            href="#cta"
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            style={{
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: "white",
              background: "var(--accent-indigo)",
              border: "none",
              padding: "1rem 2rem",
              textDecoration: "none",
              display: "inline-block",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Connect with Me
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
            style={{
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              color: "var(--accent-indigo)",
              background: "transparent",
              border: "2px solid var(--accent-indigo)",
              padding: "0.9rem 2rem",
              textDecoration: "none",
              display: "inline-block",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "var(--accent-indigo)";
              (e.currentTarget as HTMLElement).style.color = "white";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "var(--accent-indigo)";
            }}
          >
            View Services
          </motion.a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={itemVariants}
          style={{
            marginTop: "5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            fontSize: "12px",
            color: "var(--text-muted)",
            fontWeight: 500,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ display: "inline-block" }}
          >
            ↓
          </motion.span>
          Scroll to explore
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          #hero { padding: 7rem 1.5rem 4rem !important; }
        }
      `}</style>
    </section>
  );
}
