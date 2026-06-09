import { useParams } from "react-router-dom";

function DestinationDetails() {
  const { id } = useParams();

  return (
    <div className="container mt-4">
      <h2>Destination Details</h2>

      <h3>Destination ID: {id}</h3>
    </div>
  );
}

export default DestinationDetails;