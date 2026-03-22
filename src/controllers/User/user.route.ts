import { Router } from "express";
import { verifyToken } from "../../middlewares/auth.middleware";
import { getMe } from "./Get me/GetMe.controller";
import { deleteUser } from "./Delete user/deleteUser.controller";
import { getAllUsers } from "./Get All users/GetAllUsers.controller";


// import { getMe } from "./Get me/GetMe.controller";
// import { deleteUser } from "./Delete user/deleteUser.controller";
// import { getAllUsers } from "./Get All users/GetAllUsers.controller";
// import { verifyToken } from "../../middlewares/auth.middleware";

const userRouter = Router();

//Me
userRouter.get("/me", verifyToken, getMe);

//Delete User
userRouter.delete("/:id", verifyToken, deleteUser);

//All Users
userRouter.get("/users", verifyToken, getAllUsers);

export default userRouter;
