import dotenv from "dotenv";
import express, { Router } from "express";
import cors from "cors";
import authMiddleware from "./src/middleware/middleware.js";
import authRouter from "./src/Routes/Auth.js";
import user_router from "./src/Routes/User.js";
import { productRouter } from "./src/Routes/Product.js";

const app = express();
app.use(cors());
app.use(express.json())
dotenv.config();

// app.use("/dashboard" , authMiddleware, )
app.use("/products",productRouter);
app.use("/auth",authRouter);
app.use("/user",authMiddleware,user_router)

// app.post("/test" , (req,res)=>{
//     res.status(404).json({message : "hello"})
// }
// )
app.listen(3000,()=>{
console.log("server started")
})