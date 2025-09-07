import { PrismaClient } from '../generated/prisma/index.js';
import generateKeywords from '../Utils/Keywords.js'

const prisma = new PrismaClient()


export const getProductsByKeywords = async(req ,res)=>{
    try {
    const {SearchString} = req.body;
    const keywords = generateKeywords(SearchString);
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