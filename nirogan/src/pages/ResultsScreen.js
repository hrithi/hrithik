import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResultsScreen() {
  const navigate = useNavigate();
  const [riskLevel] = useState('high'); // 'normal', 'elevated', 'high'

  const riskConfig = {
    normal: {
      label: 'Normal',
      color: '#00B894',
      bg: '#E6F9F3',
      icon: '✓',
      message: 'Your vitals look healthy. Keep it up!',
    },
    elevated: {
      label: 'Elevated Risk',
      color: '#F39C12',
      bg: '#FFF8E8',
      icon: '⚠',
      message: 'Some indicators need attention. Consider a follow-up.',
    },
    high: {
      label: 'Urgent Attention Needed',
      color: '#E74C3C',
      bg: '#FDECEB',
      icon: '!',
      message: 'Critical indicators detected. Immediate consultation recommended.',
    },
  };

  const risk = riskConfig[riskLevel];

  return (
    <div style={styles.container} className="fade-in">
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate('/home')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="#2F3542"/>
          </svg>
        </button>
        <h1 style={styles.headerTitle}>Health Assessment</h1>
        <button style={styles.shareBtn}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15 14.08c-.76 0-1.44.3-1.96.77L7.91 11.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l5.05-3.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L7.04 8.81C6.5 8.31 5.79 8 5 8c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l5.13 3.15c-.05.21-.08.43-.08.66 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92S16.61 14.08 15 14.08z" fill="#747D8C"/>
          </svg>
        </button>
      </div>

      <div style={styles.content}>
        {/* Risk Score Card */}
        <div style={{ ...styles.riskCard, background: risk.bg, borderColor: risk.color }}>
          <div style={{ ...styles.riskBadge, background: risk.color }}>
            <span style={styles.riskIcon}>{risk.icon}</span>
          </div>
          <h2 style={{ ...styles.riskLabel, color: risk.color }}>{risk.label}</h2>
          <p style={styles.riskMessage}>{risk.message}</p>

          {/* AI Confidence */}
          <div style={styles.confidenceRow}>
            <span style={styles.confidenceLabel}>AI Confidence</span>
            <div style={styles.confidenceBar}>
              <div style={{ ...styles.confidenceFill, width: '87%', background: risk.color }} />
            </div>
            <span style={{ ...styles.confidenceValue, color: risk.color }}>87%</span>
          </div>
        </div>

        {/* Urgent CTA */}
        {riskLevel === 'high' && (
          <button style={styles.urgentBtn}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="white"/>
            </svg>
            Critical Risk Detected: Connect to Doctor Now
          </button>
        )}

        {/* Extracted Vitals */}
        <h3 style={styles.sectionTitle}>Extracted Vitals</h3>
        <div style={styles.vitalsGrid}>
          <VitalCard
            label="Heart Rate"
            value="92"
            unit="bpm"
            status="elevated"
            icon="❤️"
          />
          <VitalCard
            label="Respiratory Rate"
            value="22"
            unit="brpm"
            status="elevated"
            icon="🫁"
          />
          <VitalCard
            label="Blood Pressure (Est.)"
            value="145/92"
            unit="mmHg"
            status="high"
            icon="🩸"
          />
          <VitalCard
            label="Heart Rate Variability"
            value="38"
            unit="ms"
            status="low"
            icon="📊"
          />
          <VitalCard
            label="Stress Index"
            value="High"
            unit=""
            status="elevated"
            icon="🧠"
          />
          <VitalCard
            label="SpO2 (Est.)"
            value="96"
            unit="%"
            status="normal"
            icon="💨"
          />
        </div>

        {/* Reported Symptoms */}
        <h3 style={styles.sectionTitle}>Reported Symptoms</h3>
        <div style={styles.symptomsList}>
          {['Shortness of breath', 'Chest pain'].map((s) => (
            <div key={s} style={styles.symptomChip}>
              <span style={styles.symptomDot} />
              {s}
            </div>
          ))}
        </div>

        {/* Recommendation */}
        <div style={styles.recommendCard}>
          <h4 style={styles.recommendTitle}>AI Recommendation</h4>
          <p style={styles.recommendText}>
            Based on the combination of elevated heart rate, high blood pressure estimation,
            and reported symptoms of shortness of breath and chest pain, an immediate
            teleconsultation with a cardiologist is strongly recommended.
          </p>
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button style={styles.primaryBtn} onClick={() => navigate('/home')}>
            Back to Home
          </button>
          <button style={styles.secondaryBtn}>
            Download Report (PDF)
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div style={styles.disclaimer}>
        <p style={styles.disclaimerText}>
          This is an AI-assisted screening tool and does not replace professional
          medical diagnosis. Always consult a qualified healthcare provider.
        </p>
      </div>
    </div>
  );
}

function VitalCard({ label, value, unit, status, icon }) {
  const statusColors = {
    normal: '#00B894',
    elevated: '#F39C12',
    high: '#E74C3C',
    low: '#F39C12',
  };

  return (
    <div style={vitalStyles.card}>
      <div style={vitalStyles.header}>
        <span style={vitalStyles.icon}>{icon}</span>
        <span style={{ ...vitalStyles.statusDot, background: statusColors[status] }} />
      </div>
      <span style={{ ...vitalStyles.value, color: statusColors[status] || '#2F3542' }}>
        {value}
      </span>
      <span style={vitalStyles.unit}>{unit}</span>
      <span style={vitalStyles.label}>{label}</span>
    </div>
  );
}

const vitalStyles = {
  card: {
    background: '#F5F7FA',
    borderRadius: 14,
    padding: '14px 12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  },
  header: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    fontSize: 18,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
  },
  value: {
    fontSize: 24,
    fontWeight: 700,
  },
  unit: {
    fontSize: 11,
    color: '#A4B0BE',
    fontWeight: 500,
  },
  label: {
    fontSize: 11,
    color: '#747D8C',
    fontWeight: 500,
    textAlign: 'center',
    marginTop: 2,
  },
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#F5F7FA',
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
  shareBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
  },
  content: {
    padding: '16px 16px 24px',
  },
  riskCard: {
    borderRadius: 20,
    padding: '24px 20px',
    textAlign: 'center',
    marginBottom: 16,
    border: '2px solid',
  },
  riskBadge: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 12px',
  },
  riskIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 700,
  },
  riskLabel: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 6,
  },
  riskMessage: {
    fontSize: 14,
    color: '#57606F',
    lineHeight: 1.5,
    marginBottom: 16,
  },
  confidenceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  confidenceLabel: {
    fontSize: 12,
    color: '#A4B0BE',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  },
  confidenceBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    background: '#E0E0E0',
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 3,
    transition: 'width 1s ease-out',
  },
  confidenceValue: {
    fontSize: 14,
    fontWeight: 700,
  },
  urgentBtn: {
    width: '100%',
    padding: '18px 16px',
    borderRadius: 14,
    background: 'linear-gradient(135deg, #E74C3C 0%, #C0392B 100%)',
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 700,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 24,
    boxShadow: '0 6px 20px rgba(231, 76, 60, 0.4)',
    animation: 'pulse 2s ease-in-out infinite',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2F3542',
    marginBottom: 12,
  },
  vitalsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 10,
    marginBottom: 24,
  },
  symptomsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  symptomChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 14px',
    background: '#FFFFFF',
    borderRadius: 20,
    fontSize: 13,
    color: '#57606F',
    fontWeight: 500,
    border: '1px solid #EDF0F5',
  },
  symptomDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#F39C12',
  },
  recommendCard: {
    background: '#FFFFFF',
    borderRadius: 16,
    padding: '16px',
    marginBottom: 24,
    borderLeft: '4px solid #0066CC',
  },
  recommendTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#0066CC',
    marginBottom: 8,
  },
  recommendText: {
    fontSize: 13,
    color: '#57606F',
    lineHeight: 1.6,
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginBottom: 16,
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
  },
  secondaryBtn: {
    width: '100%',
    padding: '14px',
    borderRadius: 12,
    background: '#FFFFFF',
    color: '#0066CC',
    fontSize: 14,
    fontWeight: 600,
    border: '1.5px solid #0066CC',
    cursor: 'pointer',
  },
  disclaimer: {
    padding: '12px 20px 32px',
  },
  disclaimerText: {
    fontSize: 11,
    color: '#A4B0BE',
    textAlign: 'center',
    lineHeight: 1.5,
  },
};
