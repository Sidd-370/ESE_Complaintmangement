import "../styles/Complaint.css";

function ComplaintCard({
  complaint,
  onDelete,
}) {
  return (
    <div className="complaint-card">
      <h3>
        {complaint.title}
      </h3>

      <p>
        <strong>Name:</strong>{" "}
        {complaint.name}
      </p>

      <p>
        <strong>Category:</strong>{" "}
        {complaint.category}
      </p>

      <p>
        <strong>Location:</strong>{" "}
        {complaint.location}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {complaint.status}
      </p>

      <p>
        {complaint.description}
      </p>

      {onDelete && (
        <button
          className="danger-btn"
          onClick={() =>
            onDelete(
              complaint._id
            )
          }
        >
          Delete
        </button>
      )}
    </div>
  );
}

export default ComplaintCard;
