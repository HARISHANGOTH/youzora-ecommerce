// src/Components/Merchant/BankDetails.jsx
import React from "react";

export default function BankDetails({ formData, setFormData, next, prev }) {
  return (
    <div className="step-panel">
      <h2 className="step-title">Bank Details</h2>

      <div className="form-grid">
        <label className="field">
          <span>Account Holder Name</span>
          <input value={formData.accountHolderName} onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })} />
        </label>

        <label className="field">
          <span>Bank Name</span>
          <input value={formData.bankName} onChange={(e) => setFormData({ ...formData, bankName: e.target.value })} />
        </label>

        <label className="field">
          <span>Account Number</span>
          <input value={formData.accountNumber} onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })} />
        </label>

        <label className="field">
          <span>IFSC Code</span>
          <input value={formData.ifscCode} onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })} />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={prev}>← Back</button>
        <button className="btn-primary" onClick={next}>Next →</button>
      </div>
    </div>
  );
}
