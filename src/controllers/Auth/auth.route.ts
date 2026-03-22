import { Router } from "express";
import { registerValidation } from "../../Validators/validators";
import { validateRequest } from "../../middlewares/validateRequest";
import { registerUser } from "./Register/Register.controller";
import { loginUser } from "./Login/login.controller";


const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", registerValidation, validateRequest, registerUser);

// POST /api/auth/login
authRouter.post("/login", loginUser);


export default authRouter;
