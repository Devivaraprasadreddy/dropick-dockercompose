import React, { useState } from "react";
import API from "../../api"; // make sure this path is correct

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [coupon, setCoupon] = useState("");

  // ✅ Replace existing handleSubmit with this
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/signup", {
        name,
        email,
        password,
        coupon
      });
      console.log(res.data);
      alert("Signup successful!");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Signup failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="text"
        placeholder="Coupon"
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
      />
      <button type="submit">Signup</button>
    </form>
  );
};

export default Signup;
