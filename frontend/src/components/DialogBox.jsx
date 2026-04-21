import { useState } from "react";

export default function DialogBox({ message, type = "info" }) {
  const [open, setOpen] = useState(true);

  if (!message || !open) {
    return null;
  }

  const typeConfig = {
    error: { border: "#e94560", icon: "❌" },
    success: { border: "#4ecca3", icon: "✅" },
    info: { border: "#f5a623", icon: "ℹ" },
  };

  const config = typeConfig[type] || typeConfig.info;

  return (
    <div
      style={{
        border: `3px solid ${config.border}`,
        background: "var(--pixel-surface)",
        padding: "14px 16px",
        fontSize: "8px",
        lineHeight: 1.8,
        position: "relative",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        style={{
          position: "absolute",
          top: 6,
          right: 6,
          background: "transparent",
          border: "none",
          color: "var(--pixel-text)",
          fontSize: "10px",
          cursor: "pointer",
          padding: 4,
        }}
      >
        X
      </button>
      {/* CODEX_PLACEHOLDER: Add typewriter text animation (character by character reveal) */}
      <div style={{ display: "flex", gap: 10, paddingRight: 20 }}>
        <span>{config.icon}</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
