import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminRegister = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const adminRegister = (e) => {
    e.preventDefault();
    const user = { firstName, lastName, mobileNumber, email, password, admin: true };
    axios.post('http://localhost:8080/api/register', user)
      .then(response => {
        console.log(response.data);
        alert("Admin Registered Successfully With Id: " );
        navigate("/adminlogin");
      })
      .catch(error => {
        console.error('Error While Registering Admin:', error);
        alert("Something Went Wrong!");
      });
  }

  return (
    <div>
      <h1>Register Admin</h1>
      <form onSubmit={adminRegister}>
        <label htmlFor="firstName">First Name:</label>
        <input type="text" id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        
        <label htmlFor="lastName">Last Name:</label>
        <input type="text" id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        
        <label htmlFor="mobileNumber">Mobile Number:</label>
        <input type="text" id="mobileNumber" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
        
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        
        <button type='submit'>Register Admin</button>
      </form>
    </div>
  );
}

export default AdminRegister;
