import { useEffect, useState, createContext, useCallback } from "react";
import { tempPlaces } from "../data/places";

const PlacesContext = createContext();
const BASEURL = "http://localhost:3001";

function PlacesProvider({ children }) {
  const [places, setPlaces] = useState(tempPlaces);
  const [isPlacesLoading, setIsPlacesLoading] = useState(false);
  const [isErrorMsg, setIsErrorMsg] = useState("");
  const [currentPlace, setCurrentPlace] = useState({});

  useEffect(function () {
    async function getPlaces() {
      try {
        setIsPlacesLoading(true);
        const res = await fetch(`${BASEURL}/places`);
        if (!res.ok) throw new Error();
        const data = await res.json();

        setPlaces((prevPlaces) =>
          data.length > 0 ? [...data] : [...prevPlaces],
        );
      } catch (error) {
        setIsErrorMsg(error.message);
      } finally {
        setIsPlacesLoading(false);
      }
    }
    getPlaces();
  }, []);

  const getPlace = useCallback(async (placeId) => {
    try {
      setIsPlacesLoading(true);
      const res = await fetch(`${BASEURL}/places/${placeId}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCurrentPlace(data);
    } catch (error) {
      setIsErrorMsg(error.message);
    } finally {
      setIsPlacesLoading(false);
    }
  }, []);

  return (
    <PlacesContext.Provider
      value={{
        places,
        isPlacesLoading,
        isErrorMsg,
        getPlace,
        currentPlace,
      }}
    >
      {children}
    </PlacesContext.Provider>
  );
}

export { PlacesProvider, PlacesContext };
