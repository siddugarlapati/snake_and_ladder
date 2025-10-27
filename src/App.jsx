import React, { useState, useEffect, useRef } from 'react';
import Phaser from 'phaser';
import GameScene from './GameScene';
import HomeScreen from './components/HomeScreen';
import QuestionModal from './components/QuestionModal';
import { MathEngine } from './MathEngine';
import { storage } from './utils/storage';

export default function App() {
  const [gameState, setGameState] = useState('home'); // 'home', 'playing'
  const [selectedGrade, setSelectedGrade] = useState(1);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const gameRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    // Load saved progress
    const saved = storage.loadProgress();
    if (saved) {
      setSelectedGrade(saved.grade);
      setScore(saved.score);
    }
  }, []);

  useEffect(() => {
    if (gameState === 'playing' && !gameRef.current) {
      initGame();
    }
    
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, [gameState]);

  const initGame = () => {
    const config = {
      type: Phaser.AUTO,
      parent: 'game-container',
      width: 800,
      height: 600,
      backgroundColor: '#87CEEB',
      scene: GameScene,
    };

    gameRef.current = new Phaser.Game(config);
    
    gameRef.current.events.once('ready', () => {
      sceneRef.current = gameRef.current.scene.getScene('GameScene');
      
      // Load saved city data
      const saved = storage.loadProgress();
      if (saved && saved.cityData) {
        sceneRef.current.registry.set('cityData', saved.cityData);
      }
      
      // Show first question
      setTimeout(() => askQuestion(), 500);
    });
  };

  const askQuestion = () => {
    const question = MathEngine.generateQuestion(selectedGrade);
    setCurrentQuestion(question);
    setShowQuestion(true);
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      const newScore = score + 1;
      setScore(newScore);
      
      // Add building to city
      if (sceneRef.current) {
        sceneRef.current.addBuilding();
        
        // Save progress
        const cityData = sceneRef.current.registry.get('cityData') || [];
        storage.saveProgress(selectedGrade, newScore, cityData);
      }
    }
    
    setShowQuestion(false);
    
    // Ask next question after delay
    setTimeout(() => askQuestion(), 1500);
  };

  const handleStartGame = () => {
    setGameState('playing');
  };

  const handleBackHome = () => {
    if (gameRef.current) {
      gameRef.current.destroy(true);
      gameRef.current = null;
    }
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
          
          <div style={styles.encouragement}>
            {score === 0 && "Let's build your first building! 🏗️"}
            {score > 0 && score < 5 && "Great start! Keep going! 🌟"}
            {score >= 5 && score < 10 && "Your city is growing! 🏙️"}
            {score >= 10 && "Amazing city builder! 🎉"}
          </div>
        </div>
      )}

      {showQuestion && currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          onAnswer={handleAnswer}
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
