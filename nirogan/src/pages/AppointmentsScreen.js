import React from 'react';

export default function AppointmentsScreen() {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Appointments</h1>
      </div>

      <div style={styles.content}>
        {/* Upcoming */}
        <h3 style={styles.sectionTitle}>Upcoming</h3>
        <div style={styles.card}>
          <div style={styles.cardLeft}>
            <div style={styles.dateBox}>
              <span style={styles.dateDay}>30</span>
              <span style={styles.dateMonth}>MAR</span>
            </div>
          </div>
          <div style={styles.cardRight}>
            <p style={styles.doctorName}>Dr. Priya Sharma</p>
            <p style={styles.specialty}>Cardiologist</p>
            <p style={styles.time}>10:00 AM - Tele-Consult</p>
          </div>
          <div style={styles.statusBadge}>
            <span style={styles.statusText}>Confirmed</span>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.cardLeft}>
            <div style={styles.dateBox}>
              <span style={styles.dateDay}>02</span>
              <span style={styles.dateMonth}>APR</span>
            </div>
          </div>
          <div style={styles.cardRight}>
            <p style={styles.doctorName}>Dr. Rajesh Kumar</p>
            <p style={styles.specialty}>General Physician</p>
            <p style={styles.time}>3:30 PM - In-person</p>
          </div>
          <div style={{ ...styles.statusBadge, background: '#FFF8E8' }}>
            <span style={{ ...styles.statusText, color: '#F39C12' }}>Pending</span>
          </div>
        </div>

        {/* Book New */}
        <button style={styles.bookBtn}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12m-6-6h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Book New Appointment
        </button>

        {/* Past */}
        <h3 style={{ ...styles.sectionTitle, marginTop: 24 }}>Past</h3>
        <div style={{ ...styles.card, opacity: 0.6 }}>
          <div style={styles.cardLeft}>
            <div style={{ ...styles.dateBox, background: '#F5F7FA' }}>
              <span style={{ ...styles.dateDay, color: '#A4B0BE' }}>18</span>
              <span style={{ ...styles.dateMonth, color: '#A4B0BE' }}>MAR</span>
            </div>
          </div>
          <div style={styles.cardRight}>
            <p style={styles.doctorName}>Dr. Anita Singh</p>
            <p style={styles.specialty}>Pulmonologist</p>
            <p style={styles.time}>11:00 AM - Tele-Consult</p>
          </div>
          <div style={{ ...styles.statusBadge, background: '#F5F7FA' }}>
            <span style={{ ...styles.statusText, color: '#A4B0BE' }}>Completed</span>
          </div>
        </div>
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
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#747D8C',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    background: '#FFFFFF',
    borderRadius: 16,
    padding: '14px',
    marginBottom: 10,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  },
  cardLeft: {},
  dateBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    background: '#E8F2FF',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: 18,
    fontWeight: 700,
    color: '#0066CC',
    lineHeight: 1,
  },
  dateMonth: {
    fontSize: 10,
    fontWeight: 600,
    color: '#0066CC',
  },
  cardRight: {
    flex: 1,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: 600,
    color: '#2F3542',
  },
  specialty: {
    fontSize: 12,
    color: '#747D8C',
  },
  time: {
    fontSize: 12,
    color: '#A4B0BE',
    marginTop: 2,
  },
  statusBadge: {
    padding: '4px 10px',
    borderRadius: 12,
    background: '#E6F9F3',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 600,
    color: '#00B894',
  },
  bookBtn: {
    width: '100%',
    padding: '14px',
    borderRadius: 12,
    background: '#0066CC',
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
};
