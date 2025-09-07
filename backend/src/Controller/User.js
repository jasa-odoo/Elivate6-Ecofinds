import { PrismaClient } from '../generated/prisma/index.js';

// const { PrismaClient } = pkg;
const prisma = new PrismaClient()


export const fetchUserInfo = async (req, res) => {
    const userid = req.userId;
    try {
    // const user = await User.findById(userid);
    
    const user =await prisma.user.findFirst({
        where:{
            uid:userid
        }
    })
    res.status(201).json({
        message : "User found!",
        userDetails,
    })
    } catch (error) {
        console.log(error + "Something went wrong at UserController!");
        res.status(500).json({
            message : "SSomething went wrong at Backend",
        })
    }
}
