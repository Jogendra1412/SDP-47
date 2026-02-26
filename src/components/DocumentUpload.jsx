import { useState } from "react";

function DocumentUpload() {
  const [documents, setDocuments] = useState([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDocuments([...documents, file.name]);
    }
  };

  return (
    <div className="card">
      <h4 style={{ marginBottom: "15px" }}>Documents</h4>

      <input
        type="file"
        onChange={handleUpload}
        style={{ marginBottom: "15px" }}
      />

      {documents.length === 0 ? (
        <p style={{ color: "#64748b" }}>No documents uploaded yet.</p>
      ) : (
        documents.map((doc, index) => (
          <p key={index} style={{ margin: "6px 0" }}>
            📄 {doc}
          </p>
        ))
      )}
    </div>
  );
}

export default DocumentUpload;