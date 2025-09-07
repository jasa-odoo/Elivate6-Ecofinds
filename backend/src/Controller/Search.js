import { PrismaClient } from '../generated/prisma/index.js';

const prisma = new PrismaClient()


export const getProductsByKeywords = async(req ,res)=>{
    try {
        const keywords = req.body;
    const products = await prisma.keyword.findMany({
        where:{
            keyword:keywords
        },
        select:{
            product:{
                select: pid
            }
        }
    })

    if(products){
        res.status(200).json(products)
    }else{
        res.status(400).json({ message: "No products found" });
    }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error on Search.js" });
    }
}