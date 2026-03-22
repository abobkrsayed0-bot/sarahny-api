import express, { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import userRouter from "./src/controllers/User/user.route";
import messageRouter from "./src/controllers/Message/message.route";
import dotenv from "dotenv";
import authRouter from "./src/controllers/Auth/auth.route";
import helmetMiddleware from "helmet";
import cors from "cors"
import rateLimit from "express-rate-limit";


dotenv.config();
const app = express();

app.use(helmetMiddleware());

app.use(cors()); 


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100,         
  message: { 
    error: "Too many requests from this IP, please try again later." 
  },                      
});

app.use(limiter); 
app.use(express.json());




app.use("/api/auth", authRouter);

app.use("/api/messages", messageRouter);

app.use("/api/user", userRouter);




const DB_NAME = "sarhne";
mongoose
  .connect(`mongodb://127.0.0.1:27017/${DB_NAME}`)
  .then(() => {
    console.log("Connected to MongoDB");
  })

  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });


const PORT = 3000;
// app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
//   console.log(err.stack);
//   res.status(400).send(err.message);
// });

app.listen(PORT, () => {
  console.log("Server is running on port 3000, http://localhost:3000");
});
function helmet(): any {
  throw new Error("Function not implemented.");
}

