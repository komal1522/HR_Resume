// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let candidates = []; // temporary storage

// Save candidate endpoint
app.post("/api/candidate", (req, res) => {
  const { token, candidateData } = req.body;
  if (!token || token !== "12345") {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const newCandidate = {
    ...candidateData,
    id: Date.now(),
    status: "New",
    addedDate: new Date().toLocaleDateString(),
  };

  candidates.push(newCandidate);
  res.json({ candidate: newCandidate });
});

// Fetch all candidates
app.get("/api/candidates", (req, res) => {
  res.json(candidates);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
