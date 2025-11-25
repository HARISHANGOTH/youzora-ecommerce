// src/Components/Merchant/Branding.jsx
import React from "react";

export default function Branding({ formData, setFormData, next, prev }) {
  return (
    <div className="step-panel">
      <h2 className="step-title">Branding</h2>

      <div className="form-grid">
        <label className="field">
          <span>Business Logo (URL)</span>
          <input
            value={formData.businessLogo}
            onChange={(e) => setFormData({ ...formData, businessLogo: e.target.value })}
            placeholder="https://cdn.example.com/logo.png"
          />
        </label>

        <label className="field">
          <span>Business Banner (URL)</span>
          <input
            value={formData.businessBanner}
            onChange={(e) => setFormData({ ...formData, businessBanner: e.target.value })}
            placeholder="https://cdn.example.com/banner.jpg"
          />
        </label>

        <div className="brand-previews">
          <div className="preview">
            <span>Logo preview</span>
            {formData.businessLogo ? (
              <img src={formData.businessLogo} alt="logo preview" onError={(e) => (e.target.style.display = "none")} />
            ) : (
              <div className="empty-preview">No logo</div>
            )}
          </div>

          <div className="preview">
            <span>Banner preview</span>
            {formData.businessBanner ? (
              <img src={formData.businessBanner} alt="banner preview" onError={(e) => (e.target.style.display = "none")} />
            ) : (
              <div className="empty-preview">No banner</div>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={prev}>← Back</button>
        <button className="btn-primary" onClick={next}>Next →</button>
      </div>
    </div>
  );
}
