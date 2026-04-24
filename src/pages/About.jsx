import { motion } from 'framer-motion';
import { Factory, Car, Printer } from 'lucide-react';
import '../styles/Home.css'; // Reuse Home CSS for bento layout
import '../styles/About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>Legacy of Excellence</h1>
        <p>Premium Solutions in Colors, Coatings & Inks Since 1971</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Journey</h2>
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
                <p>
                  Our vision started with providing the best quality and uniqueness.
                  Initial manufacturing focused on high-performance French wood polish,
                  automobile under-chassis paints, enamel paints, and specialized insulation
                  coatings for Electricity Transformers.
                </p>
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
                <p>
                  We expanded into the automobile detailing industry, specializing in paint protection
                  and correction products. During this phase, we established ourselves as a trusted
                  contract manufacturer for innovative startups and established brands.
                </p>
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
                <p>
                  Entering a new era, we launched our OEM Inkjet Inks. Our unique formulation is
                  perfectly compatible with Epson, HP, Canon, and Brother printers, bringing industrial-grade
                  quality to everyday printing.
                </p>
              </div>
              <div className="bento-bg-gradient yellow-bg-gradient"></div>
              <div className="bento-watermark">25</div>
            </motion.div>
          </div>
        </section>

        <section className="about-section">
          <h2>The Ociten Edge</h2>
          <div className="values-list">
            <li>
              <strong>Clog-Free Technology</strong>
              Zero residue in print nozzles ensures consistent, trouble-free printing and long machine life.
            </li>
            <li>
              <strong>VOC-Free Safety</strong>
              Our inks use no harmful solvents (VOCs), making them safe for cartridges and the environment.
            </li>
            <li>
              <strong>Vibrant Originality</strong>
              Engineered for color vibrancy that feels original from the first drop to the very last.
            </li>
            <li>
              <strong>Rub & Water Resistance</strong>
              Superior stability ensures prints won't wipe off, even when subjected to rub tests or accidental wetting.
            </li>
            <li>
              <strong>Deep Penetration</strong>
              Proper penetration into paper sheets avoids soaking while ensuring crisp, professional output.
            </li>
            <li>
              <strong>Cartridge Longevity</strong>
              Safe formulations that actively extend the life of your printer's expensive cartridges.
            </li>
          </div>
        </section>

        <section className="about-stats">
          <div className="stat">
            <h3>50+</h3>
            <p>Years of Expertise</p>
          </div>
          <div className="stat">
            <h3>100%</h3>
            <p>OEM Compatible</p>
          </div>
          <div className="stat">
            <h3>Zero</h3>
            <p>VOC Solvents</p>
          </div>
          <div className="stat">
            <h3>Premium</h3>
            <p>Quality Guarantee</p>
          </div>
        </section>
      </div>
    </div>
  );
}

