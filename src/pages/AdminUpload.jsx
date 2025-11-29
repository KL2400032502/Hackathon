import React, { useState } from "react";

const AdminUpload = () => {
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`
      Title: ${data.title}
      Category: ${data.category}
      Description: ${data.description}
      File: ${file ? file.name : "No file selected"}
    `);
  };

  return (
    <div className="container">
      <div style={{ maxWidth: "500px", margin: "40px auto" }}>

        {/* HEADER */}
        <div
          style={{
            background: "linear-gradient(135deg, #4a90e2, #005bea)",
            padding: "25px",
            borderRadius: "10px 10px 0 0",
            textAlign: "center",
            color: "white",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.8rem" }}>Admin Upload</h2>
          <p style={{ marginTop: "5px", opacity: 0.9 }}>
            Upload study materials, reports, guides, and more
          </p>
        </div>

        {/* FORM CARD */}
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "0 0 10px 10px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <form onSubmit={handleSubmit}>
            
            {/* TITLE */}
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <label style={{ fontWeight: "600", color: "#005bea" }}>Title</label>
              <input
                type="text"
                name="title"
                value={data.title}
                onChange={handleChange}
                placeholder="Enter title"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1.5px solid #a8c7ff",
                  outline: "none",
                }}
              />
            </div>

            {/* CATEGORY */}
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <label style={{ fontWeight: "600", color: "#005bea" }}>Category</label>
              <select
                name="category"
                value={data.category}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1.5px solid #a8c7ff",
                  outline: "none",
                }}
              >
                <option value="">Select category</option>
                <option value="research-papers">Research Papers</option>
                <option value="guides">Guides</option>
                <option value="textbooks">Textbooks</option>
              </select>
            </div>

            {/* DESCRIPTION */}
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <label style={{ fontWeight: "600", color: "#005bea" }}>
                Description
              </label>
              <textarea
                name="description"
                value={data.description}
                onChange={handleChange}
                placeholder="Enter description"
                rows="4"
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1.5px solid #a8c7ff",
                  outline: "none",
                }}
              ></textarea>
            </div>

            {/* FILE */}
            <div className="form-group" style={{ marginBottom: "20px" }}>
              <label style={{ fontWeight: "600", color: "#005bea" }}>
                Upload File
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#f0f5ff",
                  borderRadius: "6px",
                  border: "1.5px solid #a8c7ff",
                }}
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                width: "100%",
                padding: "12px",
                background: "linear-gradient(135deg, #4a90e2, #005bea)",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontSize: "1rem",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Upload File
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminUpload;
