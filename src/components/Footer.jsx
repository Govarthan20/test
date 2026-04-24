import { Link } from 'react-router-dom';
import '../styles/Footer.css';
import whatsappIcon from '../assets/whatsapp-bg.svg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>OCITEN REFILL INK provides high-quality printer refill ink solutions for businesses and individuals.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>Email: ocitenrefillink@gmail.com</p>
          <div className="contact-row">
            <span style={{ fontWeight: 'bold', color: '#ffffff' }}>Sales & Bulk: +91 9952976898</span>
            <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-icon" />
          </div>
          <div className="contact-row" style={{ marginTop: '0.25rem', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: 'bold', color: '#ffffff' }}>Business enquiry: +919500066481, +919884509566</span>
          </div>
          <p>Address: Old No. 470, New No. 700, SBS OFFICE SPACE, Annasalai, Nandanam, Chennai - 600035</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} OCITEN REFILL INK. All rights reserved.</p>
      </div>
    </footer>
  );
}
