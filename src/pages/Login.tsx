import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    userId: "",
    password: ""
  });

  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e:any) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submit
const handleSubmit = async (e: any) => {
  e.preventDefault();
  setError("");

  try {
    const params = new URLSearchParams({
      userId: loginData.userId,
      password: loginData.password,
    });

    const response = await axios.post(`http://localhost:8081/user/login?${params.toString()}`);
    console.log("Login success:", response.data.response);

    
    // Get userType from localStorage

    // Route based on stored userType
    if (response.data.response.userType===0) {
      navigate("/admin/products");
    } else {
      navigate("/dashboard");
    }

  } catch (err) {
    console.error("Login error:", err);
    setError("Invalid username or password. Please try again.");
  }
};



  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
      <h2 className="fw-bold mb-4" style={{ color: "#232F3E" }}>
        Capstone
      </h2>

      <div className="card p-4 shadow-sm" style={{ width: "350px" }}>
        <h4 className="mb-3">Sign in</h4>

        {error && (
          <div className="alert alert-danger py-1" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Email or mobile phone number
            </label>
            <input
              type="text"
              className="form-control"
              id="username"
              name="userId"
              value={loginData.userId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">
            Continue
          </button>
        </form>

        <div className="mt-3">
          <small>
            By continuing, you agree to Capstone's{" "}
            <a href="#" className="text-decoration-none">
              Conditions of Use
            </a>{" "}
            and{" "}
            <a href="#" className="text-decoration-none">
              Privacy Notice
            </a>.
          </small>
        </div>

        <a href="#" className="mt-3 d-block text-decoration-none">
          Need help?
        </a>
      </div>

      <div className="mt-4" style={{ width: "350px" }}>
        <hr />
        <p className="text-center mb-2">New to Website?</p>
        <Link to="/register" className="btn btn-light border w-100">
          Create your account
        </Link>
      </div>
    </div>
  );
}

export default Login;
