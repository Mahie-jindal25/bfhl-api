const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const healthRoutes = require("./routes/health");
const bfhlRoutes = require("./routes/bfhl");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/", healthRoutes);
app.use("/", bfhlRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
