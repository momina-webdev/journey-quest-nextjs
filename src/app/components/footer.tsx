'use client'
import { useRouter } from "next/navigation";
import styles from "../styles/footer.module.css";

const Footer = () => {
  const router = useRouter();
  return (
    <div className={styles.footer}>
      <footer className={styles.footerContent}>
        <div className={styles.subscribeSection}>
          <h2 className={styles.subscribeHeading}>
            Subscribe and get exclusive <span className={styles.highlight}>deals & offer</span>
          </h2>
          <form className={styles.subscribeForm}>
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.input}
            />
            <button type="submit" className={styles.subscribeButton}>
              Subscribe
            </button>
          </form>
        </div>
        <div className={styles.footerNav}>
          <div className={styles.column}>
            <h3 className={styles.columnHeading}>Journey Quest</h3>
            <p className={styles.description}>
              Book your trip in minutes, get full control for much longer.
            </p>
            <div className={styles.socialIcons}>
              <span className={styles.icon}>🔗</span>
              <span className={styles.icon}>🐦</span>
              <span className={styles.icon}>📸</span>
            </div>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnHeading}>Company</h4>
            <ul className={styles.linkList}>
              <li>About</li>
              <li>Careers</li>
              <li>Logistics</li>
              <li>Privacy & Policy</li>
            </ul>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnHeading}>Contact</h4>
            <ul className={styles.linkList}>
              <li>Help/FAQ</li>
              <li>Press</li>
              <li>Affiliates</li>
            </ul>
          </div>
          <div className={styles.column}>
            <h4 className={styles.columnHeading}>More</h4>
            <ul className={styles.linkList}>
              <li>Press Centre</li>
              <li>Our Blog</li>
              <li>Low Fare Tips</li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>Copyright, Trabook 2022. All rights reserved. Terms & Conditions</p>
        </div>
      </footer>
    </div>
  );
};
export default Footer;