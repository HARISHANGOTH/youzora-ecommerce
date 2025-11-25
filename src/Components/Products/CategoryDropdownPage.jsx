import React, { useState, useEffect } from 'react';
import AxiosInstance from '../AxiosInstance';

const CategoryDropdownPage = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(''); 
  const [error, setError] = useState('');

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
          sortBy: 'categoryName',
          sortOrder: 'asc',
        },
      });
  
      
      const formattedCategories = response.data.content.map(category => ({
        categoryId: category.categoryId,
        categoryName: category.categoryName,
      }));
  
      setCategories(formattedCategories);
      setError('');
    } catch (error) {
      console.error('Error fetching categories:', error.response?.data || error.message);
      setError('Failed to fetch categories. Please try again later.');
    }
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  return (
    <div className="category-dropdown-container">
      <h2>Select Category</h2>
      {error && <p className="error-message">{error}</p>}
      <select
        value={selectedCategory}
        onChange={handleCategoryChange} 
        required
      >
        <option value="">Select category...</option>
        {categories.map((category) => (
          <option key={category.categoryId} value={category.categoryId}>
            {category.categoryName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryDropdownPage;
