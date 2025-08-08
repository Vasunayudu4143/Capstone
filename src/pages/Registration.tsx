import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  // State to store form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    userId: "",
    password: "",
    address: "",
    userType: "1",
    keepSignedIn: false,
  });

  // Handle input changes
  const handleChange = (e:any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));

    console.log(formData);
  };

  // Handle form submit
const handleSubmit = async (e: any) => {
  e.preventDefault();
  try {
    const response = await axios.post("http://localhost:8081/user/register", formData);
    console.log("Registration successful:", response);

    // Store userType in localStorage
    console.log(formData.userType);
    localStorage.setItem("userType", formData.userType);

    navigate("/login");
  } catch (error) {
    console.error("Registration failed:", error);
  }
};

  return (
    <div className="d-flex flex-column align-items-center justify-content-center bg-light min-vh-100 p-4">
      <div className="text-center mb-4">
        <h2 className="fw-bold" style={{ color: "#6C63FF" }}>
          🌸 Welcome to Capstone!
        </h2>
        <p className="text-muted">Create your cute account below 💖</p>
      </div>

      <div className="card shadow rounded-4 p-4" style={{ width: "100%", maxWidth: "400px", border: "none" }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">First Name</label>
            <input
              type="text"
              name="firstName"
              className="form-control rounded-3"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              name="lastName"
              className="form-control rounded-3"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="emailId"
              className="form-control rounded-3"
              value={formData.emailId}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">User ID</label>
            <input
              type="text"
              name="userId"
              className="form-control rounded-3"
              value={formData.userId}
              onChange={handleChange}
              placeholder="Choose a user ID"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control rounded-3"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea
              name="address"
              className="form-control rounded-3"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              placeholder="Your cozy address..."
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">User Type</label>
            <select
              name="userType"
              className="form-select rounded-3"
              value={formData.userType}
              onChange={handleChange}
            >
              <option value="1">🌼 Regular User</option>
              <option value="0">🛠️ Admin</option>
            </select>
          </div>

          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              name="keepSignedIn"
              id="keepSignedIn"
              checked={formData.keepSignedIn}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="keepSignedIn">
              Keep me signed in 💫
            </label>
          </div>

          <button type="submit" className="btn btn-primary w-100 rounded-3" style={{ backgroundColor: "#FF6B6B", borderColor: "#FF6B6B" }}>
             Create Account
          </button>

          <p className="small text-muted mt-3">
            By creating an account, you agree to our{" "}
            <a href="#" className="text-decoration-none">Terms</a> and{" "}
            <a href="#" className="text-decoration-none">Privacy Policy</a>.
          </p>
        </form>
      </div>

      <div className="text-center mt-3" style={{ maxWidth: "400px", width: "100%" }}>
        <p className="mb-1">Already have an account?</p>
        <Link to="/login" className="btn btn-outline-secondary rounded-3 w-100">
          💌 Sign in
        </Link>
      </div>
    </div>
  );
}

export default Register;
