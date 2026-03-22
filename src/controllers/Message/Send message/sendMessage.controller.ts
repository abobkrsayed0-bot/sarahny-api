import { Request, RequestHandler, Response } from "express";
import Message from "../../../models/message.model";
import User from "../../../models/user.model";

// Send anonymous message to a user
export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { content } = req.body;

    const user = await User.findOne({ slug });
    if (!user) return res.status(404).json({ message: "User not found" });

    const message = await Message.create({
      content,
      receiver: user._id,
      sender: null, // لأنه مجهول
    });

    res
      .status(201)
      .json({ message: "Message sent successfully", data: message });
  } catch (err) {
    res.status(500).json({ message: "Failed to send message", error: err });
  }
};
