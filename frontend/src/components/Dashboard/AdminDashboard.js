import React, { useState, useEffect } from "react";
import API from "../../api";

function AdminDashboard() {
  const [trips, setTrips] = useState([]);
  const [newTrip, setNewTrip] = useState({ from: "", to: "", price: "", image: "" });

  useEffect(() => {
    API.get("/trips").then((res) => setTrips(res.data));
  }, []);

  const addTrip = async () => {
    const res = await API.post("/trips", newTrip);
    setTrips([...trips, res.data]);
    setNewTrip({ from: "", to: "", price: "", image: "" });
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Add Trip</h3>
      <input placeholder="From" value={newTrip.from} onChange={(e) => setNewTrip({ ...newTrip, from: e.target.value })} />
      <input placeholder="To" value={newTrip.to} onChange={(e) => setNewTrip({ ...newTrip, to: e.target.value })} />
      <input placeholder="Price" value={newTrip.price} onChange={(e) => setNewTrip({ ...newTrip, price: e.target.value })} />
      <input placeholder="Image" value={newTrip.image} onChange={(e) => setNewTrip({ ...newTrip, image: e.target.value })} />
      <button onClick={addTrip}>Add</button>

      <h3>Trips</h3>
      <ul>
        {trips.map((t) => (
          <li key={t._id}>{t.from} → {t.to} (₹{t.price})</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;
