// Import Express
const express = require("express");
const app = express();

// Custom middleware to log request details
const requestLogger = (req, res, next) => {
  const currentTime = new Date().toLocaleString();
  console.log(`[${currentTime}] ${req.method} ${req.url}`);
  next(); // Move to the next middleware or route handler
};

// Use the custom middleware
app.use(requestLogger);

// Define routes
app.get("/", (req, res) => {
  res.send("Welcome to the Home Page!");
});

app.get("/about", (req, res) => {
  res.send("This is the About Page!");
});

app.get("/contact", (req, res) => {
  res.send("Contact Page - Express Middleware Example!");
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
