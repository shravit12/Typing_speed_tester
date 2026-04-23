import { useState } from "react";

export default function Stats({
  difficulty,
  setDifficulty,
  wpm,
  accuracy,
  time,
}) {
  const [mode, setMode] = useState("timed");

  return (
    <div className="flex items-center justify-between w-full px-6 py-3">

      {/* Left */}
      <div className="flex items-center gap-6 text-gray-400">
        <p>WPM:</p>
        <p className="font-bold text-white text-2xl">{wpm}</p>

        <p>Accuracy:</p>
        <p className="font-bold text-white text-2xl">{accuracy}%</p>

        <p>Time:</p>
        <p className="font-bold text-white text-2xl">{time}s</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6 text-gray-400">

        <p>
          Difficulty:
          <span
            onClick={() => setDifficulty("easy")}
            className={`ml-2 text-xs px-2 py-1 rounded-md border cursor-pointer ${
              difficulty === "easy" ? "text-blue-500 border-blue-500" : ""
            }`}
          >
            Easy
          </span>

          <span
            onClick={() => setDifficulty("medium")}
            className={`mx-2 text-xs px-2 py-1 rounded-md border cursor-pointer ${
              difficulty === "medium" ? "text-blue-500 border-blue-500" : ""
            }`}
          >
            Medium
          </span>

          <span
            onClick={() => setDifficulty("hard")}
            className={`text-xs px-2 py-1 rounded-md border cursor-pointer ${
              difficulty === "hard" ? "text-blue-500 border-blue-500" : ""
            }`}
          >
            Hard
          </span>
        </p>

        <p className="flex items-center gap-2">
          Mode:
          <span
            onClick={() => setMode("timed")}
            className={`text-xs px-2 py-1 rounded-md border cursor-pointer ${
              mode === "timed" ? "bg-white text-black" : "border-gray-500"
            }`}
          >
            Timed
          </span>

          <span
            onClick={() => setMode("passage")}
            className={`text-xs px-2 py-1 rounded-md border cursor-pointer ${
              mode === "passage" ? "bg-white text-black" : "border-gray-500"
            }`}
          >
            Passage
          </span>
        </p>

      </div>
    </div>
  );
}