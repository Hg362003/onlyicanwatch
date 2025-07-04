// server.js

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Log just to confirm execution
console.log('👋 Server is starting...');

// Serve all static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// Route to serve the PDF securely (inline view)
app.get('/clientebook.pdf', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'clientebook.pdf'), {
    headers: {
      'Content-Disposition': 'inline'
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`✅ PDF Viewer is running at http://localhost:${PORT}`);
});
