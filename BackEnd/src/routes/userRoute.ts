import express from "express";
import { deleteUser, loginUser, register } from "../controllers/UserControllers.";
import authMiddleWare from "../middleware/auth";

const userRouter=express.Router()

userRouter.post("/register",register)
userRouter.post("/Login",loginUser)
userRouter.delete("/delete/:userId",deleteUser)


export default userRouter;