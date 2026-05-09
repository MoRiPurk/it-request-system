const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/requests",
  require("./routes/requestRoutes")
);

app.use(
  "/api/equipments",
  require("./routes/equipmentRoutes")
);

app.get("/", (req, res) => {
  res.json({
    message: "IT Request API Running",
  });
});

module.exports = app;