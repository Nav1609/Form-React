import React, { useState } from "react";
import "./Form.css";
import "../App.css"; // ✅ go up to src/


function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    dept: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered: ${formData.name}`);
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" onChange={handleChange} required />

        <label>Date of Birth:</label>
        <input type="date" name="dob" onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" onChange={handleChange} required />

        <label>Phone Number:</label>
        <input type="tel" name="phone" onChange={handleChange} required />

        <label>Department:</label>
        <select name="dept" onChange={handleChange} required>
          <option value="">Select</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
<div className="container">
  <div className="form-card">
    <h2>Login</h2>
    <label>Username:</label>
    <input type="text" />
    <label>Password:</label>
    <input type="password" />
    <button>Submit</button>
  </div>
</div>


export default RegistrationForm;
