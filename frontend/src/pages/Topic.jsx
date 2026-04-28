import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import DialogBox from "../components/DialogBox.jsx";
import Navbar from "../components/Navbar.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import QuizBox from "../components/QuizBox.jsx";
import VideoPlayer from "../components/VideoPlayer.jsx";
import { getProgress, getTopic, submitQuiz } from "../utils/api.js";
import { getUserId } from "../utils/auth.js";

export default function Topic() {
  const { topicId } = useParams();
  const [topic, setTopic] = useState(null);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState("");

  const courseId = localStorage.getItem("last_course_id") || "1";

  useEffect(() => {
    const loadTopic = async () => {
      try {
        const [topicData, progressData] = await Promise.all([
          getTopic(topicId),
          getProgress(getUserId()),
        ]);
        setTopic(topicData);
        setProgress(progressData);
        localStorage.setItem("user_xp", String(progressData.xp ?? 0));
        localStorage.setItem("user_level", String(progressData.level ?? 1));
      } catch (requestError) {
        setError(requestError.message || "Unable to load topic.");
      }
    };

    loadTopic();
  }, [topicId]);

  const handleSubmit = async (answers) => {
    try {
      const response = await submitQuiz(topicId, answers);
      setResult(response);
      const refreshedProgress = await getProgress(getUserId());
      setProgress(refreshedProgress);
      localStorage.setItem("user_xp", String(refreshedProgress.xp ?? 0));
      localStorage.setItem("user_level", String(refreshedProgress.level ?? 1));
      setTopic((current) => (current ? { ...current, mastery: response.mastery } : current));
      return response;
    } catch (requestError) {
      setError(requestError.message || "Unable to submit quiz.");
      throw requestError;
    }
  };

  if (!topic) {
    return (
      <div className="page-shell" style={{ padding: 0 }}>
        <Navbar />
        <div className="app-content">
          {error ? <DialogBox message={error} type="error" /> : <p className="pixel-copy">LOADING TOPIC...</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell" style={{ padding: 0 }}>
      <Navbar />
      <div className="app-content topic-shell">
        {error ? <DialogBox message={error} type="error" /> : null}
        <Link to={`/course/${courseId}`}>← BACK TO SKILL TREE</Link>

        <div className="stack-md">
          <h1 className="pixel-title" style={{ textAlign: "left" }}>
            {topic.title}
          </h1>
          <p className="pixel-copy">{topic.description}</p>
        </div>

        {(topic.videos?.length ? topic.videos : [{ embed_url: topic.youtube_url, title: topic.title }]).map(
          (video) => (
            <VideoPlayer key={video.id || video.embed_url} video={video} />
          ),
        )}

        <section className="pixel-panel stack-md">
          <span className="section-title">MASTERY LEVEL</span>
          <ProgressBar value={topic.mastery} />
        </section>

        <section className="pixel-panel stack-lg">
          <h2 className="section-title">⚔ PROVE YOUR KNOWLEDGE</h2>
          <QuizBox questions={topic.questions} onSubmit={handleSubmit} />
        </section>

        {result ? (
          <section className="pixel-panel result-list">
            <div>MASTERY: {Math.round(result.mastery * 100)}%</div>
            <div style={{ color: "var(--pixel-gold)" }}>+{result.xp_gained} XP GAINED</div>
            {result.leveled_up ? (
              <div style={{ color: "var(--pixel-success)" }}>
                🎉 LEVEL UP! LEVEL {localStorage.getItem("user_level") || 1}
              </div>
            ) : null}
            {result.newly_unlocked_topics?.length ? (
              <div>UNLOCKED: {result.newly_unlocked_topics.join(", ")}</div>
            ) : null}
            {/* CODEX_PLACEHOLDER: Add XP gain animation (floating +XP text) here */}
          </section>
        ) : null}
      </div>
    </div>
  );
}
