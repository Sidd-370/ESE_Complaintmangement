import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import API from "../api/api";

import "../styles/Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });
  const [message, setMessage] =
    useState("");
  const [isError, setIsError] =
    useState(false);
  const [isSubmitting, setIsSubmitting] =
    useState(false);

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
    setMessage("");
    setIsError(false);
    setIsSubmitting(true);

    try {
      const res =
        await API.post(
          "/auth/signup",
          formData
        );

      if (!res.data?.token) {
        throw new Error(
          "Signup did not return a login token."
        );
      }

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/add-complaint", {
        replace: true,
      });
    } catch (error) {
      setIsError(true);
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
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
          required
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength="6"
        />

        {message && (
          <p
            className={
              isError
                ? "auth-message error"
                : "auth-message success"
            }
          >
            {message}
          </p>
        )}

        <button disabled={isSubmitting}>
          {isSubmitting
            ? "Signing up..."
            : "Signup"}
        </button>
      </form>
    </div>
  );
}

export default Signup;
