import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminHeader from '../Admin/AdminHeader';

const GetUser = () => {
  const [userIdInput, setUserIdInput] = useState('');
  const [userId, setUserId] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserId(userIdInput.trim()); 
  };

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
        setError("");
      } catch (error) {
        setLoading(false);
        setError("user Not Found");
        setUser('');
      }
    };

    fetchUser();
  }, [userId]);

  const handleChange = (e) => {
    setUserIdInput(e.target.value); 
  };

  return (
    <div>
      <AdminHeader/>
      <h2>Enter User ID to Fetch Details:</h2>
      <form onSubmit={handleSubmit}>
        <label>
          User ID:
          <input type="text" value={userIdInput} onChange={handleChange} />
        </label>
        <button type="submit">Fetch User Details</button>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {user && (
        <div>
          <h2>User Details</h2>
          <p><strong>User ID:</strong> {user.userId}</p>
          <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile Number:</strong> {user.mobileNumber}</p>
          
        </div>
      )}
    </div>
  );
};

export default GetUser;
