import { useState, useEffect } from 'react';
import client from '../api';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchCustomers = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await client.get('/customers/');
      setCustomers(response.data);
    } catch (err) {
      setError('Unable to load customers. Please check the backend connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 1. Fetch customers when the page loads
  useEffect(() => {
    fetchCustomers();
  }, []);

  // 2. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await client.post('/customers/', formData);
      alert("Customer added successfully!");
      setFormData({ name: '', email: '' }); // Clear form
      fetchCustomers(); // Refresh the list
    } catch (error) {
      alert(error.response?.data?.detail || "Error adding customer. Please ensure the email is unique.");
    }
  };

  return (
    <div className="panel">
      <div className="section-header">
        <div>
          <h2>Customers</h2>
          <p className="section-subtitle">Add and review customers so orders are always linked to the right contact.</p>
        </div>
        <span className="status-pill">{customers.length} customers</span>
      </div>

      {error && <div className="status-banner error-banner">{error}</div>}

      <form onSubmit={handleSubmit} className="form-grid">
        <input
          className="input-field"
          type="text"
          placeholder="Customer Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          className="input-field"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <button className="button" type="submit">Add Customer</button>
      </form>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {customers.length > 0 ? (
              customers.map(customer => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="empty-row" colSpan="2">No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}