# 🏙️ Math City Builder

An interactive educational web game for students from Grades 1–12 that sharpens math, logic, and creativity by allowing players to build their own city as they solve math challenges.

## 🎯 Concept

Kids earn virtual building blocks (roads, houses, trees, lakes, etc.) every time they correctly answer a math question. Each correct answer expands their mini 2D city grid. Difficulty increases with grade level.

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Then open your browser to the URL shown (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

## 🏗️ Features

- **Dynamic Math Questions**: Grade-specific questions from Grade 1 (counting/addition) to Grade 12 (calculus)
- **City Builder Mechanic**: Grid-based 2D canvas with Phaser.js
- **Building Types**: House 🏠, Tree 🌳, Road 🛣️, Lake 💧, School 🏫, Park 🌲
- **Progress Tracking**: Saves city layout and score in localStorage
- **Encouraging Feedback**: Motivational messages as you build

## 🎮 How to Play

1. Select your grade level (1-12)
2. Click "Start Building"
3. Answer math questions correctly
4. Watch your city grow with each correct answer!
5. Your progress is automatically saved

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Game Engine**: Phaser.js 3
- **Build Tool**: Vite
- **Storage**: localStorage

## 💡 Future Enhancements

- City themes (Beach City, Space City, Jungle City)
- Leaderboard with Supabase
- Sound effects and music
- Adaptive difficulty based on performance
- Multiplayer mode

## 📝 License

MIT

## Verification and Pages deployment

- `npm ci` installs the lockfile dependencies.
- `npm test` checks all twelve question grades, answer validation, saved-progress recovery, and finite board capacity.
- `npm run build` creates the static `dist/` directory with relative asset paths, suitable for a GitHub Pages project subpath.

To deploy, enable **GitHub Actions** as the source under repository Settings → Pages, then run the **Deploy Math City demo** workflow from the main branch. It tests, builds and publishes only the dist artifact. The workflow supplies the confirmed deployment URL after success. No live URL is claimed before deployment.

This is a client-side educational demo. It does not require an account, API key, database, or external model provider; game progress stays in browser-local storage. The grade-specific question bank is illustrative, not a certified school curriculum.
