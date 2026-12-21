const express = require("express");

const app = express();

app.get("/", (req, res) => {
 res.send("CampusGig API is running, and I built it!");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});