import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CameraScanScreen() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(30);
  const [scanning, setScanning] = useState(false);
  const [heartRate, setHeartRate] = useState(0);
  const [respRate, setRespRate] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startScan = () => {
    setScanning(true);
    let t = 30;
    intervalRef.current = setInterval(() => {
      t -= 1;
      setCountdown(t);
      // Simulate vital extraction
      setHeartRate(Math.floor(68 + Math.random() * 10));
      setRespRate(Math.floor(14 + Math.random() * 4));
      if (t <= 0) {
        clearInterval(intervalRef.current);
        navigate('/processing');
      }
    }, 1000);
  };

  const progress = ((30 - countdown) / 30) * 100;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/symptoms')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="#FFFFFF"/>
          </svg>
        </button>
        <h1 style={styles.headerTitle}>AI Face Scan</h1>
        <div style={{ width: 24 }} />
      </div>

      {/* Camera View Area */}
      <div style={styles.cameraArea}>
        {/* Simulated camera background */}
        <div style={styles.cameraBackground}>
          <div style={styles.faceOverlay}>
            {/* Face guide oval */}
            <svg width="220" height="280" viewBox="0 0 220 280" style={styles.ovalSvg}>
              <defs>
                <linearGradient id="ovalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0066CC" />
                  <stop offset="100%" stopColor="#00B894" />
                </linearGradient>
              </defs>
              <ellipse
                cx="110"
                cy="140"
                rx="95"
                ry="125"
                fill="none"
                stroke={scanning ? 'url(#ovalGrad)' : 'rgba(255,255,255,0.6)'}
                strokeWidth="3"
                strokeDasharray={scanning ? 'none' : '8 6'}
              />
            </svg>

            {/* Corner markers */}
            {[
              { top: 10, left: 15 },
              { top: 10, right: 15 },
              { bottom: 10, left: 15 },
              { bottom: 10, right: 15 },
            ].map((pos, i) => (
              <div key={i} style={{ ...styles.cornerMark, ...pos }} />
            ))}
          </div>

          {/* Progress Ring */}
          {scanning && (
            <div style={styles.timerOverlay}>
              <svg width="64" height="64" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="28" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.2)" strokeWidth="3"/>
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#00B894"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${(progress / 100) * 176} 176`}
                  transform="rotate(-90 32 32)"
                />
                <text x="32" y="36" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
                  {countdown}
                </text>
              </svg>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div style={styles.instructions}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="8" fill="#FFF8E8"/>
            <path d="M8 4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1s1-.45 1-1V5c0-.55-.45-1-1-1zm0 8c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="#F39C12"/>
          </svg>
          <span style={styles.instructionText}>
            {scanning
              ? 'Hold steady... Extracting vital signals'
              : 'Hold phone at eye level with good lighting'}
          </span>
        </div>
      </div>

      {/* Live Extraction Panel */}
      {scanning && (
        <div style={styles.extractionPanel} className="slide-up">
          <p style={styles.extractionTitle}>Live Signal Extraction</p>

          {/* Waveform Animation */}
          <div style={styles.waveformContainer}>
            <div style={styles.waveformRow}>
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.waveBar,
                    height: `${8 + Math.sin((Date.now() / 200 + i) * 0.5) * 16}px`,
                    background: i % 5 === 0 ? '#E74C3C' : '#0066CC',
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <div style={styles.vitalsGrid}>
            <div style={styles.vitalItem}>
              <span style={styles.vitalIcon}>❤️</span>
              <span style={styles.vitalVal}>{heartRate}</span>
              <span style={styles.vitalLbl}>Heart Rate (bpm)</span>
            </div>
            <div style={styles.vitalItem}>
              <span style={styles.vitalIcon}>🫁</span>
              <span style={styles.vitalVal}>{respRate}</span>
              <span style={styles.vitalLbl}>Resp Rate (brpm)</span>
            </div>
            <div style={styles.vitalItem}>
              <span style={styles.vitalIcon}>📊</span>
              <span style={styles.vitalVal}>--</span>
              <span style={styles.vitalLbl}>HRV (ms)</span>
            </div>
            <div style={styles.vitalItem}>
              <span style={styles.vitalIcon}>🧠</span>
              <span style={styles.vitalVal}>--</span>
              <span style={styles.vitalLbl}>Stress Index</span>
            </div>
          </div>
        </div>
      )}

      {/* Start Button */}
      {!scanning && (
        <div style={styles.bottomBar}>
          <button style={styles.startBtn} onClick={startScan}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="2"/>
              <circle cx="12" cy="12" r="4" fill="white"/>
            </svg>
            Start 30-Second Scan
          </button>
          <p style={styles.hint}>Position your face within the oval guide</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#1A1A2E',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '52px 16px 12px',
    background: 'transparent',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backBtn: {
    background: 'rgba(255,255,255,0.15)',
    border: 'none',
    borderRadius: 20,
    width: 36,
    height: 36,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: '#FFFFFF',
  },
  cameraArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    minHeight: 400,
  },
  cameraBackground: {
    width: '100%',
    height: '100%',
    background: 'radial-gradient(ellipse at center, #2D2D44 0%, #1A1A2E 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  faceOverlay: {
    position: 'relative',
    width: 220,
    height: 280,
  },
  ovalSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  cornerMark: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: '#00B894',
    borderStyle: 'solid',
    borderWidth: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  timerOverlay: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    transform: 'translateX(-50%)',
  },
  instructions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '12px 16px',
    background: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(8px)',
  },
  instructionText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: 500,
  },
  extractionPanel: {
    background: '#FFFFFF',
    borderRadius: '24px 24px 0 0',
    padding: '20px 20px 32px',
    zIndex: 5,
  },
  extractionTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#747D8C',
    marginBottom: 12,
    textAlign: 'center',
  },
  waveformContainer: {
    background: '#F5F7FA',
    borderRadius: 12,
    padding: '12px 8px',
    marginBottom: 16,
    overflow: 'hidden',
  },
  waveformRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    height: 40,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
    animation: 'waveform 0.8s ease-in-out infinite',
    transition: 'height 0.3s',
  },
  vitalsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10,
  },
  vitalItem: {
    background: '#F5F7FA',
    borderRadius: 12,
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  vitalIcon: {
    fontSize: 18,
  },
  vitalVal: {
    fontSize: 20,
    fontWeight: 700,
    color: '#2F3542',
  },
  vitalLbl: {
    fontSize: 11,
    color: '#A4B0BE',
    fontWeight: 500,
  },
  bottomBar: {
    padding: '20px 20px 40px',
    zIndex: 5,
    textAlign: 'center',
  },
  startBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: 12,
    background: '#00B894',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    boxShadow: '0 4px 16px rgba(0, 184, 148, 0.4)',
  },
  hint: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 10,
  },
};
