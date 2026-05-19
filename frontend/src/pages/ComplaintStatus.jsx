import {
  useEffect,
  useState,
} from "react";

import API from "../api/api";

function ComplaintStatus() {
  const [complaints, setComplaints] =
    useState([]);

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
        console.log(error);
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
          console.log(error);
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
        await API.put(
          `/complaints/${id}`,
          {
            status,
          }
        );

        fetchComplaints();
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div>
      <h2 className="page-title">
        Update Complaint Status
      </h2>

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
