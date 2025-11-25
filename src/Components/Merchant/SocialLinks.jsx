// src/Components/Merchant/SocialLinks.jsx
import React from "react";

export default function SocialLinks({ formData, setFormData, next, prev }) {
  return (
    <div className="step-panel">
      <h2 className="step-title">Social Links</h2>

      <div className="form-grid">
        <label className="field">
          <span>Instagram</span>
          <input value={formData.instagram} onChange={(e) => setFormData({ ...formData, instagram: e.target.value })} />
        </label>

        <label className="field">
          <span>Facebook</span>
          <input value={formData.facebook} onChange={(e) => setFormData({ ...formData, facebook: e.target.value })} />
        </label>

        <label className="field full">
          <span>Website</span>
          <input value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
        </label>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={prev}>← Back</button>
        <button className="btn-primary" onClick={next}>Review →</button>
      </div>
    </div>
  );
}
