import React, { useState } from 'react';
import './DebitCard.css'; // Import CSS file

const DebitCard = ({ onCardDetailsChange }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expMonth, setExpMonth] = useState('');
  const [expYear, setExpYear] = useState('');

  const handleCardNumberChange = (e) => {
    const value = e.target.value;
    setCardNumber(value);
    onCardDetailsChange({ cardNumber: value, cvv, expMonth, expYear });
  };

  const handleCvvChange = (e) => {
    const value = e.target.value;
    setCvv(value);
    onCardDetailsChange({ cardNumber, cvv: value, expMonth, expYear });
  };

  const handleExpMonthChange = (e) => {
    const value = e.target.value;
    setExpMonth(value);
    onCardDetailsChange({ cardNumber, cvv, expMonth: value, expYear });
  };

  const handleExpYearChange = (e) => {
    const value = e.target.value;
    setExpYear(value);
    onCardDetailsChange({ cardNumber, cvv, expMonth, expYear: value });
  };

  return (
    <div className="debit-card-container">
      <h3>Debit Card Details</h3>
      <form>
        <label htmlFor="cardNumber">Card Number:</label>
        <input
          type="text"
          id="cardNumber"
          value={cardNumber}
          onChange={handleCardNumberChange}
          required
        />
        <br />

        <label htmlFor="cvv">CVV:</label>
        <input
          type="text"
          id="cvv"
          value={cvv}
          onChange={handleCvvChange}
          required
        />
        <br />

        <label htmlFor="expMonth">Expiration Month:</label>
        <input
          type="text"
          id="expMonth"
          value={expMonth}
          onChange={handleExpMonthChange}
          required
        />
        <br />

        <label htmlFor="expYear">Expiration Year:</label>
        <input
          type="text"
          id="expYear"
          value={expYear}
          onChange={handleExpYearChange}
          required
        />
        <br />
      </form>
    </div>
  );
};

export default DebitCard;
