import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function CommentSection({ taskId }) {
  const [comments, setComments] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchComments = useCallback(async () => {
    try {
      if (!taskId) return;
      const { data } = await API.get(`/comments/task/${taskId}`);
      setComments(data);
    } catch (err) {
      console.log(err);
    }
  }, [taskId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const addComment = async () => {
    if (!message.trim()) return setError("Comment cannot be empty");
    setError("");
    setLoading(true);
    try {
      await API.post("/comments", { message, taskId });
      setMessage("");
      fetchComments();
    } catch (err) {
      setError("Failed to add comment");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addComment();
  };

  const timeAgo = (dateStr) => {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const getInitials = (name) =>
    name ? name.split(" ").map((n) => n[0]).join("").toUpperCase() : "?";

  return (
    <div style={{ fontSize: "13px" }}>

      {/* Comment Input */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            flex: 1, padding: "7px 10px", borderRadius: "6px",
            border: "1px solid #d1d5db", fontSize: "12px", color: "#111827"
          }}
        />
        <button
          onClick={addComment}
          disabled={loading}
          style={{
            background: loading ? "#a5b4fc" : "#4f46e5",
            color: "white", border: "none", padding: "7px 12px",
            borderRadius: "6px", cursor: loading ? "not-allowed" : "pointer",
            fontSize: "12px", fontWeight: "500", whiteSpace: "nowrap"
          }}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>

      {error && (
        <p style={{ color: "#b91c1c", fontSize: "11px", margin: "0 0 8px" }}>
          {error}
        </p>
      )}

      {/* Comments List */}
      {comments.length === 0 ? (
        <p style={{ color: "#9ca3af", fontSize: "12px", textAlign: "center", margin: "12px 0" }}>
          No comments yet. Be the first!
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {comments.map((comment) => {
            const name = comment.userId?.name || "Unknown";
            const isMe = comment.userId?._id === user._id;
            return (
              <div key={comment._id} style={{
                display: "flex", gap: "8px", alignItems: "flex-start"
              }}>
                {/* Avatar */}
                <div style={{
                  width: "26px", height: "26px", borderRadius: "50%",
                  background: isMe ? "#4f46e5" : "#6b7280",
                  color: "white", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "10px", fontWeight: "600",
                  flexShrink: 0
                }}>
                  {getInitials(name)}
                </div>

                {/* Bubble */}
                <div style={{
                  background: isMe ? "#eef2ff" : "#f9fafb",
                  border: `1px solid ${isMe ? "#c7d2fe" : "#e5e7eb"}`,
                  borderRadius: "8px", padding: "7px 10px", flex: 1
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                    <span style={{ fontWeight: "600", color: "#111827", fontSize: "11px" }}>
                      {isMe ? "You" : name}
                    </span>
                    <span style={{ color: "#9ca3af", fontSize: "10px" }}>
                      {timeAgo(comment.createdAt)}
                    </span>
                  </div>
                  <p style={{ margin: 0, color: "#374151", lineHeight: "1.4" }}>
                    {comment.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CommentSection;