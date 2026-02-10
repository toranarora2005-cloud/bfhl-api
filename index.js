const express = require("express");
const app = express();

app.use(express.json());


app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "toran1070.be23@chitkara.edu.in"
  });
});


app.post("/bfhl", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "toran1070.be23@chitkara.edu.in",
    data: req.body
  });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
