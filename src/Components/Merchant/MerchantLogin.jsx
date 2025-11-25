
import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AxiosInstance from '../AxiosInstance';
import Header from '../User/Header';


const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/api/login/merchants', { email, password });
      console.log('API Response:', response); 

      if (response.data && response.data['jwt-token']) {
        const token = response.data['jwt-token'];
        localStorage.setItem('token', token);
        localStorage.setItem('userEmail', email);
        alert("User Login Successful");
        navigate("/merchanthome");
      } else {
        alert("Invalid response from server");
      }
    } catch (error) {
      console.error('Login Error:', error);
      alert("Invalid Email Id or Password");
    }
  };

  return (
    <div><Header/>
    <div className="login-container">
      
      <h1>Merchant Login</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder='Enter Your Email' 
          required 
        />
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder='Enter Your Password' 
          required 
        />
        <button type="submit">SignIn</button>
      </form>
      <Link to="/merchantregister">Not a Merchant ? Register Here</Link>
    </div>
    </div>
  );
};

export default UserLogin;
