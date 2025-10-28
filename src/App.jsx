import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import Card from "./components/Card";


export default function App() {
  const [cards, setCards] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [intervalTime, setIntervalTime] = useState(3000);
  const [gameOver, setGameOver] = useState(false);
  const [flashLevel, setFlashLevel] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const letras = ["Kb", "Mb", "Gb", "Tb"];
  const valores = [1000, 1000000, 1000000000, 1000000000000];

  // crear card con dificultad adaptativa
  const createCard = () => {
    const maxNum = 999 + level * 100; // números más grandes en niveles altos
    const ran1 = Math.floor(Math.random() * maxNum);
    const ran2 = Math.floor(Math.random() * maxNum);

    // más diferencia de unidades en niveles altos
    const range = Math.min(4, Math.ceil(level / 2) + 1);
    const pre1 = Math.floor(Math.random() * range);
    const pre2 = Math.floor(Math.random() * range);

    const x = Math.random() * 80;
    const y = Math.random() * 80;

    return {
      id: Date.now() + Math.random(),
      x,
      y,
      ran1,
      ran2,
      pre1,
      pre2,
      letras,
      valores,
    };
  };

  // generar cards periódicamente
  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => {
      setCards(prev => {
        if (prev.length >= 10) {
          setGameOver(true);
          return prev;
        }
        return [...prev, createCard()];
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [intervalTime, gameOver, level]);

  // subir de nivel
  useEffect(() => {
    const newLevel = Math.floor(score / 10) + 1;
    if (newLevel !== level) {
      setLevel(newLevel);
      setFlashLevel(true);
      setShowLevelUp(true);
      setTimeout(() => setFlashLevel(false), 1000);
      setTimeout(() => setShowLevelUp(false), 1200);

      // dificultad progresiva
      setIntervalTime(prev => Math.max(1000, 3000 - newLevel * 300));

      // 🎉 confetti y efecto visual
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.6 },
        colors: ["#F59827", "#F0F8FF", "#00cfff"],
      });
    }
  }, [score, level]);

  useEffect(() => {
    if (lives <= 0) setGameOver(true);
  }, [lives]);

  const handleResult = (correct, id) => {
    if (correct) {
      setScore(s => s + 1);
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.8 },
        scalar: 0.9,
        colors: ["#F59827", "#F0F8FF"],
      });
    } else {
      setLives(l => l - 1);
    }
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const restartGame = () => {
    setCards([]);
    setScore(0);
    setLives(3);
    setLevel(1);
    setGameOver(false);
    setIntervalTime(3000);
  };

  const dangerLevel =
    cards.length < 5 ? "safe" : cards.length < 8 ? "warning" : "danger";

  return (
    <div className={`game-container ${dangerLevel === "danger" ? "shake" : ""}`}>
      <div className="hud">
        <div className="lives">{"❤️".repeat(lives)}{"🖤".repeat(3 - lives)}</div>

        <div className="score">
          <div className="score-label">Puntos: {score}</div>
          <div className="score-bar">
            <div className="score-progress" style={{ width: `${(score % 10) * 10}%` }}></div>
          </div>
        </div>

        <div className="level">
          Nivel: <span className={flashLevel ? "flash" : ""}>{level}</span>
        </div>

        <div className={`card-counter ${dangerLevel}`}>
          Cards: {cards.length} / 10
        </div>
      </div>

      {showLevelUp && <div className="level-up-text">¡Nivel {level}!</div>}

      {gameOver && (
        <div className="game-over">
          <h2>🎮 Fin del juego</h2>
          <p>Puntuación: {score}</p>
          <p>Nivel alcanzado: {level}</p>
          <button onClick={restartGame}>Reiniciar</button>
        </div>
      )}

      {cards.map(card => (
        <Card key={card.id} data={card} onAnswer={handleResult} />
      ))}
    </div>
  );
}
