import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import UserHeader from '../User/UserHeader';
import Header from '../User/Header';
import './SearchBarProducts.css';

const SearchBarProducts = () => {
  const { keyword } = useParams();
  const [searchResults, setSearchResults] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState('');

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setAuthToken(storedToken);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/products/keyword/${keyword}`);
        if (response.data && response.data.content) {
          setSearchResults(response.data.content);
        } else {
          setSearchResults([]);
          console.error('Invalid API response format:', response.data);
        }
      } catch (error) {
        console.error('Error fetching search results:', error);
        setSearchResults([]);
      }
    };

    fetchSearchResults();
  }, [keyword]);


  const addToCart = (productId) => {
    const cartId = localStorage.getItem('cartId');
    if (isLoggedIn && cartId) {
      axios
        .post(
          `http://localhost:8080/api/public/carts/${cartId}/products/${productId}/quantity/1`,
          {},
          {
            headers: { Authorization: `Bearer ${authToken}` },
          }
        )
        .then((response) => {
          console.log('Item added to cart:', response.data);
          alert('Item Added to Cart Successfully');
        })
        .catch((error) => {
          console.error('Error adding item to cart:', error);
        });
    } else {
      alert('Please log in to add items to your cart.');
    }
  };

  return (
    <div>
      {isLoggedIn ? <UserHeader /> : <Header />}
      <div className="search-results">
        {searchResults.length > 0 ? (
          searchResults.map(product => (
            <div key={product.productId} className="search-result-item">
              <img
                src={product.imageUrl}
                alt={product.productName}
                style={{ width: '100px', height: '100px' }}
              />
              <div>
                <p>{product.productName}</p>
                <p>Rs {product.price}</p>
                <p>{product.description}</p>
                <button onClick={() => addToCart(product.productId)}>Add to Cart</button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found for the keyword "{keyword}".</p>
        )}
      </div>
    </div>
  );
};

export default SearchBarProducts;
