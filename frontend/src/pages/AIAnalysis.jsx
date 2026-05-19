import {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

import "../styles/AI.css";

function AIAnalysis() {
  const [complaintId, setComplaintId] =
    useState("");

  const [result, setResult] =
    useState("");
  const [complaints, setComplaints] =
    useState([]);
  const [message, setMessage] =
    useState("");
  const [isLoading, setIsLoading] =
    useState(false);

  useEffect(() => {
    const loadComplaints =
      async () => {
        try {
          const res =
            await API.get(
              "/complaints"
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

    loadComplaints();
  }, []);

  const analyzeComplaint =
    async () => {
      setMessage("");
      setResult("");

      if (!complaintId) {
        setMessage(
          "Select a complaint to analyze."
        );
        return;
      }

      try {
        setIsLoading(true);

        const res =
          await API.post(
            "/ai/analyze",
            {
              complaintId,
            }
          );

        setResult(
          res.data.result
        );
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "AI analysis failed."
        );
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <div className="ai-box">
      <h2>
        AI Complaint Analysis
      </h2>

      <select
        value={complaintId}
        onChange={(e) =>
          setComplaintId(
            e.target.value
          )
        }
      >
        <option value="">
          Select complaint
        </option>

        {complaints.map(
          (complaint) => (
            <option
              key={complaint._id}
              value={complaint._id}
            >
              {complaint.title} -{" "}
              {complaint.location}
            </option>
          )
        )}
      </select>

      <button
        onClick={
          analyzeComplaint
        }
        disabled={isLoading}
      >
        {isLoading
          ? "Analyzing..."
          : "Analyze Complaint"}
      </button>

      {message && (
        <p className="ai-message error">
          {message}
        </p>
      )}

      <div className="ai-result">
        {result ||
          "AI priority, department, summary, and auto-response will appear here."}
      </div>
    </div>
  );
}

export default AIAnalysis;
