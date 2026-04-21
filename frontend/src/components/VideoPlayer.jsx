export default function VideoPlayer({ url }) {
  return (
    <div className="topic-video">
      <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden" }}>
        <iframe
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "3px solid var(--pixel-border)",
          }}
          src={url}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="SkillTree lesson"
        />
      </div>
    </div>
  );
}
