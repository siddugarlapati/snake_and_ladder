import React, { useState, useRef } from 'react';
import { MathEngine } from '../MathEngine.js';

export default function QuestionModal({ question, onAnswer, onBackHome, score }) {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  const submitted = useRef(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitted.current) return;
    if (MathEngine.isCorrect(question, answer)) {
      submitted.current = true;
      onAnswer(true);
    } else {
      setFeedback('❌ Try again!');
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} role="dialog" aria-modal="true" aria-label="Math Challenge">
        <div style={styles.header}>
          <h2 style={styles.title}>Math Challenge</h2>
          <div style={styles.score}>Score: {score}</div>
        </div>
        
        <div style={styles.questionBox}>
          <p style={styles.question}>{question.question}</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="number"
            step="any"
            value={answer}
            onChange={(e) => { setAnswer(e.target.value); setFeedback(''); }}
            aria-label="Your answer"
            required
            placeholder="Your answer"
            style={styles.input}
            autoFocus
          />
          <button type="submit" style={styles.submitButton}>
            Submit Answer
          </button>
        </form>

        <button type="button" onClick={onBackHome}>Return home</button>

        {feedback && (
          <div role="status" style={{
            ...styles.feedback,
            background: feedback.includes('Correct') ? '#4ade80' : '#f87171'
          }}>
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    maxWidth: '500px',
    width: '90%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '24px',
    color: '#667eea',
  },
  score: {
    background: '#667eea',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
  },
  questionBox: {
    background: '#f3f4f6',
    padding: '30px',
    borderRadius: '12px',
    marginBottom: '20px',
  },
  question: {
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '16px',
    fontSize: '18px',
    borderRadius: '8px',
    border: '2px solid #667eea',
    outline: 'none',
  },
  submitButton: {
    background: '#667eea',
    color: 'white',
    fontSize: '18px',
    padding: '16px',
  },
  feedback: {
    marginTop: '16px',
    padding: '12px',
    borderRadius: '8px',
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  }
};
