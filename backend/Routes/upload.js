const express = require("express");
const router = express.Router();
const multer = require("multer");
const { handleUpload } = require("../controllers/uploadController");

const upload = multer({ dest: "uploads/" });

router.post("/upload-resume", upload.single("resume"), handleUpload);

module.exports = router;
