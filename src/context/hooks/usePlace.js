import { useContext } from "react";
import { PlacesContext } from "../PlacesContext";

export default function usePlace() {
  const placesValues = useContext(PlacesContext);
  if (placesValues === undefined)
    throw new Error("Trying to use PlaceContext in a wrong place");
  return placesValues;
}
