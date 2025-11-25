import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../User/UserRegister.css';
import Header from './Header';
import axios from 'axios';

const UserRegister = () => {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    mobileNumber: '',
    email: '',
    password: '',
    street: '',
    buildingName: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUserData({ ...userData, [id]: value });
  };

  const registerUser = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/register', userData)
      .then(response => {
        console.log(response.data);
        alert('User Registered Successfully');
        navigate('/userlogin');
      })
      .catch(error => {
        console.error('Error While Registering User: ', error);
        alert('Something Went Wrong');
      });
  };

  const renderStepOne = () => (
    <div>
      <label htmlFor="firstName">First Name:</label>
      <input
        type="text"
        id="firstName"
        value={userData.firstName}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="lastName">Last Name:</label>
      <input
        type="text"
        id="lastName"
        value={userData.lastName}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="mobileNumber">Mobile Number:</label>
      <input
        type="text"
        id="mobileNumber"
        value={userData.mobileNumber}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="email">Email:</label>
      <input
        type="email"
        id="email"
        value={userData.email}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="password">Password:</label>
      <input
        type="password"
        id="password"
        value={userData.password}
        onChange={handleChange}
      />
      <br />

      <button type="button" onClick={() => setStep(2)}>Next</button>
    </div>
  );

  const renderStepTwo = () => (
    <div>
      <h3>Address</h3>

      <label htmlFor="street">Street:</label>
      <input
        type="text"
        id="street"
        value={userData.street}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="buildingName">Building Name:</label>
      <input
        type="text"
        id="buildingName"
        value={userData.buildingName}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="city">City:</label>
      <input
        type="text"
        id="city"
        value={userData.city}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="state">State:</label>
      <input
        type="text"
        id="state"
        value={userData.state}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="country">Country:</label>
      <input
        type="text"
        id="country"
        value={userData.country}
        onChange={handleChange}
      />
      <br />

      <label htmlFor="pincode">Pincode:</label>
      <input
        type="text"
        id="pincode"
        value={userData.pincode}
        onChange={handleChange}
      />
      <br />

      <button type="button" onClick={() => setStep(1)}>Previous</button>
      <button type="submit">Register</button>
    </div>
  );

  return (
    <div>
      <Header />
      <div className="register-form-container">
        <h2>User Register</h2>
        <form onSubmit={registerUser} className="register-form">
          {step === 1 ? renderStepOne() : renderStepTwo()}
        </form>
        <Link to="/userlogin">Already a User? Login Here</Link>
      </div>
    </div>
  );
};

export default UserRegister;
