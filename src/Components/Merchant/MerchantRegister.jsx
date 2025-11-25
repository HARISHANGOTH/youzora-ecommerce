import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../User/UserRegister.css';
import Header from '../User/Header';

const MerchantRegister = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [street, setStreet] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [pincode, setPincode] = useState("");
  
  const navigate = useNavigate();

  const merchantRegister = (e) => {
    e.preventDefault();

    const merchant = {
      firstName,
      lastName,
      email,
      mobileNumber,
      password,
      merchant: true
      // , 
      // address: {
      //   street,
      //   buildingName,
      //   city,
      //   state,
      //   country,
      //   pincode
      // }
    };

    axios.post('http://localhost:8080/api/register', merchant)
      .then(response => {
        console.log(response.data);
        alert("Merchant Registred Successfully ");
        navigate("/merchantlogin");
      })
      .catch(error => {
        console.error("Error while Registering User", error);
        alert("Something Went Wrong");
      });
  };

  return (
    <div>
      <Header />
      <div className="register-form-container">
        <h1>Merchant Register</h1>
        <form onSubmit={merchantRegister} className="register-form">
          <label>First Name:</label>
          <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          
          <label>Last Name:</label>
          <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          
          <label>Email:</label>
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
          
          <label>Mobile Number:</label>
          <input type="text" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
          
          <label>Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          {/* <h1>Address</h1>
          <label>Street:</label>
          <input type="text" value={street} onChange={(e) => setStreet(e.target.value)} />
          
          <label>Building Name:</label>
          <input type="text" value={buildingName} onChange={(e) => setBuildingName(e.target.value)} />
          
          <label>City:</label>
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
          
          <label>State:</label>
          <input type="text" value={state} onChange={(e) => setState(e.target.value)} />
          
          <label>Country:</label>
          <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} />
          
          <label>Pincode:</label>
          <input type="text" value={pincode} onChange={(e) => setPincode(e.target.value)} /> */}
          
          <input type="submit" value="Submit" />
        </form>
      </div>
    </div>
  );
};

export default MerchantRegister;
