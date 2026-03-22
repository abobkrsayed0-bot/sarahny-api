import { Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const getMessageById = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const messageId = req.params.id;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const message = await Message.findById(messageId);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    // تحقق إن المستخدم هو المستقبل فقط
    if (message.receiver.toString() !== userId) {
      return res
        .status(403)
        .json({
          success: false,
          message: "You are not allowed to view this message",
        });
    }

    res.json({ success: true, data: message });
  } catch (error) {
    console.error("Error getting message:", error);
    res.status(500).json({ success: false, message: "Server error", error });
  }
};
