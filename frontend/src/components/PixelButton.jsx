export default function PixelButton({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
  style,
}) {
  const backgroundMap = {
    primary: "var(--pixel-primary)",
    success: "var(--pixel-success)",
    locked: "var(--pixel-locked)",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        background: backgroundMap[variant] || backgroundMap.primary,
        fontFamily: "var(--pixel-font)",
        fontSize: "10px",
        padding: "12px 20px",
        border: "2px solid #000",
        boxShadow: "3px 3px 0px #000",
        color: "#000",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "transform 0.12s ease, box-shadow 0.12s ease",
        ...style,
      }}
      onMouseEnter={(event) => {
        if (disabled) return;
        event.currentTarget.style.transform = "translate(-1px, -1px)";
        event.currentTarget.style.boxShadow = "4px 4px 0px #000";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "translate(0, 0)";
        event.currentTarget.style.boxShadow = "3px 3px 0px #000";
      }}
    >
      {children}
    </button>
  );
}
