import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AdminHeader.css'; 

const AdminHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="admin-header">
      <div className="header-logo">
       
        <h1>ANGOTH</h1>
      </div>
      <nav className="header-nav">
        <ul>
          <li>
            <Link to="/adminhome">Home</Link>
          </li>
          <li>
            <Link to="/adminprofile">Profile</Link>
          </li>
          <li>
            <Link to="/adminlogout">Logout</Link>
            
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default AdminHeader;
