import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import authMiddleware from "./src/middleware/middleware.js";
import authRouter from "./src/Routes/Auth.js";

const app = express();
app.use(cors());
app.use(express.json())
dotenv.config();

// app.use("/dashboard" , authMiddleware, )
app.use("/auth",authRouter)


app.listen(3000,()=>{
console.log("server started")
})