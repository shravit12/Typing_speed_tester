import { useState, useEffect, useRef } from "react";
import data from "../data/data.json";

export default function TypingArea({
  difficulty,
  setWpm,
  setAccuracy,
  setTime,
  setIsCompleted,
  mode,
  started,        // ✅ use this
  setStarted,
   duration = 30
  
}) {
  const [currentText, setCurrentText] = useState("");
  const [input, setInput] = useState("");
  // const [started, setStarted] = useState(false);

  const startTimeRef = useRef(null);
  const timerRef = useRef(null);
useEffect(() => {
  return () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };
}, []);
  // 🔄 Load new text
  useEffect(() => {
    const texts = data[difficulty];
    const random = texts[Math.floor(Math.random() * texts.length)];

    setCurrentText(random.text);
    setInput("");
    setStarted(false);

    startTimeRef.current = null;

    setWpm(0);
    setAccuracy(0);
    setTime(0);
  }, [difficulty]);

  // ⌨️ Handle typing
  const handleChange = (e) => {
  const value = e.target.value;
  setInput(value);

  let now = Date.now();

  // 🟢 FIRST KEY PRESS
  if (!startTimeRef.current) {
    setStarted(true);
    startTimeRef.current = now;

    // ⏱️ TIMED MODE
    if (mode === "timed") {
      setTime(duration);

      timerRef.current = setInterval(() => {
        setTime(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000); // ✅ FIXED
    }
  }

  let timeElapsed = (now - startTimeRef.current) / 1000;
  let minutes = timeElapsed / 60;

  if (minutes <= 0) return;

  // 📄 PASSAGE MODE TIME
  if (mode === "passage") {
    setTime(Math.floor(timeElapsed));
  }

  // 🔢 WPM
  let liveWpm = Math.round((value.length / 5) / minutes);
  setWpm(liveWpm);

  // 🎯 ACCURACY
  let correct = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === currentText[i]) correct++;
  }

  let liveAccuracy =
    value.length === 0
      ? 0
      : Math.round((correct / value.length) * 100);

  setAccuracy(liveAccuracy);

  // ✅ PASSAGE COMPLETE ONLY
  if (mode === "passage" && value.length === currentText.length) {
    setIsCompleted(true);
  }
};
  return (
    <div className="relative w-full h-56 p-4 rounded-md border-t border-white/10 overflow-hidden">

      {/* Text */}
      <div className="text-lg leading-7 text-gray-400">
        {currentText.split("").map((char, index) => {
          let color = "text-gray-500";

          if (index < input.length) {
            color =
              char === input[index]
                ? "text-green-400"
                : "text-red-400";
          }

          return (
            <span key={index} className={color}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Hidden input */}
      <textarea
        value={input}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (e.key === "Backspace" || e.key === "Enter") {
            e.preventDefault();
          }
        }}
        className="absolute inset-0 w-full h-full opacity-0"
      />

      {!started && (
        <div
          onClick={() => setStarted(true)}
          className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm cursor-pointer"
        >
          <p className="text-white bg-blue-600 px-4 py-2 rounded-xl">
            Start Typing Test
          </p>
        </div>
      )}
    </div>
  );
}