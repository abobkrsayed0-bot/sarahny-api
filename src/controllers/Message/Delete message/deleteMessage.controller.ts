import { Request, Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const deleteMessage = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { id } = req.params;

    const message = await Message.findOne({ _id: id, receiver: req.user?.id });

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.receiver?.toString() !== req.user?.id) {
      return res
        .status(403)
        .json({ message: "You can only delete messages you received." });
    }

    await message.deleteOne();

    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
