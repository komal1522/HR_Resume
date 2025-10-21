const fs = require("fs");
const path = require("path");

// Mock resume parsing using API key
const handleUpload = (req, res) => {
  const apiKey = req.headers.authorization?.split(" ")[1];

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  // Normally, here you would call the real API with req.file
  // For demo, we'll just mock the parsed data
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

  // Delete uploaded file after parsing
  fs.unlink(req.file.path, () => {});

  res.json({ success: true, data: parsedData });
};

module.exports = { handleUpload };
