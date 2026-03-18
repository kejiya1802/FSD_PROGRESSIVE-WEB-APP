import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [logs, setLogs] = useState([]);
  const [date, setDate] = useState("");
  const [condition, setCondition] = useState("Good");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState(null);
  const [filter, setFilter] = useState("All");
  const [dark, setDark] = useState(false);

  // Load logs
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("logs")) || [];
    setLogs(saved);
  }, []);

  // Save log
  const handleSubmit = (e) => {
    e.preventDefault();

    const newLog = {
      date,
      condition,
      notes,
      image,
    };

    const updatedLogs = [...logs, newLog];
    setLogs(updatedLogs);
    localStorage.setItem("logs", JSON.stringify(updatedLogs));

    setDate("");
    setNotes("");
    setImage(null);
  };

  // Delete log
  const deleteLog = (index) => {
    const updated = logs.filter((_, i) => i !== index);
    setLogs(updated);
    localStorage.setItem("logs", JSON.stringify(updated));
  };

  // Suggestion logic
  const suggest = (condition) => {
    if (condition === "Dry") return "Use moisturizer 💧";
    if (condition === "Acne") return "Use face wash 🧴";
    return "Keep it up 👍";
  };

  // Reviews data
  const reviews = [
    {
      name: "Aisha",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      review: "My skin improved a lot using this tracker! 💖"
    },
    {
      name: "Rahul",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      review: "Very helpful to track acne and routine 👍"
    },
    {
      name: "Sneha",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      review: "Simple and easy app. Loved it! ✨"
    }
  ];

  return (
    <div className={dark ? "container dark" : "container"}>
      
      <h1>💆 Skincare Tracker</h1>

      {/* Dark Mode */}
      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      {/* Filter */}
      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Good</option>
        <option>Dry</option>
        <option>Acne</option>
      </select>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option>Good</option>
          <option>Dry</option>
          <option>Acne</option>
        </select>

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(URL.createObjectURL(e.target.files[0]))
          }
        />

        {image && <img src={image} alt="preview" width="100%" />}

        <button type="submit">Save</button>
      </form>

      {/* Logs */}
      <div className="logs">
        <h3>Total Logs: {logs.length}</h3>

        {logs
          .filter(
            (log) => filter === "All" || log.condition === filter
          )
          .map((log, index) => (
            <div key={index} className="card">
              <h3>{log.date}</h3>
              <p>{log.condition}</p>
              <p>{log.notes}</p>

              {log.image && (
                <img src={log.image} alt="log" width="100%" />
              )}

              <p><b>Tip:</b> {suggest(log.condition)}</p>

              <button onClick={() => deleteLog(index)}>
                Delete 🗑️
              </button>
            </div>
          ))}
      </div>

      {/* ⭐ REVIEWS AT BOTTOM */}
      <div className="reviews">
        <h2>⭐ User Reviews</h2>

        {reviews.map((user, index) => (
          <div key={index} className="review-card">
            <img src={user.image} alt={user.name} />
            <h4>{user.name}</h4>
            <p>"{user.review}"</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;