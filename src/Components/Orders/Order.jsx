import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserHeader from '../User/UserHeader';
import './Order.css';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const email = localStorage.getItem('userEmail');
        const token = localStorage.getItem('token');

        if (!email || !token) {
          throw new Error('User email or token not found in local storage');
        }

        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };

        const response = await axios.get(`http://localhost:8080/api/public/users/${email}/orders`, config);
        setOrders(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="order-container">
      <UserHeader/>
      <div className="order-header">
        <h2>Orders</h2>
      </div>
      {orders.map(order => (
        <div key={order.orderId} className="order-card">
          <h3><strong>Order ID: </strong>{order.orderId}</h3>
          <p><strong>Order Date: </strong>{order.orderDate}</p>
          <p><strong>Payment Method:</strong> {order.payment.paymentMethod}</p>
          <p><strong>Total Amount: Rs</strong> {order.totalAmount.toFixed(2)}</p>
          <p><strong>Order Status:</strong> {order.orderStatus}</p> <br />
          <h2><strong>Order Items:</strong></h2>
          <ul className="order-items">
            {order.orderItems.map(item => (
              <li key={item.orderItemId} className="order-item">
                <p><strong>Product:</strong> {item.product.productName}</p>
                <p><strong>Description:</strong> {item.product.description}</p>
                <p><strong>Quantity: </strong>{item.quantity}</p>
                <p><strong>Price: Rs</strong> {item.product.price.toFixed(2)}</p>
                <p><strong>Discount:</strong> {item.discount}%</p>
                <p><strong>Special Price: Rs </strong>{item.product.specialPrice.toFixed(2)}</p>
                <img src={item.product.imageUrl} alt={item.product.productName} style={{ width: '100px', height: '100px' }} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Order;
