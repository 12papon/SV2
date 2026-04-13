import express from "express";
import { createUser } from "../../controller/user/userControll.js";

const userRouter = express.Router();

userRouter.post("/", createUser);

export default userRouter;
