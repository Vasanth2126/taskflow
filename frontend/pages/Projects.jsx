import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchProjects = useCallback(async () => {
    try {
      const { data } = await API.get("/projects");
      setProjects(data);
    } catch (err) {
      setError("Failed to load projects");
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = async () => {
    if (!title.trim()) return setError("Project title is required");
    setError("");
    setLoading(true);
    try {
      await API.post("/projects", { title, description });
      setTitle("");
      setDescription("");
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create project");
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await API.delete(`/projects/${id}`);
      fetchProjects();
    } catch (err) {
      setError("Failed to delete project");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px" }}>
        <h1>Projects</h1>

        {error && (
          <div style={{
            background: "#fee2e2",
            color: "#b91c1c",
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "16px"
          }}>
            {error}
          </div>
        )}

        <div style={{
          background: "#f9fafb",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "24px",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ marginTop: 0 }}>New Project</h3>

          <input
            type="text"
            placeholder="Project Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              boxSizing: "border-box",
              fontSize: "14px"
            }}
          />

          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "12px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              boxSizing: "border-box",
              fontSize: "14px"
            }}
          />

          <button
            onClick={createProject}
            disabled={loading}
            style={{
              background: loading ? "#a5b4fc" : "#4f46e5",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "14px",
              fontWeight: "500"
            }}
          >
            {loading ? "Creating..." : "Create Project"}
          </button>
        </div>

        {projects.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "40px",
            color: "#6b7280",
            background: "#f9fafb",
            borderRadius: "8px",
            border: "1px dashed #d1d5db"
          }}>
            <p style={{ fontSize: "16px", margin: 0 }}>
              No projects yet. Create your first one above.
            </p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project._id}
              style={{
                border: "1px solid #e5e7eb",
                padding: "20px",
                borderRadius: "8px",
                marginBottom: "12px",
                background: "white",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start"
              }}>
                <div style={{ flex: 1 }}>
                  <h2 style={{ margin: "0 0 6px", fontSize: "18px", color: "#111827" }}>
                    {project.title}
                  </h2>
                  {project.description && (
                    <p style={{ margin: "0 0 10px", color: "#6b7280", fontSize: "14px" }}>
                      {project.description}
                    </p>
                  )}
                  <span style={{
                    fontSize: "11px",
                    color: "#9ca3af",
                    background: "#f3f4f6",
                    padding: "2px 8px",
                    borderRadius: "4px"
                  }}>
                    ID: {project._id}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "8px", marginLeft: "16px" }}>
                  <button
                    onClick={() => deleteProject(project._id)}
                    style={{
                      background: "#fee2e2",
                      color: "#b91c1c",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "500"
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Projects;