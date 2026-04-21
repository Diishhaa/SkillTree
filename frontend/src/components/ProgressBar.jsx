export default function ProgressBar({ value, label }) {
  const normalized = Math.max(0, Math.min(1, value ?? 0));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ fontSize: "8px", lineHeight: 1.8 }}>
        {label || `${Math.round(normalized * 100)}% MASTERY`}
      </span>
      <div
        style={{
          width: "100%",
          height: 20,
          background: "var(--pixel-locked)",
          border: "2px solid #000",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${normalized * 100}%`,
            height: "100%",
            background: "var(--pixel-success)",
            transition: "width 0.4s ease",
          }}
        />
      </div>
      {/* CODEX_PLACEHOLDER: Add XP particle animation on bar fill */}
    </div>
  );
}
