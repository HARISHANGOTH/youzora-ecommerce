// src/Components/Merchant/ReviewSubmit.jsx
import React, { useState } from "react";
import axios from "axios";

export default function ReviewSubmit({ formData, prev }) {
  const [loading, setLoading] = useState(false);

  const submitForm = async () => {
  setLoading(true);
  try {
    const res = await axios.post(
      "http://localhost:8080/api/products/merchants",
      formData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("Merchant Onboarding Completed!");
    window.location.href = "/merchantprofile";
  } catch (err) {
    console.error("POST ERROR:", err);
    alert("Submit failed — check console for details");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="step-panel">
      <h2 className="step-title">Review & Submit</h2>

      <div className="review-box">
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={prev}>← Back</button>
        <button className="btn-primary" onClick={submitForm} disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
