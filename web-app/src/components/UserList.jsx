import React, { useState, useEffect } from 'react'

const UserList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchUsers = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active', joinDate: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'active', joinDate: '2024-01-20' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'inactive', joinDate: '2024-02-01' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', status: 'active', joinDate: '2024-02-10' },
        { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', status: 'pending', joinDate: '2024-02-15' },
        { id: 6, name: 'Diana Prince', email: 'diana@example.com', status: 'active', joinDate: '2024-02-20' },
        { id: 7, name: 'Edward Norton', email: 'edward@example.com', status: 'inactive', joinDate: '2024-03-01' },
        { id: 8, name: 'Fiona Green', email: 'fiona@example.com', status: 'active', joinDate: '2024-03-05' }
      ]
      
      setUsers(mockUsers)
      setLoading(false)
    }

    fetchUsers()
  }, [])

  if (loading) {
    return <div className="loading">Loading users...</div>
  }

  return (
    <div className="user-list">
      <h3>Users</h3>
      <p>Manage and view all registered users</p>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Join Date</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`status-badge ${user.status}`}>
                  {user.status}
                </span>
              </td>
              <td>{user.joinDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserList
