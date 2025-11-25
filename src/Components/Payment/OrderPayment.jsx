import React, { useState } from 'react';
import UserHeader from '../User/UserHeader';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DebitCard from './DebitCard'; // Import the DebitCard component

const OrderPayment = () => {
  const [error, setError] = useState(null);
  const [ordering, setOrdering] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({});
  const navigate = useNavigate();

  const handleOrder = async () => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedCartId = localStorage.getItem('cartId');
    const token = localStorage.getItem('token');

    if (!storedEmail || !storedCartId || !token) {
      setError('User email, cartId, or token not found in local storage');
      return;
    }

    if (!paymentMethod) {
      setError('Please select a payment method');
      return;
    }

    if (paymentMethod === 'Debit Card' && (!cardDetails.cardNumber || !cardDetails.cvv || !cardDetails.expMonth || !cardDetails.expYear)) {
      setError('Please fill out all debit card details');
      return;
    }

    setOrdering(true);

    try {
      const response = await axios.post(
        `http://localhost:8080/api/public/users/${storedEmail}/carts/${storedCartId}/payments/${paymentMethod}/order`,
        paymentMethod === 'Debit Card' ? cardDetails : {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert('Order placed successfully!');
      setOrdering(false);
      navigate('/order');
    } catch (error) {
      setOrdering(false);
      setError( " Invalid DebitCard Details");
    }
  };

  const handleCardDetailsChange = (details) => {
    setCardDetails(details);
  };

  // Render the DebitCard component if paymentMethod is 'DebitCard'
  const renderPaymentComponent = () => {
    if (paymentMethod === 'Debit Card') {
      return <DebitCard onCardDetailsChange={handleCardDetailsChange} />;
    }
    return null;
  };

  return (
    <div>
      <UserHeader />

      <div className="payment-method">
        <label htmlFor="paymentMethod">Select Payment Method: </label>
        <select
          id="paymentMethod"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          disabled={ordering}
        >
          <option value="">Select...</option>
          <option value="Cash">Cash</option>
          <option value="Debit Card">Debit Card</option>
        </select>
      </div>

      {renderPaymentComponent()} {/* Conditionally render DebitCard component */}

      {error && <p className="error">{error}</p>}

      <button className="order-button" onClick={handleOrder} disabled={ordering}>
        {ordering ? 'Placing Order...' : 'Order'}
      </button>
    </div>
  );
};

export default OrderPayment;
