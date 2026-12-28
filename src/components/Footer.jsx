import { Link } from "react-router-dom";
import "../styles/footer.css";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__topline">
        <p>Reusable by design.</p>
        <span>Jute tote bags / Varanasi, India</span>
      </div>
      <div className="container">
        <div className="row">
          <div className="footer-col">
            <h4>Global Production<br />& Distribution LLP</h4>
            <p className="footer-blurb">Eco-friendly jute totes for gifting, work and everyday carry. Custom and bulk orders welcome.</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h4>Useful links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Catalogue</Link></li>
              <li><Link to="/terms">Terms &amp; conditions</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
          </nav>
          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li><a href="tel:+919289798062">+91-92897-98062</a></li>
              <li><a href="tel:+918796376681">+91-87963-76681</a></li>
              <li><Link to="/contact">Send an enquiry</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span suppressHydrationWarning>{`© ${year} Global Production and Distribution LLP`}</span>
        <span>Made to be carried.</span>
      </div>
    </footer>
  );
};

export default Footer;
