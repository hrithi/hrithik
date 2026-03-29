import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="32" fill="#E8F2FF" />
            <circle cx="32" cy="26" r="10" fill="#0066CC" opacity="0.5"/>
            <path d="M12 54c0-11 9-20 20-20s20 9 20 20" fill="#0066CC" opacity="0.2"/>
          </svg>
        </div>
        <h1 style={styles.name}>Hrithik</h1>
        <p style={styles.phone}>+91 98765 43210</p>
        <div style={styles.abhaRow}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="7" fill="#00B894"/>
            <path d="M5 7l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={styles.abhaId}>ABHA: 91-XXXX-XXXX-4321</span>
        </div>
      </div>

      <div style={styles.menuList}>
        {[
          { label: 'Personal Details', icon: '👤' },
          { label: 'Health Records', icon: '📋' },
          { label: 'Linked Devices', icon: '📱' },
          { label: 'Notifications', icon: '🔔' },
          { label: 'Language / भाषा', icon: '🌐' },
          { label: 'Help & Support', icon: '❓' },
          { label: 'About Nirogan', icon: 'ℹ️' },
        ].map((item, i) => (
          <div key={i} style={styles.menuItem}>
            <span style={styles.menuIcon}>{item.icon}</span>
            <span style={styles.menuLabel}>{item.label}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="#A4B0BE" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        ))}
      </div>

      <button style={styles.logoutBtn} onClick={() => navigate('/')}>
        Sign Out
      </button>

      <div style={{ height: 100 }} />
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#F5F7FA',
  },
  header: {
    padding: '52px 24px 24px',
    background: '#FFFFFF',
    textAlign: 'center',
    borderBottom: '1px solid #EDF0F5',
  },
  avatar: {
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: 700,
    color: '#2F3542',
    marginBottom: 4,
  },
  phone: {
    fontSize: 14,
    color: '#747D8C',
    marginBottom: 8,
  },
  abhaRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 12px',
    background: '#E6F9F3',
    borderRadius: 20,
  },
  abhaId: {
    fontSize: 12,
    color: '#00B894',
    fontWeight: 600,
  },
  menuList: {
    padding: '12px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 16px',
    background: '#FFFFFF',
    borderRadius: 12,
    cursor: 'pointer',
  },
  menuIcon: {
    fontSize: 18,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: '#2F3542',
    fontWeight: 500,
  },
  logoutBtn: {
    margin: '8px 16px',
    width: 'calc(100% - 32px)',
    padding: '14px',
    borderRadius: 12,
    background: '#FDECEB',
    color: '#E74C3C',
    fontSize: 15,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
  },
};
