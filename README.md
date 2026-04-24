# OCITEN REFILL INK - React E-Commerce Website

A modern React-based e-commerce website for OCITEN REFILL INK, a printer refill ink company. Built with Vite and React Router for fast performance and smooth navigation.

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        # Navigation header with company branding
│   ├── Footer.jsx        # Footer with contact info and links
│   └── ProductCard.jsx   # Reusable product card component
├── pages/
│   ├── Home.jsx          # Home page with hero section and features
│   ├── Products.jsx      # Products listing page
│   ├── About.jsx         # Company information page
│   ├── Contact.jsx       # Contact form page
│   └── NotFound.jsx      # 404 error page
├── styles/
│   ├── Header.css        # Header styles
│   ├── Footer.css        # Footer styles
│   ├── ProductCard.css   # Product card styles
│   ├── Home.css          # Home page styles
│   ├── Products.css      # Products page styles
│   ├── About.css         # About page styles
│   ├── Contact.css       # Contact page styles
│   └── NotFound.css      # 404 page styles
├── App.jsx               # Main app component with routing
├── App.css               # Global app styles
├── index.css             # Global styles
└── main.jsx              # React DOM root
```

## Features

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Navigation**: Easy-to-navigate menu with links to all pages
- **Product Showcase**: Display printer refill ink products with images and pricing
- **Contact Form**: Functional contact form for customer inquiries
- **Company Information**: About page with company mission and values
- **Hero Section**: Attractive landing page with call-to-action buttons
- **Feature Cards**: Highlight company benefits (quality, price, support, etc.)

## Pages

1. **Home** (`/`)
   - Hero section with company description
   - Features section highlighting key benefits
   - Link to products page

2. **Products** (`/products`)
   - Grid display of all products
   - Product cards with images, descriptions, and prices
   - Filter buttons for product categories
   - Add to cart functionality (ready to implement)

3. **About** (`/about`)
   - Company history and mission
   - Core values
   - Statistics about the company

4. **Contact** (`/contact`)
   - Functional contact form
   - Company contact information
   - Address and business hours

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool and dev server
- **React Router v6**: Client-side routing
- **CSS3**: Styling with modern CSS features

## Customization

### Changing Company Information
- Update company name and contact details in Footer.jsx
- Modify the logo image URL in Header.jsx
- Edit company description in Home.jsx

### Adding Real Images
Replace placeholder images from `https://via.placeholder.com` with real product images:
- Product images in Products.jsx
- Feature images in Home.jsx
- Logo in Header.jsx

Example:
```jsx
// Instead of:
<img src="https://via.placeholder.com/200?text=Black+Ink" alt="Black Ink" />

// Use your actual image URL:
<img src="/images/black-ink.jpg" alt="Black Ink" />
```

### Updating Products
Edit the products array in Products.jsx:
```jsx
const products = [
  {
    id: 1,
    name: 'Your Product Name',
    brand: 'Brand',
    description: 'Product description',
    price: 9.99,
    image: '/path/to/image.jpg'
  },
  // Add more products...
];
```

### Color Scheme
The main colors used in the project are:
- Primary: `#667eea` (Purple/Blue)
- Secondary: `#764ba2` (Dark Purple)
- Dark: `#2c3e50`
- Light: `#f8f9fa`

To change the color scheme, update the color values in all CSS files in the `styles/` directory.

### Adding New Pages
1. Create a new component in `src/pages/`
2. Create corresponding CSS file in `src/styles/`
3. Add a new Route in App.jsx:
   ```jsx
   <Route path="/your-page" element={<YourPage />} />
   ```
4. Add navigation link in Header.jsx

## Future Enhancements

- Shopping cart functionality
- Product search and advanced filtering
- User authentication and accounts
- Order management system
- Payment integration
- Product reviews and ratings
- Blog section
- Newsletter signup
- Email notifications

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - OCITEN REFILL INK

## Contact

- **Email**: info@ocitenrefillInk.com
- **Phone**: +1 (555) 123-4567
- **Address**: 123 Ink Street, Tech City, TC 12345

## Notes

- All product images are currently using placeholder URLs. Replace them with real product images.
- The contact form currently logs data to the console. Implement backend integration for actual email functionality.
- Cart functionality is a button placeholder and needs backend integration.
