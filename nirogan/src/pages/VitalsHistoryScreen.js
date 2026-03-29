import React from 'react';
import { useNavigate } from 'react-router-dom';

const HISTORY = [
  { date: 'Today, 10:30 AM', hr: 92, rr: 22, bp: '145/92', risk: 'high' },
  { date: 'Mar 27, 9:15 AM', hr: 76, rr: 16, bp: '122/80', risk: 'normal' },
  { date: 'Mar 25, 2:00 PM', hr: 84, rr: 18, bp: '132/86', risk: 'elevated' },
  { date: 'Mar 22, 11:45 AM', hr: 72, rr: 15, bp: '118/78', risk: 'normal' },
  { date: 'Mar 20, 8:30 AM', hr: 70, rr: 14, bp: '120/80', risk: 'normal' },
];

const riskColors = {
  normal: '#00B894',
  elevated: '#F39C12',
  high: '#E74C3C',
};

export default function VitalsHistoryScreen() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Vitals History</h1>
      </div>

      <div style={styles.content}>
        {HISTORY.map((item, i) => (
          <div key={i} style={styles.card} className="fade-in" onClick={() => navigate('/results')}>
            <div style={styles.cardHeader}>
              <span style={styles.date}>{item.date}</span>
              <span style={{ ...styles.riskBadge, background: riskColors[item.risk] + '20', color: riskColors[item.risk] }}>
                {item.risk === 'normal' ? 'Normal' : item.risk === 'elevated' ? 'Elevated' : 'Urgent'}
              </span>
            </div>
            <div style={styles.vitalsRow}>
              <div style={styles.vital}>
                <span style={styles.vitalValue}>{item.hr}</span>
                <span style={styles.vitalLabel}>HR (bpm)</span>
              </div>
              <div style={styles.divider} />
              <div style={styles.vital}>
                <span style={styles.vitalValue}>{item.rr}</span>
                <span style={styles.vitalLabel}>RR (brpm)</span>
              </div>
              <div style={styles.divider} />
              <div style={styles.vital}>
                <span style={styles.vitalValue}>{item.bp}</span>
                <span style={styles.vitalLabel}>BP (mmHg)</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#F5F7FA',
  },
  header: {
    padding: '52px 24px 16px',
    background: '#FFFFFF',
    borderBottom: '1px solid #EDF0F5',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: '#2F3542',
  },
  content: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  card: {
    background: '#FFFFFF',
    borderRadius: 16,
    padding: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
    cursor: 'pointer',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  date: {
    fontSize: 13,
    color: '#747D8C',
    fontWeight: 500,
  },
  riskBadge: {
    fontSize: 11,
    fontWeight: 600,
    padding: '4px 10px',
    borderRadius: 12,
  },
  vitalsRow: {
    display: 'flex',
    alignItems: 'center',
  },
  vital: {
    flex: 1,
    textAlign: 'center',
  },
  vitalValue: {
    display: 'block',
    fontSize: 20,
    fontWeight: 700,
    color: '#2F3542',
  },
  vitalLabel: {
    fontSize: 11,
    color: '#A4B0BE',
    fontWeight: 500,
  },
  divider: {
    width: 1,
    height: 32,
    background: '#EDF0F5',
  },
};
