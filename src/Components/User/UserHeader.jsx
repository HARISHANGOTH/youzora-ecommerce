import React from 'react'
import { Link } from 'react-router-dom';
import SearchBar from '../Products/SearchBar';


const UserHeader = () => {
    return (
        <header className='header'>
          <div className='header-logo'>
            ANGOTH
           
          </div>
          <SearchBar/>
          <div className='nav-links'>
          <Link to="/UserHome">Home</Link>
            <Link to="/userprofile">Profile</Link>
            <Link to="/cart" >Cart</Link>
            <Link to="/order" >Orders</Link>
            <Link to="/adminlogout">Logout</Link>
          </div>
        </header>
      );
    };
export default UserHeader