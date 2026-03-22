import { Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const unreadMessages = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const unreadMessages = await Message.find({
      receiver: userId,
      isRead: false,
    }).sort({ createdAt: -1 }); 
    res.json({ success: true, data: unreadMessages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
};
