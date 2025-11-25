import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './Cart.css'; 
import UserHeader from '../User/UserHeader';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState(null); 
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCartDetails = async () => {
      const storedEmail = localStorage.getItem('userEmail');
      const storedCartId = localStorage.getItem('cartId');

      if (!storedEmail || !storedCartId) {
        return; 
      }

      setLoading(true);

      try {
        const response = await axios.get(`http://localhost:8080/api/public/users/${storedEmail}/carts/${storedCartId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setCart(response.data); 
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(error.message);
      }
    };

    fetchCartDetails();
  }, []);
  const handleOrder = () => {
    navigate('/orderpayment'); 
  };
  

  return (
    <div className="cart-container">
      <div className='flipcart'>
        <UserHeader/>
      </div>
      <h2 className="cart-header">Cart Details</h2>

      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {cart && (
        <div >
          <div className="cart-head">
          <p><strong>Cart ID:</strong> {cart.cartId}</p>
          <p><strong>Total Price:</strong> Rs {cart.totalPrice.toFixed(2)}</p>
          </div>

          <div className="cart-summary">
           
            <ul className="product-list">
            <h3>Products in Cart:</h3>
              {cart.products.map(product => (
                <li key={product.productId} className="product-item">
                   <img
              src={product.imageUrl} 
              alt={product.productName}
              className="product-image"
              onError={(e) => {
                e.target.onerror = null;
               
              }}
            />
                  <div className="product-details">
                    <p className="product-name">{product.productName}</p>
                    <p className="product-description">{product.description}</p>
                    <p className="product-price">Price: Rs{product.price.toFixed(2)} </p>
                  </div>
                 
                </li>
                
              ))}
               <button type='submit' onClick={handleOrder} className='order-button'>Order</button>
                       
              
            </ul>

           
          </div>

          

         


          
        </div>
      )}
    </div>
  );
};

export default Cart;
