import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Travel Booking
        </Link>

        <div>
          <Link className="btn btn-outline-light m-1" to="/">
            Home
          </Link>

          <Link className="btn btn-outline-light m-1" to="/destinations">
            Destinations
          </Link>

          <Link className="btn btn-outline-light m-1" to="/services">
            Services
          </Link>

          <Link className="btn btn-outline-light m-1" to="/booking">
            Booking
          </Link>

          <Link className="btn btn-outline-light m-1" to="/contact">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;