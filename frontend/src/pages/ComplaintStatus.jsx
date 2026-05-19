import {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

function ComplaintStatus() {
  const [complaints, setComplaints] =
    useState([]);
  const [message, setMessage] =
    useState("");

  const fetchComplaints =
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
            "Could not load complaints. Please login again."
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
          setMessage(
            error.response?.data?.message ||
              "Could not load complaints. Please login again."
          );
        }
      };

    loadComplaints();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateStatus =
    async (id, status) => {
      try {
        setMessage("");

        await API.put(
          `/complaints/${id}`,
          {
            status,
          }
        );

        fetchComplaints();
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Could not update status. Please login again."
        );
      }
    };

  return (
    <div>
      <h2 className="page-title">
        Update Complaint Status
      </h2>

      {message && (
        <p className="page-message error">
          {message}
        </p>
      )}

      <div className="complaint-grid">
        {complaints.map(
          (complaint) => (
            <div
              className="complaint-card"
              key={
                complaint._id
              }
            >
              <h3>
                {
                  complaint.title
                }
              </h3>

              <p>
                Status:
                {
                  complaint.status
                }
              </p>

              <select
                value={
                  complaint.status
                }
                onChange={(
                  e
                ) =>
                  updateStatus(
                    complaint._id,
                    e.target
                      .value
                  )
                }
              >
                <option>
                  Pending
                </option>

                <option>
                  In Progress
                </option>

                <option>
                  Resolved
                </option>
              </select>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default ComplaintStatus;
