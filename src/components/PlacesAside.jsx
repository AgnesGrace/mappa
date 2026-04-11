import { Outlet } from "react-router-dom";

import styles from "./PlacesAside.module.css";
import MappaNav from "./MappaNav";

export default function PlacesAside() {
  return (
    <div className={styles.aside}>
      <MappaNav />
      <Outlet />
    </div>
  );
}
