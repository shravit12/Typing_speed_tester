import { useState } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";

import TypingArea from "./components/TypingArea";


export default function App() {
    const [difficulty, setDifficulty] = useState("easy");
  return (
    <div className="app mx-25">
      <Header />

       <Stats difficulty={difficulty} setDifficulty={setDifficulty} />
      <TypingArea difficulty={difficulty} />

    </div>
  );
}