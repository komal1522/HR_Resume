// resume.js
const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();
const PORT = 5001;

app.use(cors());

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.post("/api/upload-resume", upload.single("resume"), (req, res) => {
  // Fake parsing: return dummy candidate data
  const parsedData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 987-6543",
    location: "New York, NY",
    linkedin: "linkedin.com/in/sarah-johnson",
    summary: "Product Manager with 7+ years driving product strategy",
    skills: ["Product Management", "Agile", "Scrum", "Analytics", "UX Design", "SQL", "Jira", "A/B Testing"],
    experience: [
      { company: "Tech Giant Inc", role: "Senior PM", duration: "2020-2024" },
      { company: "Growth Startup", role: "Product Manager", duration: "2017-2020" }
    ],
    education: "MBA, Harvard Business School"
  };

  res.json({ data: parsedData });
});

app.listen(PORT, () => console.log(`Resume server running on http://localhost:${PORT}`));
