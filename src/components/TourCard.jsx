import { Link } from "react-router-dom";

function TourCard({ id, name, email }) {
  return (
    <div className="card p-3 mb-3">
      <h4>{name}</h4>
      <p>{email}</p>

      <Link
        to={`/destination/${id}`}
        className="btn btn-primary"
      >
        View Details
      </Link>
    </div>
  );
}

export default TourCard;