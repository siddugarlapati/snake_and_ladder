import React, { useState, useEffect, useRef } from 'react';
import Phaser from 'phaser';
import GameScene from './GameScene';
import HomeScreen from './components/HomeScreen';
import QuestionModal from './components/QuestionModal';
import { MathEngine } from './MathEngine';
import { storage, CAPACITY } from './utils/storage';

export default function App() {
  const [saved] = useState(() => storage.loadProgress());
  const [gameState, setGameState] = useState('home');
  const [selectedGrade, setSelectedGrade] = useState(saved?.grade ?? 1);
  const [score, setScore] = useState(saved?.score ?? 0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const gameRef = useRef(null);
  const sceneRef = useRef(null);
  const timerRef = useRef(null);
  const pending = useRef(false);
  const cityRef = useRef(saved?.cityData ?? []);

  useEffect(() => {
    if (gameState !== 'playing') return;
    let active = true;
    pending.current = false;
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: 800,
      height: 600,
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      backgroundColor: '#87CEEB',
      scene: GameScene,
      callbacks: {
        preBoot(instance) {
          instance.registry.set('cityData', cityRef.current);
          instance.registry.set('onCityReady', scene => {
            if (!active) return;
            sceneRef.current = scene;
            setReady(true);
            if (cityRef.current.length < CAPACITY) {
              setCurrentQuestion(MathEngine.generateQuestion(selectedGrade));
            }
          });
        }
      }
    });
    gameRef.current = game;
    return () => {
      active = false;
      clearTimeout(timerRef.current);
      pending.current = false;
      sceneRef.current = null;
      gameRef.current = null;
      game.destroy(true);
    };
  }, [gameState, selectedGrade]);

  const handleAnswer = (isCorrect) => {
    if (!isCorrect || pending.current || !sceneRef.current || !currentQuestion) return;
    pending.current = true;
    if (!sceneRef.current.addBuilding()) {
      setCurrentQuestion(null);
      return;
    }
    const cityData = sceneRef.current.registry.get('cityData');
    cityRef.current = cityData;
    setScore(cityData.length);
    setSaveFailed(!storage.saveProgress(selectedGrade, cityData.length, cityData));
    setCurrentQuestion(null);
    if (cityData.length < CAPACITY) {
      timerRef.current = setTimeout(() => {
        pending.current = false;
        setCurrentQuestion(MathEngine.generateQuestion(selectedGrade));
      }, 700);
    }
  };

  const handleStartGame = () => {
    setReady(false);
    setGameState('playing');
  };

  const handleBackHome = () => {
    clearTimeout(timerRef.current);
    setReady(false);
    setCurrentQuestion(null);
    setGameState('home');
  };

  return (
    <div>
      {gameState === 'home' && (
        <HomeScreen
          onStartGame={handleStartGame}
          onSelectGrade={setSelectedGrade}
          selectedGrade={selectedGrade}
        />
      )}

      {gameState === 'playing' && (
        <div style={styles.gameContainer}>
          <div style={styles.header}>
            <button onClick={handleBackHome} style={styles.backButton}>
              ← Home
            </button>
            <div style={styles.stats}>
              <span style={styles.statItem}>Grade {selectedGrade}</span>
              <span style={styles.statItem}>🏆 Score: {score}</span>
            </div>
          </div>
          
          <div id="game-container" style={styles.canvas}></div>
          {!ready && <p role="status">Loading your city…</p>}
          {saveFailed && <p role="status">Progress could not be saved on this device.</p>}
          {score >= CAPACITY && <p role="status">Your city is complete!</p>}
          
          <div style={styles.encouragement}>
            {score === 0 && "Let's build your first building! 🏗️"}
            {score > 0 && score < 5 && "Great start! Keep going! 🌟"}
            {score >= 5 && score < 10 && "Your city is growing! 🏙️"}
            {score >= 10 && "Amazing city builder! 🎉"}
          </div>
        </div>
      )}

      {gameState === 'playing' && currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          onAnswer={handleAnswer}
          onBackHome={handleBackHome}
          score={score}
        />
      )}
    </div>
  );
}

const styles = {
  gameContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '20px',
  },
  header: {
    width: '100%',
    maxWidth: '800px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  backButton: {
    background: 'white',
    color: '#667eea',
    padding: '10px 20px',
  },
  stats: {
    display: 'flex',
    gap: '20px',
  },
  statItem: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '20px',
    fontWeight: 'bold',
    color: '#667eea',
  },
  canvas: {
    borderRadius: '12px',
    width: '100%',
    maxWidth: '800px',
    aspectRatio: '4 / 3',
    overflow: 'hidden',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
  },
  encouragement: {
    marginTop: '20px',
    fontSize: '20px',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  }
};
