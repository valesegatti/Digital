/*
 * Divider — Minimalist Modern
 * Subtle gradient line with minimal visual weight
 */
export default function Divider() {
  return (
    <div
      style={{
        width: "100%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(226, 232, 240, 0.4), transparent)",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
      className="divider-line"
    >
      <style>{`
        @media (max-width: 900px) {
          .divider-line { height: 0.5px !important; }
        }
      `}</style>
    </div>
  );
}
