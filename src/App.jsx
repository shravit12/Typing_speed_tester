import { useState } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import TypingArea from "./components/TypingArea";

export default function App() {
  const [difficulty, setDifficulty] = useState("easy");

  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [time, setTime] = useState(0);

  return (
    <div className="app mx-25">
      <Header />

      <Stats
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        wpm={wpm}
        accuracy={accuracy}
        time={time}
      />

      <TypingArea
        difficulty={difficulty}
        setWpm={setWpm}
        setAccuracy={setAccuracy}
        setTime={setTime}
      />
    </div>
  );
}