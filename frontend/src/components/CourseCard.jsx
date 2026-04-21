import { useNavigate } from "react-router-dom";

import PixelButton from "./PixelButton.jsx";

const colors = ["#e94560", "#4ecca3", "#f5a623", "#a78bfa", "#fb923c"];

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const previewColor = colors[course.id % colors.length];

  const startQuest = () => {
    localStorage.setItem("last_course_id", String(course.id));
    navigate(`/course/${course.id}`);
  };

  return (
    <div className="pixel-panel stack-md">
      <div
        style={{
          height: 90,
          background: `linear-gradient(135deg, ${previewColor}, #111827)`,
          border: "2px solid var(--pixel-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#000",
          fontSize: "10px",
        }}
      >
        {/* CODEX_PLACEHOLDER: Replace with actual course thumbnail image */}
        QUEST MAP
      </div>
      <div className="stack-md">
        <h3 style={{ fontSize: "12px", lineHeight: 1.8 }}>{course.title}</h3>
        <p className="pixel-copy">{course.description}</p>
      </div>
      <PixelButton onClick={startQuest}>START QUEST</PixelButton>
    </div>
  );
}
