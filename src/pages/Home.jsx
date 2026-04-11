import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import Navigation from "../components/Navigation";

export default function Home() {
  return (
    <main className={styles.home}>
      <Navigation />

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.tagline}>Track your movement</p>

          <h1>
            You move through the world.
            <br />
            <span>Mapper remembers every step.</span>
          </h1>

          <h2>
            A living map of everywhere you’ve been, from daily routines to
            unforgettable journeys. See your story unfold, one place at a time.
          </h2>

          <div className={styles.actions}>
            <Link to="mappa" className="cta">
              Explore
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
