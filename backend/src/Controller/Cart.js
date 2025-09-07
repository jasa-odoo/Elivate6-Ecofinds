import { PrismaClient } from '../generated/prisma/index.js';

// const { PrismaClient } = pkg;
const prisma = new PrismaClient()
export const findCartByUserId = async (req, res) => {
  try {
    
    const userId = req.userId;
    
    const cart = await prisma.cart.findMany({
      where: { uid: userId },
      include: {
        listing: {
         
        },
      },
    });
    res.json(cart);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const addCart = async(req , res) =>{
  try {
    const userId = req.userId;
    const listingId = req.body.listingId;
    const quantity = req.body.quantity;
    const cart = await prisma.cart.create({
      data: {
        uid: userId,
        listing: {
          connect: {
            id: listingId,
          },
        },
        quantity: quantity,
      },
    });
    res.json(cart);
  } catch (error) {
    console.log(error + "at Controller/Cart.js");
    res.status(500).json({ message: "Internal server error" });
  }
}
