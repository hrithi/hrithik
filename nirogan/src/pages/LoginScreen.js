import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = () => {
    if (phone.length === 10) setOtpSent(true);
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    }
  };

  const handleVerify = () => {
    navigate('/abha-link');
  };

  return (
    <div style={styles.container}>
      <div style={styles.topSection}>
        <div style={styles.logoContainer}>
          <div style={styles.logo}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="24" fill="#0066CC" />
              <path d="M24 12C17.4 12 12 17.4 12 24s5.4 12 12 12 12-5.4 12-12S30.6 12 24 12zm0 4c1.8 0 3.2 1.4 3.2 3.2S25.8 22.4 24 22.4s-3.2-1.4-3.2-3.2S22.2 16 24 16zm0 17.6c-3 0-5.6-1.5-7.2-3.8.04-2.4 4.8-3.7 7.2-3.7s7.16 1.3 7.2 3.7c-1.6 2.3-4.2 3.8-7.2 3.8z" fill="white"/>
            </svg>
          </div>
          <h1 style={styles.appName}>Nirogan</h1>
          <p style={styles.tagline}>AI-Powered Health Screening</p>
        </div>
      </div>

      <div style={styles.formSection} className="slide-up">
        <h2 style={styles.formTitle}>
          {otpSent ? 'Verify OTP' : 'Welcome Back'}
        </h2>
        <p style={styles.formSubtitle}>
          {otpSent
            ? `Enter the 6-digit code sent to +91 ${phone}`
            : 'Sign in with your mobile number'}
        </p>

        {!otpSent ? (
          <div style={styles.inputGroup}>
            <div style={styles.phoneInput}>
              <span style={styles.countryCode}>+91</span>
              <input
                style={styles.input}
                type="tel"
                maxLength={10}
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <button
              style={{
                ...styles.primaryBtn,
                opacity: phone.length === 10 ? 1 : 0.5,
              }}
              onClick={handleSendOtp}
              disabled={phone.length !== 10}
            >
              Send OTP
            </button>
          </div>
        ) : (
          <div style={styles.inputGroup}>
            <div style={styles.otpRow}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  style={styles.otpBox}
                  type="tel"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                />
              ))}
            </div>
            <button style={styles.primaryBtn} onClick={handleVerify}>
              Verify & Continue
            </button>
            <button
              style={styles.linkBtn}
              onClick={() => setOtpSent(false)}
            >
              Change number
            </button>
          </div>
        )}

        <p style={styles.terms}>
          By continuing, you agree to Nirogan's Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(180deg, #0066CC 0%, #004D99 50%, #FFFFFF 50%)',
  },
  topSection: {
    flex: '0 0 auto',
    padding: '60px 24px 40px',
    display: 'flex',
    justifyContent: 'center',
  },
  logoContainer: {
    textAlign: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
  },
  appName: {
    fontSize: 32,
    fontWeight: 800,
    color: '#FFFFFF',
    letterSpacing: '-0.5px',
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  formSection: {
    flex: 1,
    background: '#FFFFFF',
    borderRadius: '24px 24px 0 0',
    padding: '32px 24px',
    marginTop: -20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: '#2F3542',
    marginBottom: 8,
  },
  formSubtitle: {
    fontSize: 14,
    color: '#747D8C',
    marginBottom: 32,
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  phoneInput: {
    display: 'flex',
    alignItems: 'center',
    background: '#F5F7FA',
    borderRadius: 12,
    padding: '0 16px',
    border: '1.5px solid #EDF0F5',
  },
  countryCode: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2F3542',
    marginRight: 8,
    paddingRight: 8,
    borderRight: '1px solid #D1D8E0',
  },
  input: {
    flex: 1,
    padding: '16px 8px',
    fontSize: 16,
    border: 'none',
    background: 'transparent',
    color: '#2F3542',
  },
  otpRow: {
    display: 'flex',
    gap: 8,
    justifyContent: 'center',
  },
  otpBox: {
    width: 48,
    height: 56,
    borderRadius: 12,
    border: '1.5px solid #D1D8E0',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 600,
    color: '#2F3542',
    background: '#F5F7FA',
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
    transition: 'all 0.2s',
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: '#0066CC',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    textAlign: 'center',
  },
  terms: {
    fontSize: 12,
    color: '#A4B0BE',
    textAlign: 'center',
    marginTop: 32,
    lineHeight: 1.5,
  },
};
