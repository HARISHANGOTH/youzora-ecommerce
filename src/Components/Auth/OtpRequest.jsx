import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AxiosInstance from '../AxiosInstance'; // or import axios
import './OtpAuth.css';

export default function OtpRequest() {
  const { store } = useParams();
  const navigate = useNavigate();
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currentStore = store || localStorage.getItem('currentStore') || 'anha';

  const requestOtp = async (e) => {
    e?.preventDefault();
    setError('');
    if (!phone || phone.length < 6) {
      setError('Enter a valid phone number');
      return;
    }

    try {
      setLoading(true);
      // Example payload — adjust to your API
      const res = await AxiosInstance.post(`/auth/request-otp`, {
        phone: countryCode + phone,
        store: currentStore,
      });
      // Expected response: { success: true, message: 'OTP sent', transactionId: '...' }
      if (res.data?.success) {
        // Save transactionId to sessionStorage for verify step
        sessionStorage.setItem('otpTxn', JSON.stringify({
          phone: countryCode + phone,
          txnId: res.data.transactionId || null,
        }));
        navigate(`/${currentStore}/auth/verify`);
      } else {
        setError(res.data?.message || 'Unable to send OTP');
      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || 'Network error while sending OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <div className="otp-left">
          <h2>Welcome Back 👋</h2>
          <p>We’ll send an OTP to your mobile number to sign you in quickly.</p>
          <img src="/assets/otp-illustration.png" alt="otp" className="otp-ill" />
        </div>

        <form className="otp-right" onSubmit={requestOtp}>
          <h3>Enter Mobile Number</h3>

          <div className="field-row">
            <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
            </select>

            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              required
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Requesting...' : 'Request OTP'}
          </button>

          <div className="or-line">Or Login using</div>
          <button type="button" className="btn-ghost" onClick={() => alert('WhatsApp login flow')}>
            Continue with WhatsApp
          </button>

          <div className="note">
            By continuing you accept our <u>Privacy Policy</u> & <u>T&C</u>.
          </div>
        </form>
      </div>
    </div>
  );
}
