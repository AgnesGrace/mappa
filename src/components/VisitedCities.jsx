import styles from "./VisitedCities.module.css";
import VisitedCityItem from "./VisitedCityItem";
import Spinner from "./Spinner";
import usePlace from "../context/hooks/usePlace";

export default function VisitedCities() {
  const { places, isPlacesLoading, isErrorMsg } = usePlace();
  if (isPlacesLoading) return <Spinner />;
  return (
    <ul className={styles.visitedCities}>
      {places.map((place) => (
        <VisitedCityItem key={place.id} place={place} />
      ))}
    </ul>
  );
}
