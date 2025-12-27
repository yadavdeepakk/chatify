const express = require("express");
const requireAuth = require("../middleware/clerkAuthMiddleware");

const router = express.Router();

router.get("/protected", requireAuth, (req, res) => {
  res.json({
    message: "You are authenticated 🎉",
    userId: req.auth.userId,
  });
});

module.exports = router;
