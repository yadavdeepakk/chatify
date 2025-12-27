const User = require("../models/User");

const syncUser = async (req, res) => {
  try {
    const { userId } = req.auth;
    const { email, name, imageUrl } = req.body;

    let user = await User.findOne({ clerkUserId: userId });

    if (!user) {
      user = await User.create({
        clerkUserId: userId,
        email,
        name,
        profileImage: imageUrl,
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "User sync failed" });
  }
};

module.exports = { syncUser };
