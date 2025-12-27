const Message = require("../models/Message");
const Chat = require("../models/Chat");
const User = require("../models/User");

// Send a message
const sendMessage = async (req, res) => {
  try {
    const { userId: clerkUserId } = req.auth;
    const { chatId, content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Message content required" });
    }

    // Find sender
    const sender = await User.findOne({ clerkUserId });

    if (!sender) {
      return res.status(404).json({ message: "Sender not found" });
    }

    // Create message
    const message = await Message.create({
      chat: chatId,
      sender: sender._id,
      content,
    });

    // Update lastMessage in chat
    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: message._id,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: "Message sending failed" });
  }
};

// Get all messages of a chat
const fetchMessages = async (req, res) => {
  try {
    const { chatId } = req.params;

    const messages = await Message.find({ chat: chatId })
      .populate("sender", "name email profileImage")
      .sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: "Fetching messages failed" });
  }
};

module.exports = { sendMessage, fetchMessages };
