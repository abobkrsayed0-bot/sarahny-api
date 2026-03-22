import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../../models/user.model";
import { Request, Response } from "express";

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "Incorrect login information" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect login information" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, {
      expiresIn: "1d",
    });

    return res.status(200).json({ token });
  } catch (err) {
    return res.status(500).json({ message: "Login failed", error: err });
  }
};
