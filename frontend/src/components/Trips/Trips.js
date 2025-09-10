import React, { useEffect, useState } from "react";
import API from "../../api";

function Trips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    API.get("/trips").then((res) => setTrips(res.data));
  }, []);

  const book = async (id) => {
    try {
      const res = await API.post("/bookings", { tripId: id });
      alert("Booking successful! New Balance: ₹" + res.data.balance);
      localStorage.setItem("balance", res.data.balance);
    } catch (err) {
      alert("Booking failed: " + err.response.data.msg);
    }
  };

  return (
    <div>
      <h2>Available Trips</h2>
      <ul>
        {trips.map((t) => (
          <li key={t._id}>
            {t.from} → {t.to} (₹{t.price}) 
            <button onClick={() => book(t._id)}>Book</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Trips;
