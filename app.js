require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: false }));

app.use("/", taskRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
