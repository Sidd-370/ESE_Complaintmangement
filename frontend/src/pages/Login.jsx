import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import API from "../api/api";

import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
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
          "/auth/login",
          formData
        );

      if (!res.data?.token) {
        throw new Error(
          "Login did not return a token."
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
          "Login failed. Please check your email and password."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>

      <form
        onSubmit={handleSubmit}
      >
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
            ? "Logging in..."
            : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
