import express from "express";
import authMiddleware from "../middleware/middleware";

const router = express.Router();

router.get("/user/",fetchUserInfo);