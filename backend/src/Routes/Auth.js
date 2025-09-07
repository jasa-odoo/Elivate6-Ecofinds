
import express from "express";
import { login , signup,verifyLogin } from "../Controller/Auth.js";
import authMiddleware from "../middleware/middleware.js";

const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/user/me",verifyLogin);



export default authRouter