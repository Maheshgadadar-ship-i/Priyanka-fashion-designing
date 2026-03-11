import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__glow"></div>
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand-section">
            <Link to="/" className="footer__brand">
              <span className="footer__logo-icon">✦</span>
              <div>
                <span className="footer__brand-name">Priyanka</span>
                <span className="footer__brand-tagline">Fashion Designing</span>
              </div>
            </Link>
            <p className="footer__desc">
              Where your fashion dreams come to life. Premium bespoke fashion
              designing for every occasion — by Priyanka Fashion Designing.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social-link" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="footer__social-link" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className="footer__social-link" aria-label="Facebook"><FiFacebook /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__section">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              <li><Link to="/" className="footer__link">Home</Link></li>
              <li><Link to="/gallery" className="footer__link">Gallery</Link></li>
              <li><Link to="/request" className="footer__link">Design Request</Link></li>
              <li><Link to="/track" className="footer__link">Track Order</Link></li>
              <li><Link to="/dashboard" className="footer__link">Owner Panel</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer__section">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__list">
              <li><span className="footer__link">Bridal Wear</span></li>
              <li><span className="footer__link">Evening Gowns</span></li>
              <li><span className="footer__link">Traditional Outfits</span></li>
              <li><span className="footer__link">Custom Tailoring</span></li>
              <li><span className="footer__link">Alterations</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__section">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <FiMapPin className="footer__contact-icon" />
                <span>123 Fashion Street, Mumbai, India</span>
              </li>
              <li className="footer__contact-item">
                <FiPhone className="footer__contact-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li className="footer__contact-item">
                <FiMail className="footer__contact-icon" />
                <span>hello@elitecouture.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Priyanka Fashion Designing. All rights reserved. Crafted with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
