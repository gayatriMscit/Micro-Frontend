import React, { useState, useEffect } from 'react'

const ProductList = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 900))
      
      const mockProducts = [
        { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299.99, stock: 45, status: 'active' },
        { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 29.99, stock: 120, status: 'active' },
        { id: 3, name: 'Office Chair', category: 'Furniture', price: 249.99, stock: 15, status: 'active' },
        { id: 4, name: 'Standing Desk', category: 'Furniture', price: 599.99, stock: 8, status: 'pending' },
        { id: 5, name: 'USB-C Hub', category: 'Electronics', price: 49.99, stock: 0, status: 'inactive' },
        { id: 6, name: 'Monitor 27"', category: 'Electronics', price: 399.99, stock: 32, status: 'active' },
        { id: 7, name: 'Keyboard Mechanical', category: 'Electronics', price: 89.99, stock: 67, status: 'active' },
        { id: 8, name: 'Desk Lamp', category: 'Furniture', price: 34.99, stock: 25, status: 'active' },
        { id: 9, name: 'Webcam HD', category: 'Electronics', price: 79.99, stock: 18, status: 'pending' },
        { id: 10, name: 'Headphones', category: 'Electronics', price: 149.99, stock: 41, status: 'active' }
      ]
      
      setProducts(mockProducts)
      setLoading(false)
    }

    fetchProducts()
  }, [])

  if (loading) {
    return <div className="loading">Loading products...</div>
  }

  return (
    <div className="product-list">
      <h3>Products</h3>
      <p>View and manage product inventory</p>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>${product.price.toFixed(2)}</td>
              <td>
                <span style={{ color: product.stock === 0 ? '#dc2626' : product.stock < 20 ? '#f59e0b' : '#059669' }}>
                  {product.stock}
                </span>
              </td>
              <td>
                <span className={`status-badge ${product.status}`}>
                  {product.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p>
          <strong>Total Products:</strong> {products.length} | 
          <strong> Low Stock:</strong> {products.filter(p => p.stock > 0 && p.stock < 20).length} | 
          <strong> Out of Stock:</strong> {products.filter(p => p.stock === 0).length}
        </p>
      </div>
    </div>
  )
}

export default ProductList
