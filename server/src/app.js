const express = require("express");
const cors = require("cors");
const path = require("path");
const notesRouter = require("./routes/notes");

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);
app.use(express.static("public"));

app.use("/api/notes", notesRouter);

// 404 Page for undefined routes (only for non-API routes)
app.use("*name",(req, res) => {
  res.sendFile(path.join(__dirname, "404.html"));
});

module.exports = app;
