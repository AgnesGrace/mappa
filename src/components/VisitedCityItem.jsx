import styles from "./VisitedCityItem.module.css";

export default function VisitedCityItem({ place }) {
  return (
    <li className={styles.placeItem}>
      <span>{place.placeCity} </span>
      <span>{place.country}</span>
    </li>
  );
}
