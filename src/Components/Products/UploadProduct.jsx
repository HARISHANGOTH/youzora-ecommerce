import React, { useState, useEffect } from 'react';
import AxiosInstance from '../AxiosInstance';
import { useNavigate } from 'react-router-dom';
import './UploadProduct.css'; 
import MerchantHeader from '../Merchant/MerchantHeader';

const UploadProduct = () => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0.0);
  const [discount, setDiscount] = useState(0.0);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found. Please log in.');
        
        return;
      }

      const response = await AxiosInstance.get('/public/categories', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          pageNumber: 0,
          pageSize: 20,
          sortBy: 'categoryName',
          sortOrder: 'asc',
        },
      });

      setCategories(response.data.content || []);
      setError('');
    } catch (error) {
      console.error('Error fetching categories:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        setError('Unauthorized access. Please log in again.');
        
      } else {
        setError('Failed to fetch categories. Please try again later.');
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('No token found. Please log in.');
        
        return;
      }

      const productData = {
        productName,
        description,
        quantity,
        price,
        discount,
        imageUrl, 
      };

      const response = await AxiosInstance.post(`/public/categories/${selectedCategory}/product`, productData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log('Product added:', response.data);
      setSuccessMessage('Product added successfully!');
      setError('');
     
      setProductName('');
      setDescription('');
      setQuantity(0);
      setPrice(0.0);
      setDiscount(0.0);
      setSelectedCategory('');
      setImageUrl('');
    } catch (error) {
      console.error('Error adding product:', error.response?.data || error.message);
      setError(error.response?.data?.message || 'Failed to add product. Please try again later.');
      setSuccessMessage('');
    }
  };

  return (
    <div>
      <MerchantHeader/>
    <div className="upload-product-container">
      <h2>Upload Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name:</label>
          <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Description:</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Quantity:</label>
          <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.valueAsNumber)} required />
        </div>
        <div className="form-group">
          <label>Price:</label>
          <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.valueAsNumber)} required />
        </div>
        <div className="form-group">
          <label>Discount (%):</label>
          <input type="number" step="0.01" value={discount} onChange={(e) => setDiscount(e.target.valueAsNumber)} required />
        </div>
        <div className="form-group">
          <label>Image URL:</label>
          <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Select Category:</label>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} required>
            <option value="">Select category...</option>
            {categories.map((category) => (
              <option key={category.categoryId} value={category.categoryId}>
                {category.categoryName}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Upload Product</button>
      </form>
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
    </div>
  );
};

export default UploadProduct;
