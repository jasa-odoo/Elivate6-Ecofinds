import User from "user-schema-path";
import bcrypt from "bcrypt";

export const login = async(req ,res) =>{
    const { email, password } = req.body;
    const verifyUser = User.findOne({ email });
    if(!verifyUser){
        return res.status(404).json({
            "message" : "User not found , try Sign-up",
        })
    }
    const verifyPassword = await bcrypt.compare(password , verifyUser.password);
    if(!verifyPassword){
        return res.status(404).json({
            "message" : "Password does not match",
        })
    }
    const token = await verifyUser.generateAuthToken();
    res.status(200).json({
        "message" : "Login Successfull",
        "token" : token
    })
}

export const signup = async(req ,res) =>{
    const { email , password } = req.body;
    const verifyUser = User.findOne({ email });
    if(verifyUser){
        return res.status(404).json({
            "message" : "User already exists",
        })
    }
    const hashedPassword = await bcrypt.hash(password , 10);
    const newUser = new User({
        email : email,
        password : hashedPassword
    });
    const savedUser = await newUser.save();
    const token = await savedUser.generateAuthToken();
    res.status(200).json({
        "