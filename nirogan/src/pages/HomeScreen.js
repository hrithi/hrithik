import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <p style={styles.greeting}>Hello,</p>
          <h1 style={styles.userName}>Hrithik</h1>
        </div>
        <div style={styles.avatar}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="20" fill="#E8F2FF" />
            <circle cx="20" cy="16" r="6" fill="#0066CC" opacity="0.6"/>
            <path d="M8 34c0-6.6 5.4-12 12-12s12 5.4 12 12" fill="#0066CC" opacity="0.3"/>
          </svg>
        </div>
      </div>

      {/* ABHA Status */}
      <div style={styles.abhaChip}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="8" fill="#00B894"/>
          <path d="M6 8l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={styles.abhaText}>ABHA ID Linked</span>
      </div>

      {/* Primary CTA - AI Health Scan */}
      <div
        style={styles.primaryCard}
        onClick={() => navigate('/symptoms')}
        role="button"
        tabIndex={0}
      >
        <div style={styles.primaryCardContent}>
          <div style={styles.scanIcon}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="rgba(255,255,255,0.2)" />
              <path d="M14 14h4v2h-4v-2zm8 0h4v2h-4v-2zm-8 10h4v2h-4v-2zm8 0h4v2h-4v-2z" fill="white"/>
              <circle cx="20" cy="20" r="5" stroke="white" strokeWidth="2"/>
              <path d="M20 17v6m-3-3h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h2 style={styles.primaryTitle}>Start 30-Second AI Health Scan</h2>
            <p style={styles.primarySubtitle}>
              Face scan + symptoms for instant health triage
            </p>
          </div>
        </div>
        <div style={styles.pulseRing} />
      </div>

      {/* Secondary CTAs */}
      <div style={styles.grid}>
        <div style={styles.gridCard} onClick={() => navigate('/symptoms')}>
          <div style={{ ...styles.gridIcon, background: '#EDE7F6' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="#7C4DFF"/>
            </svg>
          </div>
          <span style={styles.gridLabel}>AI Virtual Dr. Assistant</span>
        </div>

        <div style={styles.gridCard}>
          <div style={{ ...styles.gridIcon, background: '#E8F5E9' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" fill="#4CAF50"/>
            </svg>
          </div>
          <span style={styles.gridLabel}>Tele-Consult</span>
        </div>

        <div style={styles.gridCard}>
          <div style={{ ...styles.gridIcon, background: '#FFF3E0' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" fill="#FF9800"/>
            </svg>
          </div>
          <span style={styles.gridLabel}>Pharmacy</span>
        </div>

        <div style={styles.gridCard} onClick={() => navigate('/results')}>
          <div style={{ ...styles.gridIcon, background: '#E3F2FD' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="#2196F3"/>
            </svg>
          </div>
          <span style={styles.gridLabel}>Health Reports</span>
        </div>
      </div>

      {/* Recent Vitals */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Recent Vitals</h3>
        <div style={styles.vitalsRow}>
          <div style={styles.vitalChip}>
            <span style={styles.vitalValue}>72</span>
            <span style={styles.vitalUnit}>bpm</span>
            <span style={styles.vitalLabel}>Heart Rate</span>
          </div>
          <div style={styles.vitalChip}>
            <span style={styles.vitalValue}>16</span>
            <span style={styles.vitalUnit}>brpm</span>
            <span style={styles.vitalLabel}>Resp Rate</span>
          </div>
          <div style={styles.vitalChip}>
            <span style={styles.vitalValue}>120/80</span>
            <span style={styles.vitalUnit}>mmHg</span>
            <span style={styles.vitalLabel}>BP Est.</span>
          </div>
        </div>
      </div>

      {/* Bottom padding for nav */}
      <div style={{ height: 80 }} />
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#F5F7FA',
    padding: '0 0 0 0',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '52px 24px 16px',
    background: '#FFFFFF',
  },
  headerLeft: {},
  greeting: {
    fontSize: 14,
    color: '#747D8C',
    fontWeight: 400,
  },
  userName: {
    fontSize: 24,
    fontWeight: 700,
    color: '#2F3542',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  abhaChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 24px 20px',
    background: '#FFFFFF',
  },
  abhaText: {
    fontSize: 12,
    color: '#00B894',
    fontWeight: 600,
  },
  primaryCard: {
    margin: '0 16px 16px',
    padding: '24px 20px',
    background: 'linear-gradient(135deg, #0066CC 0%, #004D99 100%)',
    borderRadius: 20,
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 102, 204, 0.3)',
  },
  primaryCardContent: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    position: 'relative',
    zIndex: 1,
  },
  scanIcon: {
    flexShrink: 0,
  },
  primaryTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  primarySubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  pulseRing: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.08)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    padding: '0 16px 16px',
  },
  gridCard: {
    background: '#FFFFFF',
    borderRadius: 16,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    cursor: 'pointer',
  },
  gridIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#2F3542',
  },
  section: {
    padding: '8px 16px',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2F3542',
    marginBottom: 12,
  },
  vitalsRow: {
    display: 'flex',
    gap: 10,
  },
  vitalChip: {
    flex: 1,
    background: '#FFFFFF',
    borderRadius: 14,
    padding: '14px 12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  },
  vitalValue: {
    fontSize: 22,
    fontWeight: 700,
    color: '#0066CC',
  },
  vitalUnit: {
    fontSize: 11,
    color: '#A4B0BE',
    fontWeight: 500,
  },
  vitalLabel: {
    fontSize: 11,
    color: '#747D8C',
    fontWeight: 500,
    marginTop: 4,
  },
};
