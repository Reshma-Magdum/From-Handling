const express = require("express");
const app = express();
app.set("view engine", "ejs");

// Middleware to parse form data (for POST requests)
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public/"));

// Home route – renders the form
app.get("/", (req, res) => {
  res.render("home");
});

// GET method handling
app.get("/register", (req, res) => {
  const { name, email, course } = req.query;
  res.render("result", { name, email, course });
});

// POST method handling
app.post("/register", (req, res) => {
  const { name, email, course } = req.body;
  res.render("result", { name, email, course });
});

const PORT = 3000;
const HOST = `127.0.0.1`;

app.listen(PORT, HOST, () => {
  console.log(`server is running on http://${HOST}:${PORT}`);
});
