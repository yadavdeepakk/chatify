const express = require("express");
const requireAuth = require("../middleware/clerkAuthMiddleware");
const {
  accessChat,
  fetchChats,
} = require("../controllers/chatController");

const router = express.Router();

router.post("/", requireAuth, accessChat);
router.get("/", requireAuth, fetchChats);

module.exports = router;
