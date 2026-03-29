import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { label: 'Analyzing facial rPPG signals...', delay: 0 },
  { label: 'Processing reported symptoms...', delay: 2000 },
  { label: 'Syncing with ABHA health records...', delay: 4000 },
];

export default function ProcessingScreen() {
  const navigate = useNavigate();
  const [completedSteps, setCompletedSteps] = useState([]);
  const [fusionStarted, setFusionStarted] = useState(false);

  useEffect(() => {
    const timers = STEPS.map((step, i) =>
      setTimeout(() => {
        setCompletedSteps((prev) => [...prev, i]);
      }, step.delay + 1500)
    );

    const fusionTimer = setTimeout(() => setFusionStarted(true), 6500);
    const navTimer = setTimeout(() => navigate('/results'), 8500);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(fusionTimer);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Animated Brain/AI Icon */}
        <div style={styles.iconWrapper}>
          <div style={styles.outerRing}>
            <div style={styles.middleRing}>
              <div style={styles.innerCircle}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M20 6c-1.5 0-2.8.5-3.9 1.3C14.8 6.5 13.5 6 12 6c-4.4 0-8 3.6-8 8 0 2.5 1.2 4.8 3 6.2V28c0 1.1.9 2 2 2h6v-4h-2v-2h2v-1c0-1.7 1.3-3 3-3s3 1.3 3 3v1h2v2h-2v4h6c1.1 0 2-.9 2-2v-7.8c1.8-1.4 3-3.7 3-6.2 0-4.4-3.6-8-8-8-1.5 0-2.8.5-3.9 1.3C22.8 6.5 21.5 6 20 6z" fill="#0066CC"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <h1 style={styles.title}>Analyzing Your Health Data</h1>
        <p style={styles.subtitle}>Our AI is processing multiple data sources</p>

        {/* Steps */}
        <div style={styles.stepsList}>
          {STEPS.map((step, i) => {
            const isCompleted = completedSteps.includes(i);
            const isActive = !isCompleted && (i === 0 || completedSteps.includes(i - 1));

            return (
              <div
                key={i}
                style={{
                  ...styles.stepItem,
                  opacity: isCompleted || isActive ? 1 : 0.4,
                }}
              >
                <div style={styles.stepIcon}>
                  {isCompleted ? (
                    <div style={styles.checkCircle}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="10" fill="#00B894" />
                        <path d="M7 10l2 2 4-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  ) : isActive ? (
                    <div style={styles.spinner} />
                  ) : (
                    <div style={styles.emptyCircle} />
                  )}
                </div>
                <span
                  style={{
                    ...styles.stepLabel,
                    color: isCompleted ? '#00B894' : isActive ? '#2F3542' : '#A4B0BE',
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Fusion Text */}
        {fusionStarted && (
          <div style={styles.fusionCard} className="fade-in">
            <div style={styles.fusionDots}>
              <span style={{ ...styles.dot, animationDelay: '0s' }} />
              <span style={{ ...styles.dot, animationDelay: '0.3s' }} />
              <span style={{ ...styles.dot, animationDelay: '0.6s' }} />
            </div>
            <p style={styles.fusionText}>
              Fusing multimodal data for clinical triage...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: '40px 24px',
    textAlign: 'center',
    maxWidth: 360,
  },
  iconWrapper: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 32,
  },
  outerRing: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: '#E8F2FF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'pulse 2s ease-in-out infinite',
  },
  middleRing: {
    width: 88,
    height: 88,
    borderRadius: '50%',
    background: '#D0E4FF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 102, 204, 0.2)',
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    color: '#2F3542',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#747D8C',
    marginBottom: 40,
  },
  stepsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    textAlign: 'left',
  },
  stepItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    transition: 'opacity 0.3s',
  },
  stepIcon: {
    width: 28,
    height: 28,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    animation: 'checkIn 0.3s ease-out',
  },
  spinner: {
    width: 22,
    height: 22,
    border: '2.5px solid #EDF0F5',
    borderTopColor: '#0066CC',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  emptyCircle: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    border: '2px solid #D1D8E0',
  },
  stepLabel: {
    fontSize: 15,
  },
  fusionCard: {
    marginTop: 36,
    padding: '16px 20px',
    background: 'linear-gradient(135deg, #E8F2FF 0%, #E6F9F3 100%)',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  fusionDots: {
    display: 'flex',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#0066CC',
    animation: 'pulse 1.2s ease-in-out infinite',
    display: 'inline-block',
  },
  fusionText: {
    fontSize: 14,
    fontWeight: 600,
    color: '#004D99',
  },
};
