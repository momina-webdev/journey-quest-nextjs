"use client";
import { useRouter } from "next/navigation";
import styles from "../styles/sideBar.module.css";

const Sidebar = () => {
  const router = useRouter();

  return (
    <div className={styles.sidebar}>
      <h3 className={styles.logo}>Dashboard</h3>
      <nav className={styles.nav}>
        <button
          className={styles.navButton}
          onClick={() => router.push("/packages")}
        >
          <span className={styles.icon}>🎒</span> Packages
        </button>
        <button
          className={styles.navButton}
          onClick={() => router.push("/dashboard")}
        >
          <span className={styles.icon}>📋</span> Booking
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
