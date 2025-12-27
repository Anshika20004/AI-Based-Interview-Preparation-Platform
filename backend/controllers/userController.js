// backend/controllers/userController.js
import User from "../models/User.js";

// UPDATE PROFILE (skills, targetRole, experience)
export const updateProfile = async (req, res) => {
  try {
    const { skills, targetRole, experience } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { skills, targetRole, experience },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Profile updated",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPLOAD RESUME
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // simple local path; future me Cloudinary/S3 use kar sakti ho
    const resumeUrl = `/uploads/${req.file.filename}`;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.resumeUrl = resumeUrl;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Resume uploaded",
      resumeUrl,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
