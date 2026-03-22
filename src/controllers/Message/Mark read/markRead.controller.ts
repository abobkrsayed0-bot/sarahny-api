import { Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const markMessageAsRead = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const messageId = req.params.id;

    const message = await Message.findById(messageId);
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }


    if (message.receiver.toString() !== req.user?.id) {
      return res
        .status(403)
        .json({
          success: false,
          message: "You are not allowed to mark this message as read",
        });
    }

    if (!message.isRead) {
      message.isRead = true;
      await message.save();
    }

    res.json({
      success: true,
      message: "Message marked as read",
      data: message,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};
