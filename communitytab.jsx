import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

export default function CommunityTab() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Gameplay / Runs");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert("Please log in to submit a request.");

    try {
      await addDoc(collection(db, "featureRequests"), {
        userId: user.uid,
        title,
        description,
        category,
        votes: 1,
        createdAt: new Date().toISOString()
      });
      setSubmitted(true);
      setTitle("");
      setDescription("");
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error("Error submitting feature request:", err);
    }
  };

  return (
    <div className="community-container" style={{ padding: "20px", color: "#fff" }}>
      {/* Community Header */}
      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ color: "#00E5FF", margin: 0 }}>COMMUNITY HUB</h2>
        <p style={{ color: "#aaa", fontSize: "14px" }}>Connect with local players, track community announcements, and request new features.</p>
      </div>

      {/* Feature Request Section */}
      <div style={{ background: "#111", padding: "20px", borderRadius: "8px", border: "1px solid #222" }}>
        <h3 style={{ color: "#00E5FF", marginTop: 0 }}>💡 REQUEST A FEATURE</h3>
        <p style={{ color: "#888", fontSize: "13px" }}>Have an idea for upcoming runs, court features, or AP rewards? Submit it below.</p>

        {submitted && <p style={{ color: "#00FF66", fontWeight: "bold" }}>✓ Feature request submitted!</p>}

        <form onSubmit={handleSubmitRequest} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input 
            type="text" 
            placeholder="Feature Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: "10px", background: "#1a1a1a", border: "1px solid #333", color: "#fff", borderRadius: "4px" }}
          />

          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: "10px", background: "#1a1a1a", border: "1px solid #333", color: "#fff", borderRadius: "4px" }}
          >
            <option value="Gameplay / Runs">Gameplay / Runs</option>
            <option value="Merit & AP System">Merit & AP System</option>
            <option value="UI / App Experience">UI / App Experience</option>
          </select>

          <textarea 
            placeholder="Describe your feature idea..." 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            required
            style={{ padding: "10px", background: "#1a1a1a", border: "1px solid #333", color: "#fff", borderRadius: "4px" }}
          />

          <button 
            type="submit" 
            style={{ padding: "12px", background: "#00E5FF", color: "#000", fontWeight: "bold", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            SUBMIT FEATURE REQUEST
          </button>
        </form>
      </div>
    </div>
  );
}