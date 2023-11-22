import express from "express";
import { authLogin, authSignUp } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/signup", authSignUp);
authRouter.post("/login", authLogin);

export default authRouter;