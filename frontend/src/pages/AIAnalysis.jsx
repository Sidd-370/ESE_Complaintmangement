import {
  useState,
} from "react";

import API from "../api/api";

import "../styles/AI.css";

function AIAnalysis() {
  const [complaintId, setComplaintId] =
    useState("");

  const [result, setResult] =
    useState("");

  const analyzeComplaint =
    async () => {
      try {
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
        console.log(error);
      }
    };

  return (
    <div className="ai-box">
      <h2>
        AI Complaint Analysis
      </h2>

      <input
        type="text"
        placeholder="Enter Complaint ID"
        value={complaintId}
        onChange={(e) =>
          setComplaintId(
            e.target.value
          )
        }
      />

      <button
        onClick={
          analyzeComplaint
        }
      >
        Analyze Complaint
      </button>

      <div className="ai-result">
        {result}
      </div>
    </div>
  );
}

export default AIAnalysis;