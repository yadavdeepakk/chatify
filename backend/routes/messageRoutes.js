const express = require("express");
const requireAuth = require("../middleware/clerkAuthMiddleware");
const {
  sendMessage,
  fetchMessages,
} = require("../controllers/messageController");

const router = express.Router();

router.post("/", requireAuth, sendMessage);
router.get("/:chatId", requireAuth, fetchMessages);

module.exports = router;
