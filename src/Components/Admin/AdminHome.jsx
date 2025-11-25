import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './AdmiinHome.css';
import AdminHeader from './AdminHeader';
import axios from 'axios';
const AdminHome = () => {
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
      <AdminHeader/>
    <div className="container">
      
      <div className="links-container">
        
        <div className="link-item">
          <h1>Add Category</h1>
          <Link to="/categoryregister">Add category</Link>
        </div>
        <div className="link-item">
          <h1>Upload Products</h1>
          <Link to="/uploadproductadmin">Add Products</Link>
        </div>
        <div className="link-item">
          <h1>View Usrers</h1>
          <Link to="/getuser">Get Users</Link>
        </div>
      </div>
    </div>
    </div>
  );
};

export default AdminHome;
