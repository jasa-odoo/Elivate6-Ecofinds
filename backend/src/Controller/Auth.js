import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// import { PrismaClient } from '../generated/prisma'
// import { PrismaClient } from '@prisma/client';
import { PrismaClient } from "../generated/prisma/index.js";

// const { PrismaClient } = pkg;
const prisma = new PrismaClient()

export const login = async (req ,res)=>{
    
try {
        const {email , password} = req.body;
        const user = await prisma.user.findFirst({
            where:{
                email:email
            }
        })
        if(!user){
            return res.status(404).json({message:"User not found , try Signup"});
        }
        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch){
            return res.status(403).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({id:user.id} , process.env.SECRET_JWT , {expiresIn: "30d"});
        res.status(200).json({ token, user, message: "Login Successfull , Redirecting..." });
} catch (error) {
  
    res.status(500).json({message:"internal server error"})
}

}

export const signup = async (req , res)=>{
    
try {
        const {name , email , password} = req.body;
        
        const user =await prisma.user.findFirst({where:{email:email}})
        if(user){
            return res.status(404).json({message:"User already exists , try Login"});
        }
        const hashedPassword = await bcrypt.hash(password , 10);
        // const newUser = new User({username , email , password:hashedPassword});
        // await newUser.save();
        const newUser= await prisma.user.create({
            data:{
                name , email , password:hashedPassword
            }
        })
    
        const token = await jwt.sign({id:newUser.id} , process.env.SECRET_JWT , {expiresIn: "30d"});
        res.status(200).json({token})
} catch (error) {
    console.log(error)
    return res.status(500).json({message:"something went wrong"})
}

}

export const verifyLogin = async (req, res) => {
  res.status(404).json({ message: "hi" });
};
