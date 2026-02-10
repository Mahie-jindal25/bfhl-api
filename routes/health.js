const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "YOUR_CHITKARA_EMAIL"
  });
});

module.exports = router;
