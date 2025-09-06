import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import authMiddleware from "./src/middleware/middleware";

const app = express();
app.use(cors());

dotenv.config();

app.use("/dashboard" , authMiddleware , )
app.use("/auth",)
