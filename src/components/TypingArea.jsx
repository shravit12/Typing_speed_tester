import { useState, useEffect } from "react";
import data from "../data/data.json";

export default function TypingArea({ difficulty }) {
  const [currentText, setCurrentText] = useState("");
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const texts = data[difficulty];
    const random = texts[Math.floor(Math.random() * texts.length)];
    setCurrentText(random.text);
    setInput("");
    setStarted(false);
  }, [difficulty]);

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (!started) setStarted(true);

    if (value === currentText) {
      alert("Completed 🎉");
    }
  };

  return (
    <div className="relative w-full h-56 p-4 rounded-md  border-t border-white/10 overflow-hidden">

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

      {/* Hidden textarea */}
      <textarea
        value={input}
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0"
      />

      {/* Overlay */}
      {!started && (
        <div
          onClick={() => setStarted(true)}
          className="absolute inset-0 flex items-center justify-center
                     bg-black/40 backdrop-blur-sm cursor-pointer"
        >
          <p className="text-white bg-blue-600 px-4 py-2 rounded-xl">
            Start Typing Test
          </p>
        </div>
      )}

    </div>
  );
}