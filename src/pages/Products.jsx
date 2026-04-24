import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import '../styles/Products.css';


export default function Products() {
  const [filter, setFilter] = useState('All');

  const products = [
    // Epson Compatible
    { id: 1, name: 'ORI - E / 003(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-003(C).png' },
    { id: 2, name: 'ORI - E / 003(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-003(M).png' },
    { id: 3, name: 'ORI - E / 003(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-003(Y).png' },
    { id: 4, name: 'ORI - E / 003(B)', brand: 'Compatible with Epson', description: 'Premium compatible Black ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-003(B).png' },
    { id: 5, name: 'ORI - E / 008(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-008(C).png' },
    { id: 6, name: 'ORI - E / 008(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-008(M).png' },
    { id: 7, name: 'ORI - E / 008(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-008(Y).png' },
    { id: 8, name: 'ORI - E / 673(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-673(C).png' },
    { id: 9, name: 'ORI - E / 673(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-673(M).png' },
    { id: 10, name: 'ORI - E / 673(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-673(Y).png' },
    { id: 11, name: 'ORI - E / 3Y1/2/3/4(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-3Y1-2-3-4(C).png' },
    { id: 12, name: 'ORI - E / 3Y1/2/3/4(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-3Y1-2-3-4(M).png' },
    { id: 13, name: 'ORI - E / 3Y1/2/3/4(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-3Y1-2-3-4(Y).png' },
    { id: 14, name: 'ORI - E / 664(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-664(C).png' },
    { id: 15, name: 'ORI - E / 664(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-664(M).png' },
    { id: 16, name: 'ORI - E / 664(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-664(Y).png' },
    { id: 17, name: 'ORI - E / 774(C)', brand: 'Compatible with Epson', description: 'Premium compatible Cyan ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-774(C).png' },
    { id: 18, name: 'ORI - E / 774(M)', brand: 'Compatible with Epson', description: 'Premium compatible Magenta ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-774(M).png' },
    { id: 19, name: 'ORI - E / 774(Y)', brand: 'Compatible with Epson', description: 'Premium compatible Yellow ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-774(Y).png' },
    { id: 20, name: 'ORI - E / 774(B)', brand: 'Compatible with Epson', description: 'Premium compatible Black ink for Epson printers.', price: 400, image: '/Product_Images/ORI-E-774(B).png' },

    // HP Compatible
    { id: 21, name: 'ORI - H / 51(C)', brand: 'Compatible with HP', description: 'Premium compatible Cyan ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-51(C).png' },
    { id: 22, name: 'ORI - H / 51(M)', brand: 'Compatible with HP', description: 'Premium compatible Magenta ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-51(M).png' },
    { id: 23, name: 'ORI - H / 51(Y)', brand: 'Compatible with HP', description: 'Premium compatible Yellow ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-51(Y).png' },
    { id: 24, name: 'ORI - H / 52(C)', brand: 'Compatible with HP', description: 'Premium compatible Cyan ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-52(C).png' },
    { id: 25, name: 'ORI - H / 52(M)', brand: 'Compatible with HP', description: 'Premium compatible Magenta ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-52(M).png' },
    { id: 26, name: 'ORI - H / 52(Y)', brand: 'Compatible with HP', description: 'Premium compatible Yellow ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-52(Y).png' },
    { id: 27, name: 'ORI - H / 53(B)', brand: 'Compatible with HP', description: 'Premium compatible Black ink for HP printers.', price: 400, image: '/Product_Images/ORI-H-53(B).png' },

    // Canon Compatible
    { id: 28, name: 'ORI - CNG / 71(C)', brand: 'Compatible with Canon', description: 'Premium compatible Cyan ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-71(C).png' },
    { id: 29, name: 'ORI - CNG / 71(M)', brand: 'Compatible with Canon', description: 'Premium compatible Magenta ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-71(M).png' },
    { id: 30, name: 'ORI - CNG / 71(Y)', brand: 'Compatible with Canon', description: 'Premium compatible Yellow ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-71(Y).png' },
    { id: 31, name: 'ORI - CNG / 76(C)', brand: 'Compatible with Canon', description: 'Premium compatible Cyan ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-76(C).png' },
    { id: 32, name: 'ORI - CNG / 76(M)', brand: 'Compatible with Canon', description: 'Premium compatible Magenta ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-76(M).png' },
    { id: 33, name: 'ORI - CNG / 76(Y)', brand: 'Compatible with Canon', description: 'Premium compatible Yellow ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-76(Y).png' },
    { id: 34, name: 'ORI - CNG / 70(C)', brand: 'Compatible with Canon', description: 'Premium compatible Cyan ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-70(C).png' },
    { id: 35, name: 'ORI - CNG / 70(M)', brand: 'Compatible with Canon', description: 'Premium compatible Magenta ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-70(M).png' },
    { id: 36, name: 'ORI - CNG / 70(Y)', brand: 'Compatible with Canon', description: 'Premium compatible Yellow ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-70(Y).png' },
    { id: 37, name: 'ORI - CNG P / 790(B)', brand: 'Compatible with Canon', description: 'Premium compatible Black ink for Canon printers.', price: 400, image: '/Product_Images/ORI-CNG-790(B).png' },

    // Brother Compatible
    { id: 38, name: 'ORI - B / 60(C)', brand: 'Compatible with Brother', description: 'Premium compatible Cyan ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-60(C).png' },
    { id: 39, name: 'ORI - B / 60(M)', brand: 'Compatible with Brother', description: 'Premium compatible Magenta ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-60(M).png' },
    { id: 40, name: 'ORI - B / 60(Y)', brand: 'Compatible with Brother', description: 'Premium compatible Yellow ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-60(Y).png' },
    { id: 41, name: 'ORI - B / 5000(C)', brand: 'Compatible with Brother', description: 'Premium compatible Cyan ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-5000(C).png' },
    { id: 42, name: 'ORI - B / 5000(M)', brand: 'Compatible with Brother', description: 'Premium compatible Magenta ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-5000(M).png' },
    { id: 43, name: 'ORI - B / 5000(Y)', brand: 'Compatible with Brother', description: 'Premium compatible Yellow ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-5000(Y).png' },
    { id: 44, name: 'ORI - B / 6000 (B)', brand: 'Compatible with Brother', description: 'Premium compatible Black ink for Brother printers.', price: 400, image: '/Product_Images/ORI-B-6000(B).png' }
  ];

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(product => product.brand.includes(filter));

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Browse our wide selection of high-quality printer refill inks</p>
      </div>

      <div className="filters">
        <button
          className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
          onClick={() => setFilter('All')}
        >
          All Products
        </button>
        <button
          className={`filter-btn ${filter === 'HP' ? 'active' : ''}`}
          onClick={() => setFilter('HP')}
        >
          HP Compatible
        </button>
        <button
          className={`filter-btn ${filter === 'Canon' ? 'active' : ''}`}
          onClick={() => setFilter('Canon')}
        >
          Canon Compatible
        </button>
        <button
          className={`filter-btn ${filter === 'Epson' ? 'active' : ''}`}
          onClick={() => setFilter('Epson')}
        >
          Epson Compatible
        </button>
        <button
          className={`filter-btn ${filter === 'Brother' ? 'active' : ''}`}
          onClick={() => setFilter('Brother')}
        >
          Brother Compatible
        </button>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found for this category.</p>
        )}
      </div>
    </div>
  );
}
