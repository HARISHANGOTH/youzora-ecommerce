import React, { useState } from 'react';
import AxiosInstance from '../AxiosInstance';
import AdminHeader from '../Admin/AdminHeader';

const CategoryRegister = () => {
  const [categoryName, setCategoryName] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!categoryName.trim()) {
      setError('Category name cannot be blank');
      return;
    }

    try {
      const response = await AxiosInstance.post('/admin/category', { categoryName });
      console.log('Category created:', response.data);
      alert("Category Added");
      setCategoryName('');

     
    } catch (error) {
      console.error('Error creating category:', error.response?.data || error.message);
      if (error.response && error.response.data && error.response.data.categoryName) {
        setError(`Error: ${error.response.data.categoryName}`);
      } else {
        setError('Failed to create category. Please try again later.');
      }
    }
  };

  return (
    <div>
      <AdminHeader/>
      <h2>Category Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          placeholder="Enter category name"
        />
        <button type="submit">Create Category</button>
      </form>
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default CategoryRegister;
