import { createContext, useContext, useEffect, useState } from "react";
import { getData, saveData } from "../utils/storage";

const LearnContext = createContext();

export function LearnProvider({ children }) {
  const [completed, setCompleted] = useState(() => getData("completedLessons", []));
  const [scores, setScores] = useState(() => getData("scenarioScores", {}));

  useEffect(() => saveData("completedLessons", completed), [completed]);
  useEffect(() => saveData("scenarioScores", scores), [scores]);

  // Mark a lesson as complete
  const markComplete = (id) => {
    if (!completed.includes(id)) setCompleted((prev) => [...prev, id]);
  };

  // Save scenario quiz scores
  const addScore = (scenarioId, outcome) => {
    setScores((prev) => ({ ...prev, [scenarioId]: outcome }));
  };

  return (
    <LearnContext.Provider value={{ completed, markComplete, scores, addScore }}>
      {children}
    </LearnContext.Provider>
  );
}

export const useLearn = () => useContext(LearnContext);