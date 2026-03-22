import User from "../../../models/user.model";
import { Request, Response } from "express";
import { AuthenticatedRequest } from "../../../../Types/auth";

export const getMe = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
