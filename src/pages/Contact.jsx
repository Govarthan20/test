import { useState } from 'react';
import '../styles/Contact.css';
import whatsappIcon from '../assets/whatsapp-bg.svg';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page" >
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Get in touch with us today!</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>Old No. 470, New No. 700, SBS OFFICE SPACE</p>
            <p>Annasalai, Nandanam, Chennai - 600035</p>
            <p>India</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <div className="contact-row">
              <span>Sales & Bulk: +91 9952976898</span>
              <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-icon" />
            </div>
            <div className="contact-row" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
              <span>Business enquiry: +919500066481, +919884509566</span>
            </div>
            <p>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
            <p>Sat - Sun: 10:00 AM - 4:00 PM EST</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>ocitenrefillink@gmail.com</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="How can we help?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message here..."
              rows="5"
            />
          </div>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div >
  );
}
