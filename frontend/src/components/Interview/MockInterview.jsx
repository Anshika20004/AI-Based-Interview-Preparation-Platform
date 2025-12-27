// frontend/src/components/Interview/MockInterview.jsx
import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import interviewService from "../../services/interviewservice";
import { toast } from "react-toastify";

export default function MockInterview() {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const currentQuestion = useMemo(() => {
    if (!interview?.questions?.length) return null;
    return interview.questions[currentIndex];
  }, [interview, currentIndex]);

  // ====== Load current interview only ======
  const loadInterview = async () => {
    try {
      const res = await interviewService.getMyInterviews();
      const found = (res.interviews || []).find((iv) => iv._id === interviewId);
      if (!found) {
        toast.error("Interview not found");
        navigate("/interview");
        return;
      }
      setInterview(found);
    } catch (err) {
      toast.error(err.message || "Failed to load interview");
    }
  };

  useEffect(() => {
    if (interviewId) loadInterview();
  }, [interviewId]);

  // ====== Generate questions ======
  const handleGenerateQuestions = async () => {
    if (!interviewId) return;
    setLoadingQuestions(true);
    try {
      await interviewService.generateQuestions(interviewId);
      toast.success("Questions generated 🎯");
      await loadInterview();
      setCurrentIndex(0);
    } catch (err) {
      toast.error(err.message || "Failed to generate questions");
    } finally {
      setLoadingQuestions(false);
    }
  };

  // ====== Answer change ======
  const handleAnswerChange = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: value,
    }));
  };

  // ====== Submit current answer ======
  const handleSubmitAnswer = async () => {
    if (!interviewId || currentQuestion == null) return;

    const answer = answers[currentIndex] || "";
    if (!answer.trim()) {
      toast.warning("Please write an answer before submitting");
      return;
    }

    setLoading(true);
    try {
      await interviewService.submitAnswer(interviewId, {
        questionIndex: currentIndex,
        answer,
      });
      toast.success("Answer submitted ✅");
      await loadInterview();
    } catch (err) {
      toast.error(err.message || "Failed to submit answer");
    } finally {
      setLoading(false);
    }
  };

  // ====== COMPLETE INTERVIEW + FEEDBACK ======
  const handleComplete = async () => {
    if (!interviewId) return;
    setLoading(true);
    try {
      const res = await interviewService.generateFeedback(interviewId);
      // yahan assume kiya hai API { feedback: {...} } return karti hai
      setFeedback(res.feedback);
      toast.success("Interview completed, AI feedback ready 🤖");
      await loadInterview(); // status "completed" ho jayega
    } catch (err) {
      toast.error(err.message || "Failed to generate feedback");
    } finally {
      setLoading(false);
    }
  };

  // ====== Navigation between questions ======
  const goPrev = () => {
    setCurrentIndex((idx) => Math.max(0, idx - 1));
  };

  const goNext = () => {
    if (!interview?.questions?.length) return;
    setCurrentIndex((idx) =>
      Math.min(interview.questions.length - 1, idx + 1)
    );
  };

  // ====== UI ======
  if (!interview) {
    return (
      <main className="min-h-[70vh] bg-slate-950 text-white flex items-center justify-center">
        <p className="text-slate-300 text-sm">Loading interview...</p>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-slate-950 text-white">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wide">
              Mock Interview
            </p>
            <h1 className="text-2xl font-semibold mt-1">{interview.title}</h1>
            <p className="text-xs text-slate-400 mt-1">
              Role: {interview.role} • Experience: {interview.experience}
            </p>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-slate-800 text-slate-200 capitalize">
              {interview.status}
            </span>
            {interview.overallScore != null && (
              <p className="text-xs text-emerald-400 mt-1">
                Score: {interview.overallScore}%
              </p>
            )}
          </div>
        </div>

        {/* Questions area */}
        {!interview.questions?.length ? (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 text-sm text-slate-300">
            <p className="mb-3">No questions generated yet for this interview.</p>
            <button
              onClick={handleGenerateQuestions}
              disabled={loadingQuestions}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold disabled:opacity-60"
            >
              {loadingQuestions ? "Generating..." : "Generate questions"}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            {/* Progress */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <p>
                Question {currentIndex + 1} of {interview.questions.length}
              </p>
              <div className="w-40 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500"
                  style={{
                    width: `${
                      ((currentIndex + 1) / interview.questions.length) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Current question */}
            <div>
              <p className="text-sm font-medium text-slate-100">
                {currentQuestion?.question}
              </p>
            </div>

            {/* Answer box */}
            <textarea
              className="mt-2 w-full h-28 rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 outline-none resize-none focus:border-indigo-500"
              placeholder="Type your answer here..."
              value={answers[currentIndex] || ""}
              onChange={(e) => handleAnswerChange(e.target.value)}
            />

            {/* Controls */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-2">
                <button
                  onClick={goPrev}
                  disabled={currentIndex === 0}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  onClick={goNext}
                  disabled={
                    !interview.questions ||
                    currentIndex === interview.questions.length - 1
                  }
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 disabled:opacity-40"
                >
                  Next
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSubmitAnswer}
                  disabled={loading}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save answer"}
                </button>

                {/* COMPLETE BUTTON yahi hai */}
                <button
                  onClick={handleComplete}
                  disabled={loading}
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold disabled:opacity-60"
                >
                  {loading ? "Finishing..." : "Complete interview"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Feedback section */}
        {(feedback || interview.feedback) && (
          <section
            id="feedback"
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3"
          >
            <h2 className="text-lg font-semibold">AI Feedback</h2>
            <p className="text-sm text-slate-300">
              Score:{" "}
              <span className="text-emerald-400 font-semibold">
                {(feedback || interview.feedback).score}
              </span>
            </p>

            <FeedbackList
              title="Strengths"
              items={(feedback || interview.feedback).strengths}
            />
            <FeedbackList
              title="Weaknesses"
              items={(feedback || interview.feedback).weaknesses}
            />
            <FeedbackList
              title="Suggestions"
              items={(feedback || interview.feedback).suggestions}
            />
          </section>
        )}
      </div>
    </main>
  );
}

function FeedbackList({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="space-y-1">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
