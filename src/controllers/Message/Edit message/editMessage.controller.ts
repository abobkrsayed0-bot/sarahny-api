import { Response } from "express";
import Message from "../../../models/message.model";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const editMessage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;       
    const { content } = req.body;    


    if (!content) {
      return res
        .status(400)
        .json({ success: false, message: "Content is required" });
    }

    const message = await Message.findOneAndUpdate(
    { _id: id, receiver: req.user?.id },
    { content },
    { new: true }
    );
    if (!message) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }


    res.json({
      success: true,
      message: "Message updated successfully",
      data: message,
    });
  } catch (error) {
    console.error("Error editing message:", error);
    res.status(500).json({ success: false, message: "Server error", error });
  }
};





