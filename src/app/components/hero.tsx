'use client'
import { useRouter } from "next/navigation";
import styles from "../styles/hero.module.css";
import Navbar from './nav';
import Image from 'next/image';
import hero from '../assests/images/tourist-with-thumb-up__1_-removebg 1.png';

const Hero = () => {
  const router = useRouter();
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Navbar />
        <main className={styles.main}>
          <div className={styles.textSection}>
            <h1>
              Get started your excited <span className={styles.highlight}>journey</span> with us.
            </h1>
            <p className={styles.description}>
              A Team of experienced tourism professionals will provide you with the best advice and tips for your desire place.
            </p>
            <button onClick={() => router.push("/contact")}>Discover Now</button>
          </div>
          <div className={styles.imageSection}>
            <Image
              src={hero}
              alt="hero"
              width={450}
              height={550}
              className={styles.image}
            />
          </div>

        </main>
      </div>
    </div>
  );

}
export default Hero;
