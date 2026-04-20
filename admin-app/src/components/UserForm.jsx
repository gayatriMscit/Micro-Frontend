import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const UserForm = () => {
  const { isAuthenticated } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
    status: 'active',
    joinDate: new Date().toISOString().split('T')[0]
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
    console.log('Creating user:', formData)
    
    setMessage('User created successfully!')
    setFormData({
      name: '',
      email: '',
      role: 'user',
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0]
    })
    
    setTimeout(() => setMessage(''), 3000)
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-status">
        <h3>Authentication Required</h3>
        <p>Please log in to access user management</p>
      </div>
    )
  }

  return (
    <div className="user-form">
      <h3>Add New User</h3>
      <p>Create a new user account in the system</p>
      
      {message && <div className="success-message">{message}</div>}
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label htmlFor="name">Full Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email Address:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="role">Role:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="moderator">Moderator</option>
            <option value="admin">Administrator</option>
          </select>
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
        
        <div className="form-group">
          <label htmlFor="joinDate">Join Date:</label>
          <input
            type="date"
            id="joinDate"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setFormData({
            name: '',
            email: '',
            role: 'user',
            status: 'active',
            joinDate: new Date().toISOString().split('T')[0]
          })}>
            Clear
          </button>
          <button type="submit" className="btn btn-primary">Create User</button>
        </div>
      </form>
    </div>
  )
}

export default UserForm
