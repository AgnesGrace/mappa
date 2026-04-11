import Spinner from "./Spinner";
import MappaMessage from "./MappaMessage";

import styles from "./PlacesList.module.css";
import PlaceItem from "./PlacesItem";
import usePlace from "../context/hooks/usePlace";

export default function PlacesList() {
  const { places, isPlacesLoading, isErrorMsg } = usePlace();

  if (isPlacesLoading) return <Spinner />;

  return (
    <ul className={styles.placesList}>
      {places.map((place) => (
        <PlaceItem place={place} key={place.id} />
      ))}
    </ul>
  );
}
