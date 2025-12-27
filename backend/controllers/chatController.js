const Chat = require("../models/Chat");
const User = require("../models/User");

// Create or get one-to-one chat
const accessChat = async (req, res) => {
  try {
    const { userId: clerkUserId } = req.auth;
    const { otherUserId } = req.body;

    // Find current user in DB
    const currentUser = await User.findOne({ clerkUserId });
    const otherUser = await User.findById(otherUserId);

    if (!currentUser || !otherUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if chat already exists
    let chat = await Chat.findOne({
      participants: {
        $all: [currentUser._id, otherUser._id],
      },
    }).populate("participants", "-__v");

    if (chat) {
      return res.status(200).json(chat);
    }

    // Create new chat
    chat = await Chat.create({
      participants: [currentUser._id, otherUser._id],
    });

    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({ message: "Chat access failed" });
  }
};

// Get all chats of logged-in user
const fetchChats = async (req, res) => {
  try {
    const { userId: clerkUserId } = req.auth;

    const currentUser = await User.findOne({ clerkUserId });

    const chats = await Chat.find({
      participants: currentUser._id,
    })
      .populate("participants", "-__v")
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: "Fetching chats failed" });
  }
};

module.exports = { accessChat, fetchChats };
