"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../styles/login.module.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react"; // Import Lottie animation

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false); // State to show animation

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset error
    setError("");
    setIsLoading(true);

    // Simulated API call for authentication
    setTimeout(() => {
      if (email === "momina@gmail.com" && password === "123") {
        localStorage.setItem("isAuthenticated", "true"); // Set login status
        setIsLoading(false);
        setShowAnimation(true); // Show animation
        setTimeout(() => {
          router.push("/dashboard"); // Redirect to dashboard after 3 seconds
        }, 3000);
      } else {
        setIsLoading(false);
        setError("Invalid email or password"); // Show error message
      }
    }, 2000);
  };

  return (<><div className="container">
    <div className={showAnimation ? styles.animationPage : styles.page}>
      {showAnimation ? ( // Show animation if admin
        <div className={styles.animationContainer}>
          <h1 className={styles.animationText}>Welcome Admin!</h1>
          <DotLottieReact
            src="https://lottie.host/e3fb5704-0d8f-43bf-8f8b-67df6735e1a6/cSmd7IuJfe.lottie" // Updated animation with pet colors
            loop
            autoplay
          />
        </div>
      ) : (
        <>
          <div className={styles.overlay}></div> {/* Background overlay */}
          <div className={styles.container}>
            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>
              Please log in to access your dashboard.
            </p>
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={styles.input}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.label}>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className={styles.input}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : "Sign In"}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
    </div></>
  );
};

export default Login;
