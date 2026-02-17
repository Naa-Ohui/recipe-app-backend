const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");


require("./config/db");

const userRoutes = require("./routes/userRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();   

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/recipes", recipeRoutes);  


app.get("/", (req, res) => {
  res.send("Backend connected to database");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});