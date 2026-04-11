import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MappaLayout from "./pages/MappaLayout";
import PlacesList from "./components/PlacesList";
import Place from "./components/Place";
import VisitedCities from "./components/VisitedCities";
import { PlacesProvider } from "./context/PlacesContext";

function App() {
  return (
    <PlacesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="mappa" element={<MappaLayout />}>
            <Route index element={<Navigate replace to="places" />} />
            <Route path="places" element={<PlacesList />} />
            <Route path="visited-cities" element={<VisitedCities />} />
            <Route path="places/:placeId" element={<Place />} />
          </Route>
          <Route path="*" element={<p>page not found</p>} />
        </Routes>
      </BrowserRouter>
    </PlacesProvider>
  );
}

export default App;
