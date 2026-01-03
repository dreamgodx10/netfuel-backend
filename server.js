const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("API working");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API running on port ${PORT}`);
});