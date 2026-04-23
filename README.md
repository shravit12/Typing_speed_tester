# ⌨️ Typing Speed Test

This is my solution to the **Frontend Mentor Typing Speed Test Challenge**.
The project focuses on building a modern typing test interface with real-time feedback, difficulty levels, and interactive UI.

---

## 🚀 Overview

### 🎯 The Challenge

Users should be able to:

* Start a typing test by clicking the screen
* Type a given paragraph and see **real-time feedback (correct / incorrect characters)**
* Switch between **difficulty levels (Easy / Medium / Hard)**
* View **WPM, Accuracy, and Time**
* Switch between **Timed mode** and **Passage mode**
* Experience a clean and responsive UI across devices

---

## 🔗 Links


* 🌐 **Live Site URL:** https://typing-speed-tester-kappa-two.vercel.app/

---

## 🛠️ My Process

### ⚙️ Built With

* React (Functional Components + Hooks)
* Tailwind CSS
* JavaScript (ES6+)
* JSON Data Handling
* Flexbox & Responsive Design

---

---

## ⚡ Features

* 🔥 Real-time WPM calculation
* 🎯 Live accuracy tracking
* ⏱ Timer starts on first keystroke
* 🎨 Character-by-character highlighting
  - ✅ Correct (green)
  - ❌ Incorrect (red)
* 🔄 Random text generation
* 🎚 Difficulty switching
* 🧠 Optimized timing using `useRef`
* 🖱 Click-to-start overlay system

---

## 🧠 How It Works

### WPM Formula

WPM is calculated using:

> (Characters Typed ÷ 5) ÷ Time (in minutes)

### Accuracy

Accuracy is calculated based on correct characters typed vs total input.

---


## 🧠 What I Learned

While building this project, I learned:

* How to manage **state between multiple components** using props (lifting state)
* Creating a **typing engine logic** (character matching, completion detection)
* Handling **real-time UI updates**
* Using **Tailwind CSS for modern UI design**
* Building **interactive components with overlays and animations**

### 💡 Example (Character Matching Logic)

```js
{currentText.split("").map((char, index) => {
  let color = "text-gray-500";

  if (index < input.length) {
    color =
      char === input[index]
        ? "text-green-400"
        : "text-red-400";
  }

  return <span key={index} className={color}>{char}</span>;
})}
```

---

## 🔮 Continued Development

In the future, I plan to:

* Add **real-time WPM & Accuracy calculation**
* Implement **timer modes (30s, 60s, custom)**
* Add **leaderboard with backend (Node.js + MongoDB)**
* Improve UI with **animations and cursor effects**
* Add **user profiles and progress tracking**

---

## 📚 Useful Resources

* https://react.dev → React documentation
* https://tailwindcss.com → Tailwind CSS docs
* https://frontendmentor.io → Challenge platform

---

## 🤖 AI Collaboration

I used AI tools like ChatGPT to:

* Debug React errors 
* Improve UI layout and styling
* Build typing logic step-by-step

AI helped speed up development, but I ensured I understood the logic before implementing it.

---

## 👨‍💻 Author

* Name: Shravit
* Frontend Mentor: https://www.frontendmentor.io/profile/yourusername

---

## 🙌 Acknowledgments

Thanks to Frontend Mentor for providing real-world challenges and helping developers improve their skills.

---
