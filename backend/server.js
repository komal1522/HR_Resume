// server.js
import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fs from "fs";
import fetch from "node-fetch";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Setup file upload
const upload = multer({ dest: "uploads/" });

// Test route
app.get("/", (req, res) => {
  res.send("✅ Backend is running successfully!");
});

// Resume upload route
app.post("/api/upload-resume", upload.single("resume"), async (req, res) => {
  try {
    const filePath = req.file.path;
    console.log("📁 Uploaded:", filePath);

    // Example API call (replace URL below with your real one)
    const response = await fetch("https://your-api-endpoint.com/parse", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`,
      },
      body: fs.createReadStream(filePath),
    });

    const data = await response.json();

    res.status(200).json({
      success: true,
      message: "Resume processed successfully!",
      data,
    });
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ success: false, message: "Error processing resume" });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
