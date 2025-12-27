// backend/controllers/notificationController.js
import { sendEmail } from "../services/emailService.js";

export const testEmail = async (req, res) => {
  try {
    const { to } = req.body;

    await sendEmail({
      to,
      subject: "Test interview reminder",
      text: "This is a test email from your Interview Prep project.",
      html: "<p>This is a <b>test</b> email from your Interview Prep project.</p>",
    });

    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ message: error.message });
  }
};

