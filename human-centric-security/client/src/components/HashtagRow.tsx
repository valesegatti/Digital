/*
 * HashtagRow — Minimalist Modern
 * Subtle background, elegant hover effects
 */
import { motion } from "framer-motion";

export default function HashtagRow() {
  const tags = [
    "#BeAware",
    "#EngineeringAwareness",
    "#VibeCoding",
    "#CyberSecurity",
    "#HumanCentricSecurity",
    "#ProcessNotProduct",
  ];

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "4rem 4rem",
        display: "flex",
        gap: "2rem",
        flexWrap: "wrap",
        background: "var(--bg-secondary)",
        position: "relative",
        zIndex: 1,
      }}
      className="hashtag-row"
    >
      {tags.map((tag, i) => (
        <motion.span
          key={tag}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "var(--text-secondary)",
            cursor: "default",
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "var(--accent-indigo)")}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")}
        >
          {tag}
        </motion.span>
      ))}

      <style>{`
        @media (max-width: 900px) {
          .hashtag-row { padding: 3rem 1.5rem !important; }
        }
      `}</style>
    </div>
  );
}
