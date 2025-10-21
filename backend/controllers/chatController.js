// Mock AI response
const handleChat = (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "No message provided" });

  let reply = "I can help you with candidate profiling! Upload a resume or ask for a candidate profile.";

  if (message.toLowerCase().includes("name")) {
    reply = "Candidate profile found! Extracted data will be displayed.";
  }

  res.json({ success: true, message: reply });
};

module.exports = { handleChat };
