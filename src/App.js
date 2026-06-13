import React, { useState, useEffect, useRef } from "react";
import "./App.css";

// 🎵 Define simple note frequencies (C major scale)
const melodyNotes = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88]; // C-D-E-F-G-A-B

const allMissions = [
  "Do 10 jumping jacks",
  "Sing a funny song",
  "Tell a joke",
  "Dance for 10 seconds",
  "Act like a robot",
  "Make a silly face",
  "Hop on one foot for 5 seconds",
  "Pretend to be a superhero",
  "Say the alphabet backwards",
  "Spin around 3 times",
  "Roar like a lion",
  "Clap your hands 20 times",
  "Walk like a crab",
  "Talk in a robot voice",
  "Balance a book on your head for 5 seconds",
  "Whistle a tune",
  "Pretend the floor is lava (stand on a chair or safe spot)",
  "Do your best dance move",
  "Pretend to be invisible",
  "Say your name in a funny accent",
  "Hop like a frog for 10 seconds",
  "Do 5 push-ups",
  "Make a funny animal sound",
  "Try to touch your nose with your tongue",
  "Spin in place 5 times",
  "Jump like a kangaroo",
  "Pretend to swim for 10 seconds",
  "Make a funny face and hold for 5 seconds",
  "Count backwards from 20 to 1",
  "Act like a zombie",
  "Pretend to be a statue for 10 seconds",
  "Say a tongue twister",
  "Do a silly dance",
  "Pretend to be a cat",
  "Balance on one leg for 10 seconds"
];

function getRandomMission() {
  const idx = Math.floor(Math.random() * allMissions.length);
  return allMissions[idx];
}

function App() {
  const [started, setStarted] = useState(false);
  const [players, setPlayers] = useState([
    { name: "Player 1", points: 0 },
    { name: "Player 2", points: 0 },
    { name: "Player 3", points: 0 }
  ]);
  const [missionMaster, setMissionMaster] = useState("Player 1");
  const [challengers, setChallengers] = useState(["Player 2", "Player 3"]);

  const [activeMission, setActiveMission] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [challengerStatus, setChallengerStatus] = useState({});

  // 🎵 Music playback state
  const audioCtxRef = useRef(null);
  const musicIntervalRef = useRef(null);

  const startBackgroundMusic = () => {
    if (audioCtxRef.current) return; // already playing

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();
    audioCtxRef.current = audioCtx;

    let noteIndex = 0;
    const playNote = () => {
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      const freq = melodyNotes[noteIndex % melodyNotes.length];
      oscillator.frequency.value = freq;
      oscillator.type = "sine";
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // Low volume

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3); // short note

      noteIndex++;
    };

    playNote(); // initial note
    musicIntervalRef.current = setInterval(playNote, 400); // every 400ms
  };

  const stopBackgroundMusic = () => {
    if (musicIntervalRef.current) {
      clearInterval(musicIntervalRef.current);
      musicIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const startGame = () => {
    setStarted(true);
    startBackgroundMusic();
    const mission = getRandomMission();
    setActiveMission(mission);
    setTimeLeft(30);
    setChallengerStatus({});
  };

  const giveNextMission = () => {
    const mission = getRandomMission();
    setActiveMission(mission);
    setTimeLeft(30);
    setChallengerStatus({});
  };

  useEffect(() => {
    if (!started || !activeMission) return;

    if (timeLeft > 0 && Object.keys(challengerStatus).length < challengers.length) {
      if (timeLeft === 5) playBeep();
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }

    if (timeLeft === 0 && Object.keys(challengerStatus).length < challengers.length) {
      const failed = challengers.filter(name => !(name in challengerStatus));
      const updated = { ...challengerStatus };
      failed.forEach(name => {
        updated[name] = "fail";
      });
      setChallengerStatus(updated);
    }
  }, [timeLeft, activeMission, challengerStatus, challengers, started]);

  const playBeep = () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(1000, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();

    setTimeout(() => {
      oscillator.stop();
      audioCtx.close();
    }, 200);
  };

  const handleChallengerResult = (name, result) => {
    setChallengerStatus(prev => ({
      ...prev,
      [name]: result
    }));
  };

  useEffect(() => {
    if (Object.keys(challengerStatus).length === challengers.length) {
      const successCount = challengers.filter(
        name => challengerStatus[name] === "success"
      ).length;

      setPlayers(prevPlayers =>
        prevPlayers.map(player => {
          if (challengers.includes(player.name) && challengerStatus[player.name] === "success") {
            return { ...player, points: player.points + 1 };
          }

          if (player.name === missionMaster) {
            if (successCount === 0) return { ...player, points: player.points + 2 };
            if (successCount === 1) return { ...player, points: player.points + 1 };
          }

          return player;
        })
      );
    }
  }, [challengerStatus, challengers, missionMaster]);

  return (
    <div className="app">
      {!started ? (
        <div className="start-screen">
          <h1>🎯 Mission Madness 🎯</h1>
          <button className="play-button" onClick={startGame}>
            ▶️ Play
          </button>
        </div>
      ) : (
        <div className="game-screen">
          <h1>🎯 Mission Madness 🎯</h1>

          {players.map((player, idx) => (
            <div key={idx} className="player-card">
              <div className="player-name">{player.name}</div>
              <div className="points">{player.points} pts</div>
            </div>
          ))}

          <div className="mission-master">👑 Mission Master: {missionMaster}</div>
          <div className="challengers">⚔️ Challengers: {challengers.join(" & ")}</div>

          <div className="missions-left">📜 Infinite Missions</div>

          {activeMission && (
            <div className="active-mission">
              <h2>🚀 Current Mission:</h2>
              <p>{activeMission}</p>

              {Object.keys(challengerStatus).length < challengers.length && (
                <>
                  <p className={`timer ${timeLeft <= 5 ? "low-time" : ""}`}>
                    ⏳ Time left: {timeLeft}s
                  </p>

                  {challengers.map((name) => (
                    <div key={name} className="challenger-action">
                      <p>{name}:</p>
                      {challengerStatus[name] ? (
                        <span>
                          {challengerStatus[name] === "success"
                            ? "✅ Completed"
                            : "❌ Failed"}
                        </span>
                      ) : (
                        <>
                          <button onClick={() => handleChallengerResult(name, "success")}>
                            ✅ Completed
                          </button>
                          <button onClick={() => handleChallengerResult(name, "fail")}>
                            ❌ Failed
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                </>
              )}

              {Object.keys(challengerStatus).length === challengers.length && (
                <>
                  {challengers.every(name => challengerStatus[name] === "fail") ? (
                    <p className="fail-msg">
                      ❌ All challengers failed. Mission Master gets 2 points.
                    </p>
                  ) : challengers.every(name => challengerStatus[name] === "success") ? (
                    <p className="success-msg">
                      🎉 All challengers succeeded! Each gets 1 point.
                    </p>
                  ) : (
                    <p className="mixed-msg">
                      ✅ One challenger succeeded. 1 point to them and 1 point to Mission Master.
                    </p>
                  )}
                  <button onClick={giveNextMission} className="next-btn">
                    ➡️ Next Mission
                  </button>
                </>
              )}
            </div>
          )}

          {/* 🔇 Optional Stop Music Button */}
          <button onClick={stopBackgroundMusic} className="stop-music-btn">
            🔇 Stop Music
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
