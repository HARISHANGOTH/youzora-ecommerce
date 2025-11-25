import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import defaultImage from './images/default-image.jpg';
import Header from '../User/Header';
import UserHeader from '../User/UserHeader';

const CategoryProducts = () => {
  const [products, setProducts] = useState([]);
  const { categoryId } = useParams();
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(6);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState('');

  useEffect(() => {
    fetchProducts();
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setAuthToken(storedToken);
      setIsLoggedIn(true);
    }
  }, [categoryId, pageNumber]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/products/categories/${categoryId}/products?pageNumber=${pageNumber}&pageSize=${pageSize}`);
      if (response.data && Array.isArray(response.data.content)) {
        setProducts(response.data.content);
        setTotalPages(response.data.totalPages);
      } else {
        console.error('Invalid API response format:', response.data);
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    }
  };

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

  const getFirstNWords = (str, n) => {
    const words = str.split(' ');
    if (words.length <= n) {
      return str;
    }
    return words.slice(0, n).join(' ') + '...';
  };

  const handlePreviousPage = () => {
    if (pageNumber > 0) {
      setPageNumber(pageNumber - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < totalPages - 1) {
      setPageNumber(pageNumber + 1);
    }
  };

  return (
    <div className="category-products">
      {isLoggedIn ? <UserHeader /> : <Header />}
      <h2>Products</h2>
      <div className="products-container">
        {products.map((product) => (
          <div key={product.productId} className="product-item">
            <img
              src={product.imageUrl || defaultImage}
              alt={product.productName}
              className="product-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = defaultImage;
              }}
            />
            <p>{getFirstNWords(product.productName, 10)}</p>
            <p>Rs {product.price}</p>
            <p>{getFirstNWords(product.description, 10)}</p>
            <button onClick={() => addToCart(product.productId)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <div className="pagination-controls">
        <button onClick={handlePreviousPage} disabled={pageNumber === 0}>
          Previous
        </button>
        <span>
          Page {pageNumber + 1} of {totalPages}
        </span>
        <button onClick={handleNextPage} disabled={pageNumber >= totalPages - 1}>
          Next
        </button>
      </div>
    </div>
  );
};

export default CategoryProducts;
