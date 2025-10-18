const express = require("express");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const routes = require("./routes/index.routes");

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api", routes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
