import { useNavigate, useParams } from "react-router-dom";

import Button from "./Button";

import styles from "./Place.module.css";
import { useEffect } from "react";
import usePlace from "../context/hooks/usePlace";
import { formatDate } from "../utils/formatDate";
import Spinner from "./Spinner";

export default function Place() {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const { currentPlace, getPlace, isPlacesLoading } = usePlace();

  useEffect(
    function () {
      getPlace(placeId);
    },
    [placeId, getPlace],
  );

  const { placeName, placeCity, country, description, date } = currentPlace;
  if (isPlacesLoading) return <Spinner />;
  return (
    <div className={styles.place}>
      <div className={styles.placeDetails}>
        <h6>{placeCity}</h6>
        <h3>
          {placeName} in {country}
        </h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.row}>
        <h6>Visited this great place on </h6>
        <p>{formatDate(date || null)}</p>
      </div>

      <div className={styles.placeDetails}>
        <a
          href={`https://en.wikipedia.org/wiki/${placeName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {placeName} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        <Button category="back" onClick={() => navigate(-1)}>
          back
        </Button>
      </div>
    </div>
  );
}
