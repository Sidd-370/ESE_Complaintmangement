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
      await API.post(
        "/complaints",
        formData
      );

      alert(
        "Complaint Submitted"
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
      console.log(error);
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
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Complaint Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <textarea
          placeholder="Description"
          name="description"
          value={
            formData.description
          }
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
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

        <button>
          Submit Complaint
        </button>
      </form>
    </div>
  );
}

export default ComplaintForm;
