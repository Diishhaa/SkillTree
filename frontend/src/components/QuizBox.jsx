import { useMemo, useState } from "react";

import PixelButton from "./PixelButton.jsx";

export default function QuizBox({ questions, onSubmit }) {
  const [answers, setAnswers] = useState({});
  const [submittedAnswers, setSubmittedAnswers] = useState(null);

  const allAnswered = questions.every((_, index) => answers[index] !== undefined);

  const handleSubmit = async () => {
    const answerArray = questions.map((_, index) => answers[index]);
    setSubmittedAnswers(answerArray);
    try {
      await onSubmit(answerArray);
    } catch (error) {
      setSubmittedAnswers(null);
    }
  };

  const questionBlocks = useMemo(
    () =>
      questions.map((question, questionIndex) => (
        <div className="quiz-question" key={question.id}>
          <div className="quiz-question-title">{question.question_text}</div>
          <div className="quiz-options">
            {question.options.map((option, optionIndex) => {
              const selected = answers[questionIndex] === optionIndex;
              let className = "option-button";

              if (submittedAnswers) {
                const selectedAnswer = submittedAnswers[questionIndex];
                if (optionIndex === selectedAnswer && selectedAnswer === question.correct_index) {
                  className += " correct";
                } else if (optionIndex === selectedAnswer && selectedAnswer !== question.correct_index) {
                  className += " wrong";
                } else if (optionIndex === question.correct_index) {
                  className += " correct-outline";
                }
              } else if (selected) {
                className += " selected";
              }

              return (
                <button
                  type="button"
                  key={`${question.id}-${optionIndex}`}
                  className={className}
                  onClick={() => {
                    if (submittedAnswers) return;
                    setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }));
                  }}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      )),
    [answers, questions, submittedAnswers],
  );

  return (
    <div className="stack-lg">
      {questionBlocks}
      <PixelButton disabled={!allAnswered || !!submittedAnswers} onClick={handleSubmit}>
        SUBMIT
      </PixelButton>
      {/* CODEX_PLACEHOLDER: Add timer per question here (countdown bar) */}
      {/* CODEX_PLACEHOLDER: Add sound effect hooks here (correct answer ding, wrong answer buzz) */}
    </div>
  );
}
