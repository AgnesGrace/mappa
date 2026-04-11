import { useState } from "react";
import styles from "./Login.module.css";
import Navigation from "../components/Navigation";

export default function Login() {
  const [email, setEmail] = useState("bob@example.com");
  const [password, setPassword] = useState("bobson");

  return (
    <main className={styles.loginMain}>
      <Navigation />
      <form className={styles.form}>
        <div className={styles.formHeader}>
          <img src="logo.png" alt="Mappa logo" />
          <h1>Welcome to Mappa!</h1>
        </div>
        <div className={styles.formRow}>
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className={styles.formRow}>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <div>
          <button>Login</button>
        </div>
      </form>
    </main>
  );
}
