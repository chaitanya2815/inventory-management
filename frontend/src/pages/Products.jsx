import { useState, useEffect } from 'react';
import client from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', sku: '', price: '', stock: '' });

  // 1. Fetch products when the page loads
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await client.get('/products/');
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // 2. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/products/', formData);
      alert("Product added successfully!");
      setFormData({ name: '', sku: '', price: '', stock: '' }); // Clear form
      fetchProducts(); // Refresh the list
    } catch (error) {
      const message = error.response?.data?.detail || "Error adding product. Check if SKU is unique.";
      alert(message);
    }
  };

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <h2>Products</h2>
          <p className="section-subtitle">Add new inventory items and monitor product stock levels.</p>
        </div>
        <span className="status-pill">{products.length} products</span>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <input
          className="input-field"
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          className="input-field"
          type="text"
          placeholder="SKU"
          value={formData.sku}
          onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
          required
        />
        <input
          className="input-field"
          type="number"
          step="0.01"
          placeholder="Price"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
        <input
          className="input-field"
          type="number"
          placeholder="Stock"
          value={formData.stock}
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          required
        />
        <button className="button" type="submit">Add Product</button>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map(product => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>${product.price.toFixed(2)}</td>
                  <td>{product.stock}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="empty-row" colSpan="4">No products available yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}