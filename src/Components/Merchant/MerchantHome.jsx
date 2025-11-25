import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MerchantHeader from './MerchantHeader';
import axios from 'axios';

const MerchantHome = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [userId, setUserId] = useState(null);
  const [cartId, setCartId] = useState(null);

  useEffect(() => {
    const fetchUserData = (token, email) => {
      axios
        .get(`http://localhost:8080/api/public/users/email/${email}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          console.log('User response:', response.data);
          const userId = response.data.userId; 
          const cartId = response.data.cart.cartId; 
          const addressId = response.data.address.addressId;
          if (userId) {
            localStorage.setItem('userId', userId);
            setUserId(userId);
          } else {
            console.error('userId is undefined in the response:', response.data);
          }
          if (cartId) {
            localStorage.setItem('cartId', cartId);
            setCartId(cartId);
          }
          if (addressId) {
            localStorage.setItem('addressId', addressId);
          } else {
            console.error('addressId is undefined in the response:', response.data);
          }
        })
        .catch((error) => {
          console.error('Error fetching user data:', error);
        });
    };

    const storedToken = localStorage.getItem('token');
    const userEmail = localStorage.getItem('userEmail');
    if (storedToken && userEmail) {
      setAuthToken(storedToken);
      setIsLoggedIn(true);
      fetchUserData(storedToken, userEmail);
    }
  }, []);

  return (
    <div>
      <MerchantHeader />
      <div>
        MerchantHome
        <br />
       <h1> <Link to="/uploadproduct">Upload Product</Link></h1>
      </div>
    </div>
  );
};

export default MerchantHome;
