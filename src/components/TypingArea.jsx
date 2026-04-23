import { useState, useEffect, useRef } from "react";
import data from "../data/data.json";

export default function TypingArea({
  difficulty,
  setWpm,
  setAccuracy,
  setTime,
}) {
  const [currentText, setCurrentText] = useState("");
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);

  const startTimeRef = useRef(null);

  // 🔄 Load new text
  useEffect(() => {
    const texts = data[difficulty];
    const random = texts[Math.floor(Math.random() * texts.length)];

    setCurrentText(random.text);
    setInput("");
    setStarted(false);

    startTimeRef.current = null;

    setWpm(0);
    setAccuracy(100);
    setTime(0);
  }, [difficulty]);

 const handleChange = (e) => {
  console.log("🔥 handleChange triggered");

  const value = e.target.value;
  console.log("Input Value:", value);

  setInput(value);

  let now = Date.now();
  console.log("Now:", now);

  if (!startTimeRef.current) {
  console.log("🚀 Setting start time");
  setStarted(true);
  startTimeRef.current = now;
}

  console.log("StartTimeRef:", startTimeRef.current);

  if (!startTimeRef.current) {
    console.log("❌ startTimeRef NULL");
    return;
  }

  let timeElapsed = (now - startTimeRef.current) / 1000;
  console.log("TimeElapsed:", timeElapsed);

  setTime(Math.floor(timeElapsed));

  let minutes = timeElapsed / 60;
  console.log("Minutes:", minutes);

  if (minutes <= 0) {
    console.log("❌ Minutes <= 0");
    return;
  }

  // WPM
  let wpm = Math.round((value.length / 5) / minutes);
  console.log("WPM:", wpm);

  setWpm(wpm);

  // Accuracy
  if (value.length === 0) {
    console.log("Accuracy 100%");
    setAccuracy(100);
  } else {
    let correct = 0;

    for (let i = 0; i < value.length; i++) {
      if (value[i] === currentText[i]) correct++;
    }

    let accuracy = Math.round((correct / value.length) * 100);
    console.log("Correct:", correct);
    console.log("Accuracy:", accuracy);

    setAccuracy(accuracy);
  }

  if (value === currentText) {
    console.log("✅ Completed");
    alert("Completed 🎉");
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
    if (e.key === "Backspace") {
      e.preventDefault(); // 🔥 backspace block
    }
  }}
        className="absolute inset-0 w-full h-full opacity-0"
      />

      {/* Overlay */}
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