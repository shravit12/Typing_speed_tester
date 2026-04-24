import { useState, useEffect } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import TypingArea from "./components/TypingArea";
import ResultScreen from "./components/Result";
export default function App() {
  const [difficulty, setDifficulty] = useState("easy");
const [started, setStarted] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [time, setTime] = useState(0);
const [isCompleted, setIsCompleted] = useState(false);
const [mode, setMode] = useState("timed");
const [bestWpm, setBestWpm] = useState(0);
useEffect(() => {
  if (!isCompleted) return;

  const result = {
    wpm,
    accuracy,
    time,
    date: new Date().toLocaleString()
  };

  let history = JSON.parse(localStorage.getItem("history")) || [];

  history.push(result);

  localStorage.setItem("history", JSON.stringify(history));

  console.log("✅ Saved History:", history);

}, [isCompleted]);
useEffect(() => {
  const history = JSON.parse(localStorage.getItem("history")) || [];

  console.log("📦 History:", history);

  if (history.length > 0) {
    const best = Math.max(...history.map(item => item.wpm));

    console.log("🏆 Best WPM:", best);

    setBestWpm(best);
  } else {
    console.log("❌ No history found");
  }
}, [isCompleted]);
  return (
    <div className="app mx-25">
      <Header bestWpm={bestWpm} />

     <Stats
  difficulty={difficulty}
  setDifficulty={setDifficulty}
  wpm={wpm}
  accuracy={accuracy}
  time={time}
  mode={mode}
  setMode={setMode}  // 🔥 THIS IS MISSING IN YOUR CODE
   started={started}    
/>
      {isCompleted ? (
  <ResultScreen
    wpm={wpm}
    accuracy={accuracy}
    time={time}
    onRestart={() => setIsCompleted(false)}
  />
) : (
  <TypingArea
    difficulty={difficulty}
    setWpm={setWpm}
    setAccuracy={setAccuracy}
    setTime={setTime}
    setIsCompleted={setIsCompleted}
     mode={mode}
  setMode={setMode}
   started={started}        // ✅ MUST
  setStarted={setStarted} 
  />
)}
    </div>
  );
}