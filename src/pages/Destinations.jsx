import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import useTours from "../hooks/useTours";
import TourCard from "../components/TourCard";

function Destinations() {
  const tours = useTours();

  const inputRef = useRef();

  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="container mt-4">
      <h2>Destinations</h2>

      <p>City Search: {city}</p>

      <input
        ref={inputRef}
        className="form-control"
        placeholder="Search Destination"
      />

      <button
        onClick={focusInput}
        className="btn btn-success mt-2"
      >
        Focus Input
      </button>

      <hr />

      {tours.map((tour) => (
        <TourCard
          key={tour.id}
          id={tour.id}
          name={tour.name}
          email={tour.email}
        />
      ))}
    </div>
  );
}

export default Destinations;