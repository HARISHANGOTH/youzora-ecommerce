import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AxiosInstance from '../AxiosInstance';
import './OtpAuth.css';

export default function CompleteProfile() {
  const { store } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    birthday: '',
    anniversary: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Try to prefill phone from txn
    const txnStr = sessionStorage.getItem('otpTxn');
    if (txnStr) {
      const txn = JSON.parse(txnStr);
      setForm((f) => ({ ...f, phone: txn.phone }));
    } else {
      setForm((f) => ({ ...f, phone: '' }));
    }
  }, []);

  const updateField = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e?.preventDefault();
    setMessage('');
    if (!form.firstName || !form.email) {
      setMessage('Please fill required fields');
      return;
    }
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await AxiosInstance.post('/users/create-or-update', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data?.success) {
        navigate(`/${store}`);
      } else {
        setMessage(res.data?.message || 'Could not save profile');
      }
    } catch (err) {
      console.error(err);
      setMessage('Network error while saving profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>Enter Account Details</h2>

        <form onSubmit={submit}>
          <label>First Name*</label>
          <input value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} required />

          <label>Last Name</label>
          <input value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} />

          <label>Email*</label>
          <input value={form.email} onChange={(e) => updateField('email', e.target.value)} required />

          <label>Phone</label>
          <input value={form.phone} disabled />

          <label>Gender</label>
          <div className="gender-row">
            <button type="button" onClick={() => updateField('gender', 'Male')} className={form.gender === 'Male' ? 'active' : ''}>Male</button>
            <button type="button" onClick={() => updateField('gender', 'Female')} className={form.gender === 'Female' ? 'active' : ''}>Female</button>
            <button type="button" onClick={() => updateField('gender', 'Other')} className={form.gender === 'Other' ? 'active' : ''}>Other</button>
          </div>

          <label>Birthday</label>
          <input type="date" value={form.birthday} onChange={(e) => updateField('birthday', e.target.value)} />

          <label>Anniversary</label>
          <input type="date" value={form.anniversary} onChange={(e) => updateField('anniversary', e.target.value)} />

          {message && <div className="form-error">{message}</div>}

          <div className="profile-actions">
            <button className="btn-primary" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save & Continue'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
