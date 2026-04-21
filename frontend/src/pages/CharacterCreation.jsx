import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PixelButton from "../components/PixelButton.jsx";
import { saveCharacter } from "../utils/api.js";

const characters = [
  { index: 0, name: "WARRIOR", color: "#e94560", flavor: "Learns through practice and repetition." },
  { index: 1, name: "MAGE", color: "#a78bfa", flavor: "Masters concepts through patterns and insight." },
  { index: 2, name: "RANGER", color: "#4ecca3", flavor: "Builds steady progress with flexible skill paths." },
  { index: 3, name: "ROGUE", color: "#f5a623", flavor: "Moves fast, experiments often, and adapts quickly." },
];

export default function CharacterCreation() {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedCharacter = useMemo(
    () => characters.find((character) => character.index === selectedIndex) || characters[0],
    [selectedIndex],
  );

  const handleSubmit = async () => {
    localStorage.setItem("character_index", String(selectedCharacter.index));
    await saveCharacter({
      character_index: selectedCharacter.index,
      character_name: selectedCharacter.name,
    });
    navigate("/dashboard");
  };

  return (
    <div className="page-shell">
      <div className="app-content">
        <div className="page-header">
          <h1 className="pixel-title" style={{ textAlign: "left" }}>
            CREATE YOUR CHARACTER
          </h1>
        </div>

        <div className="grid-two">
          <section className="pixel-panel stack-lg">
            <div className="stack-md">
              <h2 className="section-title">CHOOSE YOUR HERO</h2>
              <p className="pixel-copy">
                Pick the avatar that feels like your learning style.
              </p>
            </div>

            <div className="character-grid">
              {characters.map((character) => (
                <button
                  key={character.index}
                  type="button"
                  className={`character-card ${selectedIndex === character.index ? "active" : ""}`}
                  onClick={() => setSelectedIndex(character.index)}
                >
                  {/* CODEX_PLACEHOLDER: Replace these boxes with LPC sprite images from /public/sprites/characters/ */}
                  {/* When sprites exist: use getSpriteStyle(index) from spriteUtils.js */}
                  <div
                    className="pixel-avatar"
                    style={{ width: 64, height: 64, background: character.color, fontSize: "8px" }}
                  >
                    HERO
                  </div>
                  <span style={{ fontSize: "8px", lineHeight: 1.8 }}>{character.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="pixel-panel stack-lg">
            <h2 className="section-title">PREVIEW</h2>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div
                className="pixel-avatar"
                style={{
                  width: 96,
                  height: 96,
                  background: selectedCharacter.color,
                  fontSize: "10px",
                }}
              >
                HERO
              </div>
              {/* CODEX_PLACEHOLDER: Animate walk cycle here using CSS keyframes on sprite position */}
              <div className="stack-md" style={{ alignItems: "center" }}>
                <h3 style={{ fontSize: "12px", lineHeight: 1.6 }}>{selectedCharacter.name}</h3>
                <p className="pixel-copy" style={{ textAlign: "center" }}>
                  {selectedCharacter.flavor}
                </p>
              </div>
            </div>
          </section>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <PixelButton onClick={handleSubmit}>START ADVENTURE</PixelButton>
        </div>
      </div>
    </div>
  );
}
