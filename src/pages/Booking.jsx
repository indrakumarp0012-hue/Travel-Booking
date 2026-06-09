import { useState } from "react";

function Booking() {
  const [name, setName] = useState("");
  const [bookings, setBookings] = useState([]);

  const addBooking = () => {
    if (name === "") {
      alert("Name Required");
      return;
    }

    const booking = {
      id: Date.now(),
      name,
    };

    setBookings([...bookings, booking]);

    setName("");
  };

  const deleteBooking = (id) => {
    setBookings(
      bookings.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="container mt-4">
      <h2>Booking Page</h2>

      <input
        className="form-control"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        placeholder="Enter Name"
      />

      <button
        className="btn btn-success mt-2"
        onClick={addBooking}
      >
        Add Booking
      </button>

      {bookings.map((item) => (
        <div key={item.id}>
          <h5>{item.name}</h5>

          <button
            className="btn btn-danger"
            onClick={() =>
              deleteBooking(item.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Booking;