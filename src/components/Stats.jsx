import { useState } from "react";
export default function Stats({ difficulty, setDifficulty }) {
  const wpm = 23;
  const accuracy = "100%";
  const time = "0:02";
  const [mode, setMode] = useState("timed");

  return (
    <div className="flex items-center justify-between w-full px-6 py-3">
      
      {/* Left side */}
      <div className="flex items-center gap-6 text-gray-400">
        
        <p>WPM:</p>
        <p className="relative font-bold text-white text-2xl pr-4">
          {wpm}
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-500"></span>
        </p>

        <p>Accuracy:</p>
        <p className="relative font-bold text-white text-2xl pr-4">
          {accuracy}
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-px bg-gray-500"></span>
        </p>

        <p>Time:</p>
        <p className="font-bold text-white text-2xl">{time}</p>
      </div>

      {/* Right side (NOW WORKING 🔥) */}
      <div className="flex items-center gap-6 text-gray-400">
        
        <p>
          Difficulty:
          <span
            onClick={() => setDifficulty("easy")}
            className={`ml-2 text-xs px-2 py-1 rounded-md border  cursor-pointer ${difficulty === "easy" ? "text-blue-500 border border-blue-500" : ""}`}
          >
            Easy
          </span>{" "}
          
          <span
            onClick={() => setDifficulty("medium")}
            className={`mx-2  text-xs px-2 py-1 rounded-md border  cursor-pointer ${difficulty === "medium" ? "text-blue-500 border border-blue-500" : ""}`}
          >
            Medium
          </span>{" "}
          
          <span
            onClick={() => setDifficulty("hard")}
            className={` text-xs px-2 py-1 rounded-md border cursor-pointer ${difficulty === "hard" ? "text-blue-500 border border-blue-500" : ""}`}
          >
            Hard
          </span>
        </p>
<p className="flex items-center gap-2 text-gray-400">
  Mode:

  <span
    onClick={() => setMode("timed")}
    className={`text-xs px-2 py-1 rounded-md border cursor-pointer
      ${mode === "timed" ? "bg-white text-black" : "border-gray-500"}
    `}
  >
    Timed (60s)
  </span>

  <span
    onClick={() => setMode("passage")}
    className={`text-xs px-2 py-1 rounded-md border cursor-pointer
      ${mode === "passage" ? "bg-white text-black" : "border-gray-500"}
    `}
  >
    Passage
  </span>
</p>
 </div>

    </div>
  );
}