Mission Madness:
Project Overview:
Mission Madness is a React.js-based multiplayer party game designed to provide an engaging and interactive gaming experience. The application assigns random missions to players, who must complete them within a fixed time limit. One player acts as the Mission Master, while the remaining players participate as challengers. The game automatically evaluates outcomes and updates player scores based on mission completion.

Features:
>Random mission generation
>Mission Master and Challenger roles
>30-second countdown timer
>Automatic score calculation
>Background music and countdown sound effects
>Interactive user interface
>Option to stop background music
>Responsive and user-friendly design
Technologies Used:
>React.js
>JavaScript (ES6)
>HTML5
>CSS3
>React Hooks (useState, useEffect, useRef)
>Web Audio API
Project Structure:
Mission-Madness/
│
├── public/
│
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
Installation
Clone the repository
git clone https://github.com/roshini432/Mission-Madness.git
Navigate to the project directory
cd Mission-Madness
Install dependencies
npm install
Start the development server
npm start

The application will run locally at:

http://localhost:3000
Gameplay:
>Launch the application and click the Play button.
>A random mission is displayed.
>One player serves as the Mission Master.
>The remaining players become Challengers.
>Challengers have 30 seconds to complete the assigned mission.
>Each challenger is marked as either Completed or Failed.
>Scores are updated automatically according to the game rules.
>Select Next Mission to continue the game.
Scoring Rules:
>Each successful challenger receives 1 point.
>If all challengers fail, the Mission Master receives 2 points.
>If one challenger succeeds, that challenger receives 1 point, and the Mission Master receives 1 point.
>If all challengers succeed, each challenger receives 1 point.
Future Enhancements:
>Custom player names
>Multiple game categories
>Difficulty levels
>Mission Master rotation
>Leaderboard
>Improved animations and sound effects
>Mobile-responsive enhancements
>Multiplayer support
Author:
BHUMENI ROSHINI
