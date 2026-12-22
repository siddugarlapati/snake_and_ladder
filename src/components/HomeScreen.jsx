import React from 'react';

export default function HomeScreen({ onStartGame, onSelectGrade, selectedGrade }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏙️ Math City Builder</h1>
        <p style={styles.subtitle}>Build your dream city by solving math problems!</p>
        
        <div style={styles.gradeSelector}>
          <label htmlFor="grade" style={styles.label}>Select Your Grade:</label>
          <select id="grade"
            value={selectedGrade} 
            onChange={(e) => onSelectGrade(Number(e.target.value))}
            style={styles.select}
          >
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>Grade {i + 1}</option>
            ))}
          </select>
        </div>

        <button onClick={onStartGame} style={styles.startButton}>
          🚀 Start Building!
        </button>

        <div style={styles.info}>
          <p>✨ Answer math questions correctly</p>
          <p>🏗️ Earn buildings for your city</p>
          <p>🎯 Watch your city grow!</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    padding: '40px',
    maxWidth: '500px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    textAlign: 'center',
  },
  title: {
    fontSize: '48px',
    marginBottom: '10px',
    color: '#667eea',
  },
  subtitle: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px',
  },
  gradeSelector: {
    marginBottom: '30px',
  },
  label: {
    display: 'block',
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333',
  },
  select: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '2px solid #667eea',
    outline: 'none',
  },
  startButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    fontSize: '20px',
    padding: '16px 32px',
    width: '100%',
    marginBottom: '30px',
  },
  info: {
    textAlign: 'left',
    color: '#666',
    fontSize: '14px',
    lineHeight: '2',
  }
};
