import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SUGGESTIONS = [
  'Shortness of breath',
  'Chest pain',
  'Headache',
  'Fatigue',
  'Fever',
  'Cough',
  'Dizziness',
  'Nausea',
];

export default function SymptomsScreen() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [isListening, setIsListening] = useState(false);

  const toggleSymptom = (s) => {
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleMic = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setText('shortness of breath and mild chest pain');
        setIsListening(false);
      }, 2000);
    }
  };

  const handleContinue = () => {
    navigate('/scan');
  };

  return (
    <div style={styles.container} className="fade-in">
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="#2F3542"/>
          </svg>
        </button>
        <h1 style={styles.headerTitle}>Symptoms</h1>
        <div style={{ width: 24 }} />
      </div>

      <div style={styles.content}>
        {/* Question */}
        <div style={styles.questionSection}>
          <div style={styles.aiIcon}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="#E8F2FF"/>
              <path d="M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm1 13h-2v-6h2v6zm0-8h-2v-2h2v2z" fill="#0066CC"/>
            </svg>
          </div>
          <h2 style={styles.question}>How are you feeling today?</h2>
          <p style={styles.questionSub}>
            Describe your symptoms in your own words, or tap from common symptoms below.
          </p>
        </div>

        {/* Text Input with Mic */}
        <div style={styles.inputWrapper}>
          <textarea
            style={styles.textArea}
            placeholder="e.g., I've been having shortness of breath..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
          />
          <button
            style={{
              ...styles.micBtn,
              background: isListening ? '#E74C3C' : '#F5F7FA',
            }}
            onClick={handleMic}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"
                fill={isListening ? '#FFFFFF' : '#747D8C'}
              />
            </svg>
          </button>
        </div>

        {isListening && (
          <div style={styles.listeningBar}>
            <div style={styles.waveContainer}>
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.waveBar,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
            <span style={styles.listeningText}>Listening...</span>
          </div>
        )}

        {/* Quick Symptom Tags */}
        <div style={styles.tagsSection}>
          <p style={styles.tagsLabel}>Common Symptoms</p>
          <div style={styles.tags}>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                style={{
                  ...styles.tag,
                  background: selectedSymptoms.includes(s) ? '#0066CC' : '#F5F7FA',
                  color: selectedSymptoms.includes(s) ? '#FFFFFF' : '#57606F',
                  border: selectedSymptoms.includes(s) ? '1.5px solid #0066CC' : '1.5px solid #EDF0F5',
                }}
                onClick={() => toggleSymptom(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={styles.bottomBar}>
        <button
          style={{
            ...styles.continueBtn,
            opacity: text || selectedSymptoms.length > 0 ? 1 : 0.5,
          }}
          onClick={handleContinue}
          disabled={!text && selectedSymptoms.length === 0}
        >
          Continue to Face Scan
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M8 4l-1.4 1.4L10.2 9H2v2h8.2l-3.6 3.6L8 16l6-6-6-6z" fill="white"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '52px 16px 12px',
    background: '#FFFFFF',
    borderBottom: '1px solid #EDF0F5',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: '#2F3542',
  },
  content: {
    flex: 1,
    padding: '24px 20px',
    overflowY: 'auto',
  },
  questionSection: {
    textAlign: 'center',
    marginBottom: 24,
  },
  aiIcon: {
    marginBottom: 12,
  },
  question: {
    fontSize: 22,
    fontWeight: 700,
    color: '#2F3542',
    marginBottom: 8,
  },
  questionSub: {
    fontSize: 14,
    color: '#747D8C',
    lineHeight: 1.5,
  },
  inputWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  textArea: {
    width: '100%',
    padding: '16px 56px 16px 16px',
    borderRadius: 16,
    border: '1.5px solid #EDF0F5',
    background: '#F5F7FA',
    fontSize: 15,
    color: '#2F3542',
    resize: 'none',
    lineHeight: 1.5,
  },
  micBtn: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 40,
    height: 40,
    borderRadius: 20,
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  listeningBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    background: '#FDECEB',
    borderRadius: 12,
    marginBottom: 16,
  },
  waveContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    height: 24,
  },
  waveBar: {
    width: 3,
    height: 4,
    background: '#E74C3C',
    borderRadius: 2,
    animation: 'waveform 0.8s ease-in-out infinite',
  },
  listeningText: {
    fontSize: 13,
    color: '#E74C3C',
    fontWeight: 600,
  },
  tagsSection: {
    marginTop: 8,
  },
  tagsLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#747D8C',
    marginBottom: 10,
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    padding: '8px 16px',
    borderRadius: 20,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  bottomBar: {
    padding: '16px 20px 32px',
    background: '#FFFFFF',
    borderTop: '1px solid #EDF0F5',
  },
  continueBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: 12,
    background: '#0066CC',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
};
