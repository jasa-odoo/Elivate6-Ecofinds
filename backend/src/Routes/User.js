import express from "express";
import authMiddleware from "../middleware/middleware.js";
import { findCartByUserId } from "../Controller/Cart.js";

const user_router = express.Router();

// user_router.get("/details",fetchUserInfo);
user_router.get("/cart",authMiddleware,findCartByUserId)



export default user_router;