import express from "express";
import {
  createUser,
  getUser,
  userUpdate,
} from "../../controller/user/userControll.js";

const userRouter = express.Router();

userRouter.get("/:id", getUser);
userRouter.post("/", createUser);
userRouter.patch("/:id", userUpdate);

export default userRouter;
