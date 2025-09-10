import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

function UserDashboard() {
  const [balance, setBalance] = useState(localStorage.getItem("balance") || 0);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get("/bookings").then((res) => setBookings(res.data));
  }, []);

  return (
    <div>
      <h2>User Dashboard</h2>
      <p>Balance: ₹{balance}</p>
      <Link to="/trips">Book a Trip</Link>

      <h3>My Bookings</h3>
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>
            {b.trip.from} → {b.trip.to} (₹{b.trip.price})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserDashboard;
