
import express from "express";
import { login, signup } from "../controllers/Auth.js";
import { verifyLogin } from "../Controller/Auth.js";

const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/user/me",verifyLogin);