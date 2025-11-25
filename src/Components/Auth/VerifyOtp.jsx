import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AxiosInstance from '../AxiosInstance';
import './OtpAuth.css';

function OtpInput({ length = 4, value, onChange }) {
  const refs = useRef([]);

  useEffect(() => {
    if (refs.current[0]) refs.current[0].focus();
  }, []);

  const handleKey = (e, idx) => {
    const val = e.target.value.replace(/\D/g, '');
    if (!val && e.key === 'Backspace' && idx > 0) {
      refs.current[idx - 1].focus();
    }
  };

  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 1);
    const newValue = value.split('');
    newValue[idx] = val || '';
    onChange(newValue.join(''));
    if (val && idx < length - 1) refs.current[idx + 1].focus();
  };

  return (
    <div className="otp-inputs">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(r) => (refs.current[i] = r)}
          value={value[i] || ''}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKey(e, i)}
          maxLength={1}
          inputMode="numeric"
          pattern="\d*"
        />
      ))}
    </div>
  );
}

export default function VerifyOtp() {
  const { store } = useParams();
  const navigate = useNavigate();

  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [txn, setTxn] = useState(null);
  const [timer, setTimer] = useState(120);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const txnStr = sessionStorage.getItem('otpTxn');
    if (!txnStr) {
      navigate(`/${store}/auth/request`);
      return;
    }
    setTxn(JSON.parse(txnStr));
  }, [navigate, store]);

  // countdown
  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const verify = async (e) => {
    e?.preventDefault();
    setMessage('');
    if (otp.length < 4) {
      setMessage('Enter the 4-digit code');
      return;
    }
    try {
      setLoading(true);
      const res = await AxiosInstance.post(`/auth/verify-otp`, {
        phone: txn.phone,
        otp,
        txnId: txn.txnId,
      });
      // expected: { success:true, token:'jwt...', user: {...}, newUser: true/false }
      if (res.data?.success) {
        // save token
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userEmail', res.data.user?.email || '');
        // if new user, go complete profile
        if (res.data.newUser) {
          navigate(`/${store}/auth/complete-profile`);
        } else {
          // go to user account or store homepage
          navigate(`/${store}`);
        }
      } else {
        setMessage(res.data?.message || 'OTP invalid');
      }
    } catch (err) {
      console.error(err);
      setMessage(err?.response?.data?.message || 'Server error verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setMessage('');
    try {
      setLoading(true);
      const res = await AxiosInstance.post(`/auth/request-otp`, {
        phone: txn.phone,
        store: store || localStorage.getItem('currentStore'),
      });
      if (res.data?.success) {
        setTimer(120);
        sessionStorage.setItem('otpTxn', JSON.stringify({
          phone: txn.phone,
          txnId: res.data.transactionId || txn.txnId,
        }));
        setMessage('OTP resent');
      } else {
        setMessage('Unable to resend OTP');
      }
    } catch (err) {
      setMessage('Network error while resending');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-page verify">
      <div className="otp-card small">
        <h3>Enter OTP</h3>
        <p>We sent a code to <b>{txn?.phone}</b></p>

        <form onSubmit={verify}>
          <OtpInput length={4} value={otp} onChange={setOtp} />
          {message && <div className="form-error">{message}</div>}
          <button className="btn-primary" disabled={loading}>{loading ? 'Verifying...' : 'Verify OTP'}</button>
        </form>

        <div className="resend-area">
          <small>{timer > 0 ? `Resend in 00:${timer < 10 ? '0' + timer : timer}` : 'You can resend now.'}</small>
          <button className="btn-link" onClick={resend} disabled={timer > 0 || loading}>Resend OTP</button>
        </div>
      </div>
    </div>
  );
}
