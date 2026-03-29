import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AbhaLinkScreen() {
  const navigate = useNavigate();
  const [linked, setLinked] = useState(false);

  const handleLink = () => {
    setLinked(true);
    setTimeout(() => navigate('/home'), 1500);
  };

  const handleSkip = () => {
    navigate('/home');
  };

  return (
    <div style={styles.container} className="fade-in">
      <div style={styles.header}>
        <button style={styles.skipBtn} onClick={handleSkip}>
          Skip for now
        </button>
      </div>

      <div style={styles.content}>
        <div style={styles.iconWrapper}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect width="64" height="64" rx="16" fill="#E8F2FF" />
            <path d="M20 28h24v2H20v-2zm0 6h24v2H20v-2zm0-12h24v2H20v-2z" fill="#0066CC"/>
            <circle cx="32" cy="22" r="6" fill="#0066CC" opacity="0.3"/>
            <path d="M32 18c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" fill="#0066CC"/>
            <rect x="22" y="38" width="20" height="8" rx="4" fill="#00B894" opacity="0.3"/>
            <text x="32" y="44" textAnchor="middle" fill="#00B894" fontSize="7" fontWeight="bold">ABHA</text>
          </svg>
        </div>

        <h1 style={styles.title}>Link Your ABHA ID</h1>
        <p style={styles.subtitle}>
          Connect your Ayushman Bharat Health Account to unlock the full power of
          Nirogan's AI. Your longitudinal health records help our AI provide more
          accurate health assessments.
        </p>

        <div style={styles.benefitsList}>
          {[
            { icon: '🔒', text: 'Secure, consent-based data access' },
            { icon: '📋', text: 'Access past diagnoses & prescriptions' },
            { icon: '🧠', text: 'Better AI predictions with health history' },
            { icon: '🏥', text: 'Seamless hospital & clinic integration' },
          ].map((item, i) => (
            <div key={i} style={styles.benefitItem}>
              <span style={styles.benefitIcon}>{item.icon}</span>
              <span style={styles.benefitText}>{item.text}</span>
            </div>
          ))}
        </div>

        {!linked ? (
          <div style={styles.actions}>
            <button style={styles.primaryBtn} onClick={handleLink}>
              <span style={styles.btnIcon}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M8 4l-1.4 1.4L10.2 9H2v2h8.2l-3.6 3.6L8 16l6-6-6-6z" fill="white"/>
                </svg>
              </span>
              Create or Link ABHA ID
            </button>
            <button style={styles.secondaryBtn} onClick={handleLink}>
              I already have an ABHA ID
            </button>
          </div>
        ) : (
          <div style={styles.successCard}>
            <div style={styles.checkCircle}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#00B894" />
                <path d="M12 16l3 3 5-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p style={styles.successText}>ABHA ID Linked Successfully!</p>
            <p style={styles.successSub}>Redirecting to dashboard...</p>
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
    flexDirection: 'column',
  },
  header: {
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  skipBtn: {
    background: 'none',
    border: 'none',
    color: '#747D8C',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
  },
  content: {
    flex: 1,
    padding: '20px 24px 40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: '#2F3542',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#747D8C',
    textAlign: 'center',
    lineHeight: 1.6,
    marginBottom: 32,
    maxWidth: 320,
  },
  benefitsList: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    marginBottom: 32,
  },
  benefitItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    background: '#F5F7FA',
    borderRadius: 12,
  },
  benefitIcon: {
    fontSize: 20,
  },
  benefitText: {
    fontSize: 14,
    color: '#2F3542',
    fontWeight: 500,
  },
  actions: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  primaryBtn: {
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
  btnIcon: {
    display: 'flex',
  },
  secondaryBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: 12,
    background: '#F5F7FA',
    color: '#0066CC',
    fontSize: 14,
    fontWeight: 600,
    border: '1.5px solid #E8F2FF',
    cursor: 'pointer',
  },
  successCard: {
    textAlign: 'center',
    padding: 24,
    animation: 'fadeIn 0.5s ease-out',
  },
  checkCircle: {
    marginBottom: 16,
  },
  successText: {
    fontSize: 18,
    fontWeight: 600,
    color: '#00B894',
    marginBottom: 4,
  },
  successSub: {
    fontSize: 14,
    color: '#747D8C',
  },
};
