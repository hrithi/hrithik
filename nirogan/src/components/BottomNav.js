import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  {
    path: '/home',
    label: 'Home',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill={active ? '#0066CC' : '#A4B0BE'}/>
      </svg>
    ),
  },
  {
    path: '/vitals-history',
    label: 'Vitals',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z" fill={active ? '#0066CC' : '#A4B0BE'}/>
      </svg>
    ),
  },
  {
    path: '/appointments',
    label: 'Appts',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" fill={active ? '#0066CC' : '#A4B0BE'}/>
      </svg>
    ),
  },
  {
    path: '/profile',
    label: 'Profile',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill={active ? '#0066CC' : '#A4B0BE'}/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  // Only show on main screens
  const showOn = ['/home', '/vitals-history', '/appointments', '/profile'];
  if (!showOn.includes(location.pathname)) return null;

  return (
    <div style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const active = location.pathname === item.path;
        return (
          <button
            key={item.path}
            style={{
              ...styles.tab,
              ...(active ? styles.activeTab : {}),
            }}
            onClick={() => navigate(item.path)}
          >
            {item.icon(active)}
            <span
              style={{
                ...styles.label,
                color: active ? '#0066CC' : '#A4B0BE',
                fontWeight: active ? 600 : 400,
              }}
            >
              {item.label}
            </span>
            {active && <div style={styles.activeIndicator} />}
          </button>
        );
      })}
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 430,
    display: 'flex',
    background: '#FFFFFF',
    borderTop: '1px solid #EDF0F5',
    paddingBottom: 'env(safe-area-inset-bottom, 8px)',
    zIndex: 100,
  },
  tab: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px 0 6px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    position: 'relative',
    gap: 2,
  },
  activeTab: {},
  label: {
    fontSize: 11,
    transition: 'color 0.2s',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 24,
    height: 3,
    borderRadius: '0 0 3px 3px',
    background: '#0066CC',
  },
};
