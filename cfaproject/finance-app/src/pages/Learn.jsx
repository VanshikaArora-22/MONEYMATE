import { useState } from "react";
import { modules } from "../data/lessons";
import { useLearn } from "../context/LearnContext";
import { ChevronDown, ChevronUp, Clock, CheckCircle, ExternalLink, ArrowLeft } from "lucide-react";

export default function Learn() {
  const [expandedModule, setExpandedModule] = useState("m1");
  const [activeLesson, setActiveLesson] = useState(null);
  
  const { completed, markComplete } = useLearn();

  // Calculate global progress
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const progressPercent = Math.round((completed.length / totalLessons) * 100);

  // View: Lesson Content
  if (activeLesson) {
    return (
      <div>
        <button 
          onClick={() => setActiveLesson(null)} 
          className="btn small" 
          style={{ marginBottom: "20px", background: "transparent", border: "1px solid #334155" }}
        >
          <ArrowLeft size={16} style={{ marginRight: "8px" }} /> Back to Roadmap
        </button>

        <div className="panel lesson-content">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
            <div>
              <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#f8fafc", marginBottom: "8px" }}>
                {activeLesson.title}
              </h2>
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#94a3b8", fontSize: "14px" }}>
                  <Clock size={16} /> {activeLesson.duration} min read
                </span>
                {completed.includes(activeLesson.id) && (
                  <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#10b981", fontSize: "14px", fontWeight: "600" }}>
                    <CheckCircle size={16} /> Completed
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lesson-text">
            {activeLesson.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* External Resources */}
          {activeLesson.externalLinks && (
            <div style={{ marginTop: "32px", padding: "20px", background: "#1e293b", borderRadius: "12px" }}>
              <h4 style={{ color: "#f8fafc", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <ExternalLink size={18} color="#6366f1" /> Go Deeper (Trusted Resources)
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {activeLesson.externalLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ color: "#818cf8", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                      {link.title} <ExternalLink size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Quiz key={activeLesson.id} lesson={activeLesson} onComplete={() => markComplete(activeLesson.id)} isAlreadyDone={completed.includes(activeLesson.id)} />
        </div>
      </div>
    );
  }

  // View: Roadmap (Default)
  return (
    <div>
      {/* Header & Progress */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="page-title">Learn Stock Market 📚</h1>
          <p className="muted">21 lessons across 5 modules — from zero to confident investor.</p>
        </div>
        <div className="panel" style={{ padding: "16px 24px", margin: 0, display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ position: "relative", width: "60px", height: "60px", borderRadius: "50%", background: `conic-gradient(#10b981 ${progressPercent}%, #1e293b 0)` }}>
            <div style={{ position: "absolute", inset: "4px", background: "#0f172a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: "700", color: "#f8fafc" }}>
              {progressPercent}%
            </div>
          </div>
          <div>
            <p style={{ fontWeight: "600", color: "#f8fafc" }}>Overall Progress</p>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>{completed.length} / {totalLessons} completed</p>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="panel" style={{ background: "rgba(99, 102, 241, 0.05)", borderColor: "rgba(99, 102, 241, 0.2)", display: "flex", gap: "16px", alignItems: "flex-start", padding: "20px", marginBottom: "32px" }}>
        <div style={{ padding: "10px", background: "rgba(99, 102, 241, 0.1)", borderRadius: "10px", color: "#818cf8" }}>
          🎓
        </div>
        <div>
          <h4 style={{ color: "#f8fafc", marginBottom: "4px" }}>Complete the modules in order</h4>
          <p className="muted">Start from Foundations and move upward. Each lesson includes real examples, quizzes, and external links to Zerodha Varsity, SEBI, and AMFI for deeper study.</p>
        </div>
      </div>

      {/* Modules List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {modules.map((module) => {
          const moduleLessons = module.lessons;
          const completedInModule = moduleLessons.filter(l => completed.includes(l.id)).length;
          const modulePercent = Math.round((completedInModule / moduleLessons.length) * 100);
          const isExpanded = expandedModule === module.id;

          return (
            <div key={module.id} className="panel" style={{ padding: "0", overflow: "hidden" }}>
              {/* Module Header */}
              <div 
                onClick={() => setExpandedModule(isExpanded ? null : module.id)}
                style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", background: isExpanded ? "#1e293b" : "transparent", transition: "background 0.3s" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: `${module.color}20`, color: module.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                    {module.icon}
                  </div>
                  <div>
                    <h3 style={{ color: "#f8fafc", display: "flex", alignItems: "center", gap: "10px" }}>
                      {module.title} 
                      <span style={{ fontSize: "11px", padding: "4px 8px", background: "#334155", borderRadius: "6px", color: "#cbd5e1", textTransform: "uppercase" }}>Module</span>
                    </h3>
                    <p className="muted" style={{ marginTop: "4px" }}>{module.description}</p>
                  </div>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: "700", color: "#f8fafc" }}>{completedInModule} / {moduleLessons.length}</p>
                    <p style={{ color: module.color, fontSize: "13px", fontWeight: "600" }}>{modulePercent}%</p>
                  </div>
                  {isExpanded ? <ChevronUp size={20} color="#94a3b8" /> : <ChevronDown size={20} color="#94a3b8" />}
                </div>
              </div>

              {/* Expanded Lesson List */}
              {isExpanded && (
                <div style={{ borderTop: "1px solid #1e293b", background: "#0f172a" }}>
                  {moduleLessons.map((lesson) => {
                    const isDone = completed.includes(lesson.id);
                    return (
                      <div 
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1e293b", cursor: "pointer", transition: "background 0.2s" }}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#1e293b"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                          {isDone ? <CheckCircle size={18} color="#10b981" /> : <div style={{ width: "18px", height: "18px", border: "2px solid #334155", borderRadius: "50%" }} />}
                          <span style={{ color: isDone ? "#94a3b8" : "#f8fafc", fontWeight: "500" }}>{lesson.title}</span>
                        </div>
                        <span className="muted" style={{ display: "flex", alignItems: "center", gap: "4px", margin: 0 }}><Clock size={14} /> {lesson.duration} min</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Quiz Component (Same as before, logic kept intact)
function Quiz({ lesson, onComplete, isAlreadyDone }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (Object.keys(answers).length !== lesson.quiz.length) {
      alert("Please answer all questions before submitting.");
      return;
    }
    let allCorrect = true;
    lesson.quiz.forEach((q, idx) => {
      if (answers[idx] !== q.answer) allCorrect = false;
    });
    setSubmitted(true);
    setIsCorrect(allCorrect);
    if (allCorrect) onComplete();
  };

  return (
    <div className="quiz-section">
      <h3 style={{ marginBottom: "16px", fontSize: "20px", color: "#f8fafc" }}>Knowledge Check</h3>
      
      {lesson.quiz.map((q, qIndex) => (
        <div key={qIndex} style={{ marginBottom: "24px" }}>
          <p style={{ fontWeight: "500", color: "#e2e8f0", marginBottom: "12px" }}>{qIndex + 1}. {q.q}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {q.options.map((opt, oIndex) => {
              const isSelected = answers[qIndex] === oIndex;
              const isRightAnswer = submitted && oIndex === q.answer;
              const isWrongSelection = submitted && isSelected && oIndex !== q.answer;

              let btnClass = "quiz-option";
              if (isSelected && !submitted) btnClass += " selected";
              if (isRightAnswer) btnClass += " correct";
              if (isWrongSelection) btnClass += " wrong";

              return (
                <button
                  key={oIndex}
                  className={btnClass}
                  onClick={() => { if (!submitted) setAnswers({ ...answers, [qIndex]: oIndex }); }}
                  disabled={submitted}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!submitted ? (
        <button className="btn glow-btn" onClick={handleSubmit} style={{ marginTop: "16px" }}>
          Submit Answers
        </button>
      ) : (
        <div style={{ marginTop: "16px", padding: "16px", borderRadius: "12px", background: isCorrect ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)", border: `1px solid ${isCorrect ? "#10b981" : "#ef4444"}` }}>
          <p style={{ color: isCorrect ? "#10b981" : "#ef4444", fontWeight: "600", margin: 0 }}>
            {isCorrect ? "Excellent! You got it right. Lesson completed." : "Not quite right. Please review the content and try again."}
          </p>
          {!isCorrect && (
            <button className="btn small" style={{ marginTop: "12px", background: "#1e293b", border: "1px solid #334155" }} onClick={() => { setSubmitted(false); setAnswers({}); }}>
              Try Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}