import { BrowserRouter as Router, NavLink, Routes, Route, Navigate } from 'react-router-dom';
import Products from './pages/Products';
import Customers from './pages/Customers';
import Orders from './pages/Orders';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">Inventory System</div>
          <nav className="nav-links">
            <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Products</NavLink>
            <NavLink to="/customers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Customers</NavLink>
            <NavLink to="/orders" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Orders</NavLink>
          </nav>
        </header>

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate replace to="/products" />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
            <Route
              path="*"
              element={
                <div className="message-card">
                  <h2>Page not found</h2>
                  <p>Select a section from the menu to continue.</p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;