const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 8080;

// Serve your static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "public")));

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Example backend API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
