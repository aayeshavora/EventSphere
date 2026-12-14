
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h3 className="brand-name">✿ EventSphere</h3>
            <p>Beautiful Weddings. Lasting Memories.</p>
            <p>Making every celebration unforgettable.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/services">Our Services</Link>
              <Link to="/themes">Wedding Themes</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div className="col-md-4">
            <h5>Get In Touch</h5>
            <p>✉ eventsphere@gmail.com</p>
            <p>☎ +91 99204 81476</p>
            <p>📍 India</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        © 2026 Eterna Events. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
