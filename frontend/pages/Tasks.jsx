import { useState, useCallback, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import CommentSection from "../components/CommentSection";

const STATUSES = ["Pending", "In Progress", "Completed"];

const STATUS_STYLES = {
  "Pending":     { bg: "#fff7ed", color: "#ea580c", border: "#fed7aa" },
  "In Progress": { bg: "#eff6ff", color: "#2563eb", border: "#bfdbfe" },
  "Completed":   { bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" },
};

function Tasks() {
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [openComments, setOpenComments] = useState(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await API.get("/projects");
        setProjects(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProjects();
  }, []);

  const loadTasks = useCallback(async () => {
    if (!projectId.trim()) return setError("Please select a project");
    setError("");
    setLoading(true);
    try {
      const { data } = await API.get(`/tasks/project/${projectId}`);
      setTasks(data);
      setSearched(true);
    } catch (err) {
      setError("Failed to load tasks. Check the Project ID.");
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  const handleProjectChange = (e) => {
    setProjectId(e.target.value);
    setTasks([]);
    setSearched(false);
  };

  const createTask = async () => {
    if (!newTask.title.trim()) return setError("Task title is required");
    if (!projectId.trim()) return setError("Select a project first");
    setError("");
    try {
      await API.post("/tasks", {
        title: newTask.title,
        description: newTask.description,
        projectId,
        status: "Pending",
      });
      setNewTask({ title: "", description: "" });
      loadTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      await API.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t))
      );
    } catch (err) {
      setError("Failed to update task status");
    }
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await API.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  const tasksByStatus = (status) => tasks.filter((t) => t.status === status);

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "24px" }}>
        <h1 style={{ marginBottom: "4px", color: "#111827" }}>Tasks</h1>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>
          Select a project to view and manage its tasks.
        </p>

        {error && (
          <div style={{
            background: "#fee2e2", color: "#b91c1c",
            padding: "10px 16px", borderRadius: "8px", marginBottom: "16px"
          }}>
            {error}
          </div>
        )}

        {/* Project Dropdown */}
        <div style={{
          background: "#f9fafb", border: "1px solid #e5e7eb",
          borderRadius: "10px", padding: "20px", marginBottom: "24px"
        }}>
          <p style={{ margin: "0 0 10px", fontWeight: "600", color: "#111827" }}>
            Select Project
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <select
              value={projectId}
              onChange={handleProjectChange}
              style={{
                flex: 1, padding: "10px 14px", borderRadius: "8px",
                border: "1px solid #d1d5db", fontSize: "14px",
                minWidth: "200px", background: "white", cursor: "pointer",
                color: "#111827"
              }}
            >
              <option value="">-- Select a Project --</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.title}
                </option>
              ))}
            </select>
            <button
              onClick={loadTasks}
              disabled={loading || !projectId}
              style={{
                background: projectId ? "#4f46e5" : "#a5b4fc",
                color: "white", border: "none",
                padding: "10px 20px", borderRadius: "8px",
                cursor: projectId ? "pointer" : "not-allowed",
                fontWeight: "500", fontSize: "14px"
              }}
            >
              {loading ? "Loading..." : "Load Tasks"}
            </button>
          </div>
        </div>

        {/* Add Task Form */}
        {searched && (
          <div style={{
            background: "white", border: "1px solid #e5e7eb",
            borderRadius: "10px", padding: "20px", marginBottom: "28px"
          }}>
            <h3 style={{ margin: "0 0 14px", fontSize: "16px", color: "#111827" }}>
              Add New Task
            </h3>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Task title *"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                style={{
                  flex: 2, padding: "10px", borderRadius: "8px",
                  border: "1px solid #d1d5db", fontSize: "14px",
                  minWidth: "150px", color: "#111827"
                }}
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                style={{
                  flex: 3, padding: "10px", borderRadius: "8px",
                  border: "1px solid #d1d5db", fontSize: "14px",
                  minWidth: "150px", color: "#111827"
                }}
              />
              <button
                onClick={createTask}
                style={{
                  background: "#16a34a", color: "white", border: "none",
                  padding: "10px 20px", borderRadius: "8px", cursor: "pointer",
                  fontWeight: "500", fontSize: "14px"
                }}
              >
                + Add Task
              </button>
            </div>
          </div>
        )}

        {/* Kanban Board */}
        {searched && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
            {STATUSES.map((status) => {
              const style = STATUS_STYLES[status];
              const columnTasks = tasksByStatus(status);
              return (
                <div key={status} style={{
                  background: "#f9fafb", borderRadius: "12px",
                  border: "1px solid #e5e7eb", overflow: "hidden"
                }}>
                  {/* Column Header */}
                  <div style={{
                    padding: "14px 16px", borderBottom: "1px solid #e5e7eb",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    background: "white"
                  }}>
                    <span style={{ fontWeight: "600", fontSize: "14px", color: "#111827" }}>
                      {status}
                    </span>
                    <span style={{
                      background: style.bg, color: style.color,
                      border: `1px solid ${style.border}`,
                      borderRadius: "999px", padding: "2px 10px",
                      fontSize: "12px", fontWeight: "600"
                    }}>
                      {columnTasks.length}
                    </span>
                  </div>

                  {/* Task Cards */}
                  <div style={{ padding: "12px", minHeight: "200px" }}>
                    {columnTasks.length === 0 ? (
                      <p style={{
                        color: "#9ca3af", fontSize: "13px",
                        textAlign: "center", marginTop: "40px"
                      }}>
                        No tasks here
                      </p>
                    ) : (
                      columnTasks.map((task) => (
                        <div key={task._id} style={{
                          background: "white", border: "1px solid #e5e7eb",
                          borderRadius: "8px", padding: "14px", marginBottom: "10px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                        }}>
                          <h4 style={{ margin: "0 0 6px", fontSize: "14px", color: "#111827" }}>
                            {task.title}
                          </h4>
                          {task.description && (
                            <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#6b7280" }}>
                              {task.description}
                            </p>
                          )}

                          {task.assignedTo && (
                            <p style={{ margin: "0 0 8px", fontSize: "11px", color: "#9ca3af" }}>
                              Assigned to: {task.assignedTo.name}
                            </p>
                          )}

                          <select
                            value={task.status}
                            onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                            style={{
                              width: "100%", padding: "6px", borderRadius: "6px",
                              border: `1px solid ${style.border}`,
                              background: style.bg, color: style.color,
                              fontSize: "12px", marginBottom: "10px", cursor: "pointer"
                            }}
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>

                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              onClick={() => setOpenComments(
                                openComments === task._id ? null : task._id
                              )}
                              style={{
                                flex: 1, background: "#f3f4f6", color: "#374151",
                                border: "none", padding: "6px", borderRadius: "6px",
                                cursor: "pointer", fontSize: "12px"
                              }}
                            >
                              {openComments === task._id ? "Hide Comments" : "💬 Comments"}
                            </button>
                            <button
                              onClick={() => deleteTask(task._id)}
                              style={{
                                background: "#fee2e2", color: "#b91c1c",
                                border: "none", padding: "6px 10px", borderRadius: "6px",
                                cursor: "pointer", fontSize: "12px"
                              }}
                            >
                              Delete
                            </button>
                          </div>

                          {openComments === task._id && (
                            <div style={{
                              borderTop: "1px solid #f3f4f6",
                              paddingTop: "10px", marginTop: "10px"
                            }}>
                              <CommentSection taskId={task._id} />
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default Tasks;