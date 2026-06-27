// C:\Users\aaron\OneDrive\Desktop\Kriworthwork\frontend\src\components\Footer.jsx
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Smooth scroll for anchor links
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">Krisworth <span>Growth Solutions</span></div>
            <p>Advisory and digital tools helping Nigerian MSMEs, with a focus on women-led businesses, access the structure, compliance, and funding they deserve.</p>
            <p className="footer-tagline">Structure. Scale. Succeed.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Capacity Building</Link></li>
              <li><Link to="/services">Compliance Advisory</Link></li>
              <li><Link to="/services">Bookkeeping Tool</Link></li>
              <li><Link to="/services">Financial Statements</Link></li>
              <li><Link to="/services">Credit Checker</Link></li>
              <li><Link to="/services">Grant Portal</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/toolkits">Loan Readiness Portal</Link></li>
              <li><Link to="/toolkits">Grant Portal</Link></li>
              <li><Link to="/toolkits">Bookkeeping Tool</Link></li>
              <li><Link to="/toolkits">Financial Builder</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#programme" onClick={(e) => handleSmoothScroll(e, '#programme')}>Free Programme</a></li>
              <li><Link to="/services">Business Plan Pack</Link></li>
              <li><Link to="/services">Loan Ready Toolkit</Link></li>
              <li><a href="mailto:krisworthgrowthsolutions@gmail.com">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} Krisworth Growth Solutions. All rights reserved.</p>
          <div className="tagline">Structure. Scale. Succeed.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;