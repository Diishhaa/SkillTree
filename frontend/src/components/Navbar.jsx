import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import PixelButton from "./PixelButton.jsx";
import { clearToken } from "../utils/auth.js";

export default function Navbar() {
  const navigate = useNavigate();

  const xp = Number(localStorage.getItem("user_xp") || 0);
  const level = Number(localStorage.getItem("user_level") || 1);

  const logout = () => {
    clearToken();
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_xp");
    localStorage.removeItem("user_level");
    navigate("/login");
  };

  const centerLabel = useMemo(() => `⭐ ${xp} XP  |  LVL ${level}`, [level, xp]);

  return (
    <div className="navbar-shell">
      <nav
        style={{
          width: "100%",
          background: "var(--pixel-surface)",
          borderBottom: "2px solid var(--pixel-border)",
          padding: "8px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ color: "var(--pixel-primary)", fontSize: "12px", lineHeight: 1.7 }}>
          🌳 SKILLTREE
        </div>
        <div style={{ color: "var(--pixel-gold)", fontSize: "10px", lineHeight: 1.7, textAlign: "center" }}>
          {centerLabel}
        </div>
        <div>
          <PixelButton onClick={logout}>LOGOUT</PixelButton>
        </div>
      </nav>
      {/* CODEX_PLACEHOLDER: Replace ⭐ with animated coin sprite from Kenney assets */}
      {/* TODO: Add notification bell for newly unlocked topics */}
      {/* TODO: Add daily quest streak indicator */}
    </div>
  );
}
