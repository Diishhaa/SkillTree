import { useEffect, useMemo, useState } from "react";

import AvatarBox from "../components/AvatarBox.jsx";
import CourseCard from "../components/CourseCard.jsx";
import DialogBox from "../components/DialogBox.jsx";
import Navbar from "../components/Navbar.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { getCourses, getProgress } from "../utils/api.js";
import { getUserId } from "../utils/auth.js";

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState({ xp: 0, level: 1, topics: [] });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const userId = getUserId();
        const [courseData, progressData] = await Promise.all([
          getCourses(),
          getProgress(userId),
        ]);

        setCourses(courseData);
        setProgress(progressData);
        localStorage.setItem("user_xp", String(progressData.xp ?? 0));
        localStorage.setItem("user_level", String(progressData.level ?? 1));
      } catch (requestError) {
        setError(requestError.message || "Unable to load dashboard.");
      }
    };

    loadDashboard();
  }, []);

  const emailPrefix = useMemo(() => {
    const tokenEmail = localStorage.getItem("token_email");
    if (tokenEmail) return tokenEmail.split("@")[0];
    const storedUserId = localStorage.getItem("user_id");
    return storedUserId ? `player${storedUserId}` : "player";
  }, []);

  const characterIndex = Number(localStorage.getItem("character_index") || 0);
  const completedCount = progress.topics.filter((topic) => topic.completed).length;

  return (
    <div className="page-shell" style={{ padding: 0 }}>
      <Navbar />
      <div className="app-content">
        {error ? <DialogBox message={error} type="error" /> : null}

        <section className="pixel-panel hero-panel">
          <AvatarBox
            name={emailPrefix}
            level={progress.level}
            xp={progress.xp}
            characterIndex={characterIndex}
          />
          <div className="stack-lg">
            <div className="stack-md">
              <div className="pixel-badge">PLAYER PROFILE</div>
              <h1 className="pixel-title" style={{ textAlign: "left" }}>
                {emailPrefix.toUpperCase()}
              </h1>
            </div>
            <ProgressBar value={Math.min((progress.xp % 200) / 200, 1)} label="XP TO NEXT LEVEL" />
          </div>
        </section>

        <section className="stats-row">
          <div className="stat-box">
            <span className="stat-label">LEVEL</span>
            <span className="stat-value">{progress.level}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">XP</span>
            <span className="stat-value">{progress.xp}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">TOPICS MASTERED</span>
            <span className="stat-value">{completedCount}</span>
          </div>
        </section>

        <section className="stack-lg">
          <div className="stack-md">
            <h2 className="section-title">⚔ YOUR QUESTS</h2>
            <p className="pixel-copy">Every course is a path through your skill tree.</p>
          </div>
          <div className="courses-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          {/* TODO: Add daily quest widget here (CODEX_PLACEHOLDER: quest system not built yet) */}
          {/* TODO: Add leaderboard widget here */}
        </section>
      </div>
    </div>
  );
}
