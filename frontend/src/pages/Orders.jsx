import { useState, useEffect } from 'react';
import client from '../api';

export default function Orders() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orderData, setOrderData] = useState({ customer_id: '', product_id: '', quantity: '' });

  useEffect(() => {
    // Fetch both to populate the dropdowns
    client.get('/customers/').then(res => setCustomers(res.data));
    client.get('/products/').then(res => setProducts(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/orders/', orderData);
      alert("Order placed successfully! Stock has been reduced.");
      setOrderData({ customer_id: '', product_id: '', quantity: '' });
    } catch (error) {
      // This will catch the 400 error from FastAPI if stock is insufficient
      alert(error.response?.data?.detail || "Error placing order.");
    }
  };

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <h2>Create Order</h2>
          <p className="section-subtitle">Select a customer, product, and quantity to place an order quickly.</p>
        </div>
        <span className="status-pill">{customers.length} customers • {products.length} products</span>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <select
          className="input-field"
          value={orderData.customer_id}
          onChange={(e) => setOrderData({ ...orderData, customer_id: e.target.value })}
          required
        >
          <option value="">Select a Customer</option>
          {customers.map(c => (
            <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
          ))}
        </select>

        <select
          className="input-field"
          value={orderData.product_id}
          onChange={(e) => setOrderData({ ...orderData, product_id: e.target.value })}
          required
        >
          <option value="">Select a Product</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name} - {p.stock} in stock</option>
          ))}
        </select>

        <input
          className="input-field"
          type="number"
          placeholder="Quantity"
          value={orderData.quantity}
          onChange={(e) => setOrderData({ ...orderData, quantity: e.target.value })}
          required
          min="1"
        />

        <button className="button" type="submit">Place Order</button>
      </form>
    </div>
  );
}