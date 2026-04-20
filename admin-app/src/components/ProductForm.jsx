import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const ProductForm = () => {
  const { isAuthenticated } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
    description: '',
    status: 'active'
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simulate API call
    console.log('Creating product:', formData)
    
    setMessage('Product created successfully!')
    setFormData({
      name: '',
      category: 'Electronics',
      price: '',
      stock: '',
      description: '',
      status: 'active'
    })
    
    setTimeout(() => setMessage(''), 3000)
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-status">
        <h3>Authentication Required</h3>
        <p>Please log in to access product management</p>
      </div>
    )
  }

  return (
    <div className="product-form">
      <h3>Add New Product</h3>
      <p>Add a new product to the inventory system</p>
      
      {message && <div className="success-message">{message}</div>}
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label htmlFor="name">Product Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
            <option value="Sports">Sports</option>
            <option value="Other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="price">Price ($):</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter price"
            step="0.01"
            min="0"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="stock">Stock Quantity:</label>
          <input
            type="number"
            id="stock"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Enter stock quantity"
            min="0"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setFormData({
            name: '',
            category: 'Electronics',
            price: '',
            stock: '',
            description: '',
            status: 'active'
          })}>
            Clear
          </button>
          <button type="submit" className="btn btn-primary">Create Product</button>
        </div>
      </form>
    </div>
  )
}

export default ProductForm
