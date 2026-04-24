import { Link } from 'react-router-dom';
import { Droplet, ShieldCheck, Sparkles, Palette, Waves, Layers, Factory, Car, Printer } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h2>OCITEN REFILL INK</h2>
          <p>Premium Printer Refill Ink Solutions for Your Business</p>
          <Link to="/products" className="cta-button">Shop Now</Link>
        </div>
        <img
          src="/hero-bg.jpg.png"
          alt="OCITEN REFILL INK"
          className="hero-image"
        />
      </section>

      {/* Our Journey Section */}
      <section className="journey">
        <div className="section-header">
          <h2>Our Journey</h2>
          <p>Over 50 years of excellence in colors and coatings.</p>
        </div>

        <div className="bento-journey">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bento-card card-tall cyan-theme"
          >
            <div className="bento-icon">
              <Factory size={36} />
            </div>
            <div className="bento-content">
              <div className="bento-year">1971</div>
              <h3>Inception</h3>
              <p>Started with a vision of quality and uniqueness. Manufacturing French wood polish, automobile paints, and electrical insulation coatings.</p>
              <div className="bento-tag cyan-tag">Key Clients: ICF, TNEB</div>
            </div>
            <div className="bento-bg-gradient cyan-bg-gradient"></div>
            <div className="bento-watermark">71</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bento-card card-wide magenta-theme"
          >
            <div className="bento-icon">
              <Car size={32} />
            </div>
            <div className="bento-content">
              <div className="bento-year">2019</div>
              <h3>Detailing Innovation</h3>
              <p>Expanded into automobile detailing products for paint protection and correction, serving as an OEM for leading brands.</p>
              <div className="bento-tag magenta-tag">Brands: Cmax, Meliace</div>
            </div>
            <div className="bento-bg-gradient magenta-bg-gradient"></div>
            <div className="bento-watermark">19</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bento-card card-wide yellow-theme"
          >
            <div className="bento-icon">
              <Printer size={32} />
            </div>
            <div className="bento-content">
              <div className="bento-year">2025</div>
              <h3>Inkjet Excellence</h3>
              <p>Launched premium OEM Inkjet Inks, compatible with Epson, HP, Canon, and Brother printers.</p>
            </div>
            <div className="bento-bg-gradient yellow-bg-gradient"></div>
            <div className="bento-watermark">25</div>
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="section-header">
          <h2>Ink Performance Tests</h2>
          <p>Witness the power of Ociten Ink in action.</p>
        </div>
        <div className="video-grid">
          <div className="video-container">
            <video controls preload="metadata" className="promo-video">
              <source src="/videos/rub-test.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <h3>RUB Test on Photo Sheet</h3>
          </div>
          <div className="video-container">
            <video controls preload="metadata" className="promo-video">
              <source src="/videos/water-test.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <h3>Water Resistant Test</h3>
          </div>
          <div className="video-container">
            <video controls preload="metadata" className="promo-video">
              <source src="/videos/opacity-test.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <h3>Opacity Test (A4 Sheet)</h3>
          </div>
        </div>
      </section>

      {/* Ink Advantages Section */}
      <section className="features">
        <div className="section-header">
          <h2>Advantage of Our Ink</h2>
          <p>Why Ociten is the preferred choice for professionals.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Droplet size={36} strokeWidth={2} />
            </div>
            <h3>Clog Free Performance</h3>
            <p>Offers zero residue in the print nozzle, ensuring a smooth printing experience every time.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ShieldCheck size={36} strokeWidth={2} />
            </div>
            <h3>Safe & VOC-Free</h3>
            <p>No harmful solvents (VOCs) used. Safe for cartridges and extends printer longevity.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Sparkles size={36} strokeWidth={2} />
            </div>
            <h3>Exceptional Vibrancy</h3>
            <p>Feel the originality of pictures from the first drop until the very last drop of ink.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Palette size={36} strokeWidth={2} />
            </div>
            <h3>Color Stability</h3>
            <p>Ink won't wipe off during rub tests on photo sheets, maintaining print integrity.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Waves size={36} strokeWidth={2} />
            </div>
            <h3>Water Resistant</h3>
            <p>Offers stability for your prints, ensuring they won't wipe off even if they accidentally get wet.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Layers size={36} strokeWidth={2} />
            </div>
            <h3>Optimal Penetration</h3>
            <p>Better transformation to paper with proper penetration, avoiding soaking of photo sheets.</p>
          </div>
        </div>
      </section>

      <section className="popular-products">
        <h2>Our Top Solutions</h2>
        <Link to="/products" className="view-all-link">Explore Products →</Link>
      </section>
    </div>
  );
}

