const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const upload = multer({ dest: 'uploads/' });

// Test route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Resume upload route
app.post('/upload', upload.single('resume'), (req, res) => {
  const file = req.file;
  console.log(file);
  res.json({ message: 'Resume uploaded successfully', file });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
