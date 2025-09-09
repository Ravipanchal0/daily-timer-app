# ⏰ Daily Timer App

A simple and elegant **multi-timer app** built with **React, TypeScript, Vite, TailwindCSS, and Context API**.  
You can create, start, stop, and remove timers to manage your daily tasks.

---

## 📸 Features

- ➕ Add multiple timers with a **title** and **duration**.
- ▶️ Start and ⏹ Stop all timers.
- ❌ Remove individual timers.
- 📊 Live progress bar with countdown.
- 🎨 Styled with **TailwindCSS** and supports dark mode.
- ⚡ Built on **React Context API** for global state management.

---

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** (fast dev build)
- **Context API** (state management)
- **TailwindCSS** (styling)
- **React Icons** (icons)
- **UUID** (unique timer IDs)

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── Header.tsx        # App header
 │    ├── AddTimer.tsx      # Form to add new timers
 │    ├── Form.tsx          # Form component
 │    ├── Timers.tsx        # List of active timers
 │    ├── TimerCard.tsx     # Single timer with close button
 │    └── utils/
 │         └── Input.tsx
 │         └── Button.tsx
 │         └── ThemeToggle.tsx
 │         └── TimerBar.tsx # Progress bar for timers
 │
 ├── store/
 │    └── timer-context.tsx # Context + reducer for timers
 │
 ├── App.tsx                # Root app with provider
 └── main.tsx               # Entry point

```

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/ravipanchal0/daily-timer-app.git
cd daily-timer-app
```

```bash
npm install
# or
yarn install
```

```bash
npm run dev
```
