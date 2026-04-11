import PlacesAside from "../components/PlacesAside";
import { Map } from "../components/Map";

import styles from "./MappaLayout.module.css";

export default function MappaLayout() {
  return (
    <div className={styles.mappa}>
      <Map />
      <PlacesAside />
    </div>
  );
}
