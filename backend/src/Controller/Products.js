import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();
import generateKeywords from "../Utils/Keywords";

export const fetchAllProducts = async (req, res) => {
  try {
    const products = Product.findAll();
    res
      .status(202)
      .json({ message: "Products fetched successfully", products: products });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const postProducts = async (req, res) => {
  try {
    const product_details = req.body;

    const product = await prisma.listing.create({
      data: {
        product_details,
      },
    });

    const keywords = generateKeywords(
      product.title,
      product.description + product.category
    );

    for (const word of keywords) {
      await prisma.keyword.create({
        data: {
          keyword: word,
          pid: product.id,
        },
      });
    }

    res
      .status(201)
      .json({ message: "Product added successfully", product: product });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};
