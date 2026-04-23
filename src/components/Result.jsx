export default function ResultScreen({ wpm, accuracy, time, onRestart }) {
  return (
    <div className="w-full h-56 flex flex-col items-center justify-center text-white bg-black/30 rounded-md">
      <h2 className="text-2xl font-bold mb-3">🎉 Test Completed</h2>

      <p className="text-lg">
        WPM: <span className="text-green-400">{wpm}</span>
      </p>

      <p className="text-lg">
        Accuracy: <span className="text-blue-400">{accuracy}%</span>
      </p>

      <p className="text-lg">
        Time: <span className="text-yellow-400">{time}s</span>
      </p>

      <button
        onClick={onRestart}
        className="mt-4 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
      >
        Restart
      </button>
    </div>
  );
}