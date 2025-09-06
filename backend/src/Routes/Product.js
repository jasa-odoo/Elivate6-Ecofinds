
import express from "express";
import { fetchAllProducts ,postProducts } from "../Controller/Products";


const productRouter = express.Router();

productRouter.get("/",fetchAllProducts);

