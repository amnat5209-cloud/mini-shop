import { Link, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./MainLayout.css";

export default function MainLayout() {
  const location = useLocation();
  const { state } = useCart();

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-brand">
            <Link to="/" className="brand-link">
              <span className="brand-icon">🛍️</span>
              <span className="brand-text">Mini Shop</span>
            </Link>
          </div>
          
          <div className="nav-menu">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              หน้าแรก
            </Link>
            <Link 
              to="/products" 
              className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
            >
              สินค้า
            </Link>
          </div>

          <div className="nav-actions">
            <Link to="/cart" className="cart-btn">
              <span className="cart-icon">🛒</span>
              {state.itemCount > 0 && (
                <span className="cart-count">{state.itemCount}</span>
              )}
            </Link>
          </div>
        </div>
      </nav>
      
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Mini Shop</h4>
              <p>ร้านค้าออนไลน์ที่คุณไว้วางใจ</p>
            </div>
            <div className="footer-section">
              <h4>ติดต่อเรา</h4>
              <p>📧 info@minishop.com</p>
              <p>📞 02-123-4567</p>
            </div>
            <div className="footer-section">
              <h4>ติดตามเรา</h4>
              <div className="social-links">
                <a href="#" className="social-link">📘 Facebook</a>
                <a href="#" className="social-link">📷 Instagram</a>
                <a href="#" className="social-link">🐦 Twitter</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Mini Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
