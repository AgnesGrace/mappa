import { NavLink } from "react-router-dom";
import styles from "./MappaNav.module.css";

export default function MappaNav() {
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <NavLink to="visited-cities">Visited Cities</NavLink>
        </li>
        <li>
          <NavLink to="places">Places</NavLink>
        </li>
      </ul>
    </nav>
  );
}
