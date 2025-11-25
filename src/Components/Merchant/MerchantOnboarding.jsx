// src/Components/Merchant/MerchantOnboarding.jsx
import React, { useState } from "react";
import MerchantHeader from "./MerchantHeader";
import BusinessDetails from "./BusinessDetails";
import Branding from "./Branding";
import AddressDetails from "./AddressDetails";
import BankDetails from "./BankDetails";
import SocialLinks from "./SocialLinks";
import ReviewSubmit from "./ReviewSubmit";

const steps = ["Business", "Branding", "Address", "Bank", "Social", "Review"];

export default function MerchantOnboarding() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    storeUrl: "",
    gstNumber: "",
    panNumber: "",
    businessEmail: "",
    businessPhone: "",
    businessLogo: "",
    businessBanner: "",
    aboutStore: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    accountHolderName: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    instagram: "",
    facebook: "",
    website: "",
    status: "PENDING",
    userId: localStorage.getItem("userId") || "",
  });

  const next = () => setStep((s) => Math.min(6, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="merchant-onboard-page">
      <MerchantHeader />

      <div className="onboard-wrapper">
        <div className="onboard-card">
          {/* Top progress */}
          <div className="onboard-progress">
            {steps.map((label, i) => {
              const idx = i + 1;
              const active = idx === step;
              const done = idx < step;
              return (
                <div key={label} className="progress-item">
                  <div className={`progress-dot ${done ? "done" : active ? "active" : ""}`}>
                    {idx}
                  </div>
                  <div className={`progress-label ${active ? "active-label" : ""}`}>{label}</div>
                </div>
              );
            })}
          </div>

          {/* Step content */}
          <div className="onboard-body">
            {step === 1 && <BusinessDetails formData={formData} setFormData={setFormData} next={next} />}
            {step === 2 && <Branding formData={formData} setFormData={setFormData} next={next} prev={prev} />}
            {step === 3 && <AddressDetails formData={formData} setFormData={setFormData} next={next} prev={prev} />}
            {step === 4 && <BankDetails formData={formData} setFormData={setFormData} next={next} prev={prev} />}
            {step === 5 && <SocialLinks formData={formData} setFormData={setFormData} next={next} prev={prev} />}
            {step === 6 && <ReviewSubmit formData={formData} prev={prev} />}
          </div>
        </div>
      </div>
    </div>
  );
}
