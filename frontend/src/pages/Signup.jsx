import {
  useState,
} from "react";

import API from "../api/api";

import "../styles/Auth.css";

function Signup() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    try {
      const res =
        await API.post(
          "/auth/signup",
          formData
        );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("Signup Success");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="auth-box">
      <h2>Signup</h2>

      <form
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <button>
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;