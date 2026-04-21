import { getAvatarColor } from "../utils/spriteUtils.js";

export default function AvatarBox({ name, level, xp, characterIndex }) {
  const color = getAvatarColor(characterIndex);
  const displayName = name?.length > 8 ? `${name.slice(0, 8)}..` : name;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      {/* CODEX_PLACEHOLDER: Replace div with sprite using getSpriteStyle(characterIndex) */}
      {/* when sprite sheets are placed in /public/sprites/characters/ */}
      <div
        style={{
          width: 96,
          height: 96,
          background: color,
          border: "3px solid #000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          imageRendering: "pixelated",
        }}
      >
        <span style={{ fontSize: 8, fontFamily: "var(--pixel-font)", color: "#000" }}>
          HERO
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: "9px", lineHeight: 1.8 }}>{displayName || "PLAYER"}</span>
        <span className="pixel-badge">LVL {level ?? 1}</span>
        <span style={{ color: "var(--pixel-gold)", fontSize: "8px", lineHeight: 1.8 }}>
          {xp ?? 0} XP
        </span>
      </div>
    </div>
  );
}
