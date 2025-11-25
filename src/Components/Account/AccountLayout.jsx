import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './Account.css';

export default function AccountLayout() {
  return (
    <div className="account-wrap">
      <aside className="account-nav">
        <div className="account-user">
          <strong>{localStorage.getItem('userEmail') || 'User'}</strong>
        </div>
        <ul>
          <li><Link to="personal">Personal Information</Link></li>
          <li><Link to="orders">My Orders</Link></li>
          <li><Link to="addresses">My Addresses</Link></li>
          <li><Link to="wishlist">My Wishlist</Link></li>
          <li><button onClick={() => { localStorage.removeItem('token'); window.location = '/'; }}>Log Out</button></li>
        </ul>
      </aside>

      <main className="account-main">
        <Outlet />
      </main>
    </div>
  );
}
