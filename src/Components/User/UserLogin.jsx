import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./UserLogin.css";

const UserLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:8080/api/login/user", {
        email,
        password,
      });

      if (res.data && res.data["jwt-token"]) {
        localStorage.setItem("token", res.data["jwt-token"]);
        navigate("/userhome");
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="premium-login-wrapper">

      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Welcome Back 👋</h1>
        <p>Login to access exclusive deals and faster checkout.</p>

        <img
          src="https://cdn-icons-png.flaticon.com/512/706/706830.png"
          alt="love"
          className="hero-img"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <h2 className="signin-title">Sign In</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="pwd-box">
            <input
              type={showPwd ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span className="toggle-pwd" onClick={() => setShowPwd(!showPwd)}>
              {showPwd ? "Hide" : "Show"}
            </span>
          </div>

          <button type="submit" className="signin-btn">Sign In</button>
        </form>

        <div className="or">OR</div>

        <button className="google-btn">Continue with Google</button>

        <p className="signup-text">
          New user? <Link to="/userregister">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
