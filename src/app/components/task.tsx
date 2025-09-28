'use client'
import styles from "../styles/task.module.css";
const Task = () => {

    return (
        <div className={styles.container}>
            <div className={styles.main}>
                <h2 className={styles.heading}>
                    Things you need to <span className={styles.highlight}>do</span>
                </h2>
                <p className={styles.subheading}>
                    We ensure that you’ll embark on a perfectly planned, safe vacation at a price you can afford.
                </p>
                <div className={styles.cards}>
                    <div className={styles.card}>
                        <div className={styles.icon}>
                            📝 {/* Icon placeholder - replace with your icon */}
                        </div>
                        <h3 className={styles.cardTitle}>Sign Up</h3>
                        <p className={styles.cardDescription}>
                            Complete all of the work associated with planning and processing.
                        </p>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.icon}>
                            💰 {/* Icon placeholder - replace with your icon */}
                        </div>
                        <h3 className={styles.cardTitle}>Worth of Money</h3>
                        <p className={styles.cardDescription}>
                            After successful access, then book from exclusive deals & pricing.
                        </p>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.icon}>
                            ✈️ {/* Icon placeholder - replace with your icon */}
                        </div>
                        <h3 className={styles.cardTitle}>Exciting Travel</h3>
                        <p className={styles.cardDescription}>
                            Start and explore a wide range of exciting travel experiences.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )

}
export default Task;
