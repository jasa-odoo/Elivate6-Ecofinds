
import express from "express";
import { login , signup,verifyLogin } from "../Controller/Auth.js";

const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/user/me",verifyLogin);
authRouter.post("/test",(req ,res)=>{
    res.status(201).json({"message" :"Hello there"})
});


export default authRouter