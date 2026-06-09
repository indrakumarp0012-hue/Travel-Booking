import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="container mt-4">
      <h2>Services</h2>

      <Link
        className="btn btn-primary m-2"
        to="flights"
      >
        Flights
      </Link>

      <Link
        className="btn btn-primary m-2"
        to="hotels"
      >
        Hotels
      </Link>

      <Outlet />
    </div>
  );
}

export default Services;