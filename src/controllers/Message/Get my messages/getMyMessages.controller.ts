import { Request, RequestHandler, Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const getMyMessages: RequestHandler = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const messages = await Message.find({ receiver: userId })
      .select("content createdAt  -_id")
      .sort({ createdAt: -1 });

    res.status(200).json({ messages });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching messages",
      error: (err as Error).message,
    });
  }
};
