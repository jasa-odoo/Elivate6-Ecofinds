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

export const updateUserInfo = async(req ,res )=>{
    const userId = req.userId;
    const {name, email, password, phone, address, gender, dob, image} = req.body;
    try {
        const user = await prisma.user.update({
            where: {
                uid: userId
            },
            data: {
                name,
                email,
                password,
                phone,
                address,
                gender,
                dob,
                image
            }
        })
        res.status(201).json({
            message : "User updated!",
            user,
        })
    } catch (error) {
        console.log(error + "Something went wrong at (controller/User.js)!");
        res.status(500).json({
            message : "Something went wrong at Backend ",
        })
    }
}
