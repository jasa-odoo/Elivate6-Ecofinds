import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const login = async (req ,res)=>{
    const {email , password} = req.body;
    // const user = await User.findOne({email});
    if(!user){
        return res.status(404).json({msg:"User not found , try Signup"});
    }
    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch){
        return res.status(400).json({msg:"Invalid credentials"});
    }
    const token = jwt.sign({id:user.id} , process.env.SECRET_JWT , {expiresIn: "30d"});
    res.status(200).json({ token, user, messege: "Login Successfull , Redirecting..." });

}

export const signup = async (req , res)=>{
    const {username , email , password} = req.body;
    // const user = await User.findOne({email});
    if(user){
        return res.status(400).json({msg:"User already exists , try Login"});
    }
    const hashedPassword = await bcrypt.hash(password , 10);
    // const newUser = new User({username , email , password:hashedPassword});
    // await newUser.save();
    const token = jwt.sign({id:newUser.id} , process.env.SECRET_JWT , {expiresIn: "30d"});
}

export const verifyLogin = async(req,res)=>{
    
}
