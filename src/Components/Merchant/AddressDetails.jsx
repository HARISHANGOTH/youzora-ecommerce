// src/Components/Merchant/AddressDetails.jsx
import React from "react";

export default function AddressDetails({ formData, setFormData, next, prev }) {
  return (
    <div className="step-panel">
      <h2 className="step-title">Business Address</h2>

      <div className="form-grid">
        <label className="field full">
          <span>Address Line 1</span>
          <input value={formData.addressLine1} onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })} />
        </label>

        <label className="field full">
          <span>Address Line 2</span>
          <input value={formData.addressLine2} onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })} />
        </label>

        <label className="field">
          <span>City</span>
          <input value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
        </label>

        <label className="field">
          <span>State</span>
          <input value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
        </label>

        <label className="field">
          <span>Pincode</span>
          <input value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={prev}>← Back</button>
        <button className="btn-primary" onClick={next}>Next →</button>
      </div>
    </div>
  );
}
