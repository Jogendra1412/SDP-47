import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      style={{
        padding: "8px 15px",
        background: "black",
        color: "white",
        border: "none",
        borderRadius: "6px",
        marginBottom: "20px",
        cursor: "pointer"
      }}
      onClick={() => navigate(-1)}
    >
      ← Back
    </button>
  );
}

export default BackButton;