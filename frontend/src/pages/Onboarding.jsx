import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import DialogBox from "../components/DialogBox.jsx";
import PixelButton from "../components/PixelButton.jsx";
import { submitOnboarding } from "../utils/api.js";

const steps = [
  {
    title: "SELECT YOUR CLASS",
    key: "skill_level",
    options: [
      { label: "BEGINNER", value: "beginner" },
      { label: "INTERMEDIATE", value: "intermediate" },
      { label: "ADVANCED", value: "advanced" },
    ],
  },
  {
    title: "CHOOSE YOUR QUEST",
    key: "goal",
    options: [
      { label: "GET A JOB", value: "job" },
      { label: "BUILD PROJECTS", value: "projects" },
      { label: "JUST LEARNING", value: "learning" },
    ],
  },
  {
    title: "DAILY TRAINING TIME",
    key: "daily_minutes",
    options: [
      { label: "15 MIN", value: 15 },
      { label: "30 MIN", value: 30 },
      { label: "60 MIN+", value: 60 },
    ],
  },
  {
    title: "HOW DO YOU LEARN?",
    key: "learning_style",
    options: [
      { label: "VIDEOS", value: "visual" },
      { label: "READING", value: "reading" },
      { label: "PRACTICE", value: "practice" },
    ],
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const step = steps[stepIndex];
  const selectedValue = answers[step.key];

  const payloadReady = useMemo(
    () => steps.every((item) => answers[item.key] !== undefined),
    [answers],
  );

  const chooseOption = async (value) => {
    const nextAnswers = { ...answers, [step.key]: value };
    setAnswers(nextAnswers);

    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
      return;
    }

    if (!payloadReady && Object.keys(nextAnswers).length !== steps.length) {
      return;
    }

    setLoading(true);
    setError("");
    try {
      await submitOnboarding(nextAnswers);
      localStorage.setItem("onboarding_done", "true");
      navigate("/character-creation");
    } catch (requestError) {
      setError(requestError.message || "Unable to save onboarding.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell centered">
      <div className="auth-panel pixel-panel stack-lg">
        <div className="stack-md">
          <p className="pixel-subtitle">{`STEP ${stepIndex + 1} OF 4`}</p>
          <h1 className="pixel-title">{step.title}</h1>
        </div>

        {error ? <DialogBox message={error} type="error" /> : null}

        <div className="choice-grid">
          {step.options.map((option) => (
            <PixelButton
              key={option.label}
              disabled={loading}
              onClick={() => chooseOption(option.value)}
              variant={selectedValue === option.value ? "primary" : "locked"}
              style={selectedValue === option.value ? { border: "2px solid #000" } : undefined}
            >
              {option.label}
            </PixelButton>
          ))}
        </div>

        {loading ? <p className="pixel-copy">SAVING YOUR PATH...</p> : null}
      </div>
    </div>
  );
}
