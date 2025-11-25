import React, { useEffect, useState } from 'react'
import AdminHeader from './AdminHeader'
import axios from 'axios';

const AdminProfile = () => {
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);
  const [addressId, setAddressId] = useState(null);
  const [address, setAddress] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedAddressId = localStorage.getItem('addressId');
    if (storedUserId) {
      setUserId(storedUserId);
    }
    if (storedAddressId) {
      setAddressId(storedAddressId);
    }
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) {
        return; 
      }

      setLoading(true);

      try {
        const response = await axios.get(`http://localhost:8080/api/public/users/${userId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setUser(response.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(error.message);
      }
    };

    fetchUser();
  }, [userId]);

  useEffect(() => {
    const fetchAddress = async () => {
      if (!addressId) {
        return; 
      }

      setLoading(true);

      try {
        const response = await axios.get(`http://localhost:8080/api/public/addresses/${addressId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setAddress(response.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(error.message);
      }
    };

    fetchAddress();
  }, [addressId]);

  return (
    <div>
       <AdminHeader/>
    <div className="user-profile-container">
      <div className='flipcart'>
       
      </div>
      <h2>Admin Profile</h2>

      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {user && (
        <div className="user-details">
          <p><strong>User ID:</strong> {user.userId}</p>
          <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile Number:</strong> {user.mobileNumber}</p>
          <p>Photo  {user.photo}</p>
        </div>
      )}
      {address && (
        <div className="address-details">
          <h3>Address</h3>
          <p><strong>Address ID:</strong> {address.addressId}</p>
          <p><strong>Street:</strong> {address.street}</p>
          <p><strong>City:</strong> {address.city}</p>
          <p><strong>State:</strong> {address.state}</p>
          <p><strong>Zip Code:</strong> {address.zipCode}</p>
         
        </div>
      )}
    </div>
    </div>
  );
};


export default AdminProfile