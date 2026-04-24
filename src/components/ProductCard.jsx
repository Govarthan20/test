import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import '../styles/ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-brand">{product.brand}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="price">₹{product.price}</span>
          <Link
            to="/contact"
            className="contact-button"
          >
            <Send size={16} strokeWidth={2.5} />
            Contact to Order
          </Link>
        </div>
      </div>
    </div>
  );
}
