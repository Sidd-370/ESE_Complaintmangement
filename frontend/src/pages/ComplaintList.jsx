import {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

import ComplaintCard from "../components/ComplaintCard";

import "../styles/Complaint.css";

function ComplaintList() {
  const [complaints, setComplaints] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("");
  const [message, setMessage] =
    useState("");

  const fetchComplaints =
    async () => {
      try {
        setMessage("");

        const res =
          await API.get(
            "/complaints",
            {
              params: {
                location:
                  search || undefined,
                category:
                  category || undefined,
              },
            }
          );

        setComplaints(
          res.data
        );
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Could not load complaints."
        );
      }
    };

  useEffect(() => {
    let isMounted = true;

    const loadComplaints =
      async () => {
        try {
          const res =
            await API.get(
              "/complaints"
            );

          if (isMounted) {
            setComplaints(
              res.data
            );
          }
        } catch (error) {
          if (isMounted) {
            setMessage(
              error.response?.data?.message ||
                "Could not load complaints."
            );
          }
        }
      };

    loadComplaints();

    return () => {
      isMounted = false;
    };
  }, []);

  const deleteComplaint =
    async (id) => {
      try {
        await API.delete(
          `/complaints/${id}`
        );

        fetchComplaints();
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Could not delete complaint."
        );
      }
    };

  return (
    <div>
      <h2 className="page-title">
        Complaint List
      </h2>

      <div className="filter-row">
        <input
          type="text"
          placeholder="Search By Location"
          className="search-input"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Filter By Category"
          className="search-input"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        />

        <button
          className="filter-btn"
          onClick={fetchComplaints}
        >
          Apply
        </button>
      </div>

      {message && (
        <p className="page-message error">
          {message}
        </p>
      )}

      <div className="complaint-grid">
        {complaints.map(
          (complaint) => (
            <ComplaintCard
              key={
                complaint._id
              }
              complaint={
                complaint
              }
              onDelete={
                deleteComplaint
              }
            />
          )
        )}
      </div>
    </div>
  );
}

export default ComplaintList;
