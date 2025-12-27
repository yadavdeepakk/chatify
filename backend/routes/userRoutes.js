const express = require("express");
const requireAuth = require("../middleware/clerkAuthMiddleware");
const { syncUser } = require("../controllers/userController");

const router = express.Router();

router.post("/sync", requireAuth, syncUser);

module.exports = router;
