import { Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const searchMessages = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const { query } = req.query;
    if (!query) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a search query" });
    }

    const messages = await Message.find({
      receiver: userId,
      content: { $regex: query as string, $options: "i" }, // بحث غير حساس لحالة الأحرف
    }).sort({ createdAt: -1 });

    res.json({ success: true, data: messages });
  } catch (error) {
    console.error("Error searching messages:", error);
    res.status(500).json({ success: false, message: "Server error", error });
  }
};
