import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import "./Header.css";

const Header = () => {
  const { store } = useParams();
  const [merchant, setMerchant] = useState(null);

  useEffect(() => {
    const currentStore = store || localStorage.getItem("currentStore") || "anha";
    localStorage.setItem("currentStore", currentStore);

    axios
      .get(`http://localhost:8080/api/store/home?store=${currentStore}`)
      .then((res) => setMerchant(res.data.merchant))
      .catch((err) => console.log(err));
  }, [store]);

  return (
    <>
      {/* Top Banner */}
      <div className="top-banner">
        Welcome to {merchant?.businessName?.toUpperCase()}
      </div>

      {/* Header */}
      <header className="header-container">

        {/* LEFT — BUSINESS NAME */}
        <div className="header-left">
          <h1 className="store-name">
            {(merchant?.businessName || "STORE").toUpperCase()}
          </h1>
        </div>

        {/* CENTER — SEARCH BOX */}
        <div className="header-center">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for products..."
              className="search-input"
            />
            <button className="search-btn">
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>

        {/* RIGHT — NAV ICONS */}
        <div className="header-right">
          <Link to="/userlogin" className="header-link">
            <span className="icon">👤</span> Account
          </Link>
          <Link to="/wishlist" className="header-link">
            <span className="icon">❤️</span> Wishlist
          </Link>
          <Link to="/cart" className="header-link">
            <span className="icon">🛒</span> Cart
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
