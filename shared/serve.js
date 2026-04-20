const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 5003;

// Enable CORS for all routes
app.use(cors());
app.use(express.static(path.join(__dirname, 'dist')));

app.listen(port, () => {
  console.log(`Shared UI server running at http://localhost:${port}`);
});
