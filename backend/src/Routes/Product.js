
import express from "express";
import { fetchAllProducts ,postProducts } from "../Controller/Products.js";


export const productRouter = express.Router();

productRouter.get("/",fetchAllProducts);

