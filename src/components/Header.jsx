import { Link } from 'react-router-dom';
import '../styles/Header.css';
import logo from '../assets/logo.png';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <img
            src={logo}
            alt="OCITEN REFILL INK Logo"
            className="logo"
          /><sup>®</sup>
          <h1 className="company-name">OCITEN REFILL INK <sup>®</sup></h1>
        </div>
        <nav className="navbar">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
