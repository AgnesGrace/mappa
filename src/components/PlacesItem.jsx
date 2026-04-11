import { Link } from "react-router-dom";

import styles from "./PlacesItem.module.css";
import usePlace from "../context/hooks/usePlace";

export default function PlaceItem({ place }) {
  const { currentPlace } = usePlace();

  const { position, id, placeName } = place;
  return (
    <li>
      <Link
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
        className={`${styles.placeItem} ${currentPlace.id === id ? styles["placeItem--active"] : ""}`}
      >
        <h3 className={styles.name}>{placeName}</h3>
        <button className={styles.deleteBtn}>&times;</button>
      </Link>
    </li>
  );
}
