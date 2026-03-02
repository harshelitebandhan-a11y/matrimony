import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import styles from "./Footer.module.css";
import logo from "../../assets/sangam-logo.png";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        {/* Brand Section */}
        <div className={styles.brand}>
          <div className={styles.logoWrap}>
            <img src={logo} alt="Sangam Vivah Logo" />
            <span>Sangam Vivah</span>
          </div>
          <p>
            Connecting hearts and families across the world with trust,
            tradition and technology.
          </p>

          {/* Social Links */}
          <div className={styles.socials}>
            <a 
              href="https://www.facebook.com/sangamvivah" 
              target="_blank" 
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a 
              href="https://www.instagram.com/sangamvivah.in" 
              target="_blank" 
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a 
              href="https://www.linkedin.com/company/sangamvivah-in/" 
              target="_blank" 
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Company */}
        <div className={styles.col}>
          <h4>Company</h4>
          <Link to="/register">Register Free</Link>
          <Link to="/login">Login</Link>
          <Link to="/terms-and-conditions">Terms & Conditions</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>


      <div className={styles.col}>
          <h4>Office Location</h4>
         <span>A-4,LGF, near Vardhman Mall, Sector 19B, Nanda Enclave, Sector 19, Dwarka, Delhi, 110075</span>
        </div>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Sangam Vivah. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}