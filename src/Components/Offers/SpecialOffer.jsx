import React from "react";
import "./SpecialOffer.css";

const SpecialOffer = () => {
  return (
    <div className="offer-wrapper">
      <div className="offer-banner">
        <div className="offer-text-section">
          <h2 className="offer-title">NEW USER OFFER</h2>
          <p className="offer-subtitle">Flat <span className="offer-highlight">15% OFF</span></p>
          <p className="offer-condition">on orders above ₹499</p>

          <button className="offer-btn">Shop Now</button>
        </div>

        <div className="offer-image">
          <img
            src="https://media.istockphoto.com/id/1471990929/vector/special-offer-banner-mega-sale-off-store-poster-sticker-vector.jpg?s=612x612&w=0&k=20&c=OH8s5-naQZqffl7t11snXxUBVNcSqMFjkr-b8oICsBI="
            alt="Offer Banner"
          />
        </div>
      </div>
    </div>
  );
};

export default SpecialOffer;
