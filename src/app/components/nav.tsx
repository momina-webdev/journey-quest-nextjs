'use client';
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "../styles/nav.module.css";

const Navbar = () => {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    setIsAdmin(isAuthenticated === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAdmin(false);
    router.push("/");
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => router.push("/")}>
        Journey Quest
      </div>
      <nav className={styles.nav}>
        <a href="/" className={styles.navLink}>Home</a>
        <a href="#" className={styles.navLink}>About</a>
        <a href="#" className={styles.navLink}>Packages</a>
        <a href="#" className={styles.navLink}>Tour</a>
        {isAdmin && <a href="/dashboard" className={styles.navLink}>Dashboard</a>}
        {!isAdmin && <a href="/signin" className={styles.navLink}>Sign In</a>}
      </nav>
      <div className={styles.btn}>
        {!isAdmin ? (
          <button onClick={() => router.push("/booking")} className={styles.actionButton}>
            Book Now
          </button>
        ) : (
          <button onClick={handleLogout} className={styles.actionButton}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
