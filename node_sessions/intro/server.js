import express from "express";
const app = express();
const PORT = 3000;

// middlware
app.use(express.static("public"));

// routes
// "/" home | root
app.route("/").get((req, res) => {
  res.sendFile(process.cwd() + "/pages/index.html");
});

// local server
app.listen(PORT, () => {
  console.log("Server started on port :", PORT);
});
