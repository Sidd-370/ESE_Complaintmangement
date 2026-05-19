import {
  useState,
} from "react";

import API from "../api/api";

import "../styles/Form.css";

function ComplaintForm() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      title: "",
      description: "",
      category: "",
      location: "",
      status: "Pending",
    });
  const [message, setMessage] =
    useState("");
  const [isError, setIsError] =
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

    try {
      await API.post(
        "/complaints",
        formData
      );

      setMessage(
        "Complaint submitted successfully"
      );

      setFormData({
        name: "",
        email: "",
        title: "",
        description: "",
        category: "",
        location: "",
        status: "Pending",
      });
    } catch (error) {
      setIsError(true);
      setMessage(
        error.response?.data?.message ||
          "Could not submit complaint. Please login again."
      );
    }
  };

  return (
    <div className="form-box">
      <h2>
        Register Complaint
      </h2>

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
          type="text"
          placeholder="Complaint Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Description"
          name="description"
          value={
            formData.description
          }
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Pending">
            Pending
          </option>

          <option value="In Progress">
            In Progress
          </option>

          <option value="Resolved">
            Resolved
          </option>
        </select>

        {message && (
          <p
            className={
              isError
                ? "form-message error"
                : "form-message success"
            }
          >
            {message}
          </p>
        )}

        <button>
          Submit Complaint
        </button>
      </form>
    </div>
  );
}

export default ComplaintForm;
