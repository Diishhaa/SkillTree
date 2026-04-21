// Utility for CSS sprite sheet positioning
// CODEX_PLACEHOLDER: Update SPRITE_CONFIG when real assets are added

export const SPRITE_CONFIG = {
  // LPC character sheet is 832x1344, each frame is 64x64
  sheetWidth: 832,
  sheetHeight: 1344,
  frameWidth: 64,
  frameHeight: 64,
  // Directions: down=0, left=1, right=2, up=3
  // Animations: walk (row 8-11), idle (row 0)
};

export const getSpriteStyle = (characterIndex = 0, frameX = 0, row = 0) => ({
  width: SPRITE_CONFIG.frameWidth,
  height: SPRITE_CONFIG.frameHeight,
  imageRendering: "pixelated",
  backgroundImage: `url(/sprites/characters/character_${characterIndex}.png)`,
  backgroundPosition: `-${frameX * SPRITE_CONFIG.frameWidth}px -${row * SPRITE_CONFIG.frameHeight}px`,
  backgroundRepeat: "no-repeat",
  // CODEX_PLACEHOLDER: Add CSS animation for walk cycle using keyframes
});

// Fallback: colored pixel avatar when no sprite loaded
export const getAvatarColor = (index) => {
  const colors = ["#e94560", "#4ecca3", "#f5a623", "#a78bfa", "#fb923c"];
  return colors[index % colors.length];
};
