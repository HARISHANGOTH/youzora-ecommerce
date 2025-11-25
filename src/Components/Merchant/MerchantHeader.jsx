import React from 'react'
import { Link } from 'react-router-dom';

const MerchantHeader = () => {
    return (
        <header className='header'>
          <div className='header-logo'>
            ANGOTH
           
          </div>
          <div className='search-bar'>
            <input type="text" placeholder='Search For Products, mobile and many more' />
            <button>Search</button>
          </div>
          <div className='nav-links'>
          <Link to="/merchantHome">Home</Link>
            <Link to="/merchantprofile">Profile</Link>
            
            <Link to="/adminlogout">Logout</Link>
          </div>
        </header>
      );
    };

export default MerchantHeader