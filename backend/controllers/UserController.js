import UserModel from "../models/UserModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import 'dotenv/config';
export const signup = async (req,res)=>{
    const hashedpassword = await bcrypt.hash(req.body.password,10)
    const newUser = await UserModel.create({
        username: req.body.username,
        email: req.body.email,
        password: hashedpassword
    })
    res.json({message: "User Registered Successfully",newUser})
}

export const Getusers = async (req,res)=>{
    const users = await UserModel.find();
    res.json(users)
}

export const login = async (req,res)=>{
    const {email,password} = req.body;
    const user = await UserModel.findOne({email});
    if(!user){
        return res.status(404).json({error: "User not found"})
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({error: "Invalid Credentials"})
    }
    const token = jwt.sign(
        {_id: user._id, username: user.username, role: user.role},
        process.env.JWT_KEY,
        {expiresIn: "1h"}
    )
    res.cookie("token",token ,{
        httpOnly: true,
        maxAge: 3600000
    });
    res.json({message: "Login Successfully", user,token})
}

export const getuserbyId = async (req,res)=>{
    const user = await UserModel.findById(req.user._id);
    if(!user){
        return res.status(404).json({error: "User not found"})
    }
    res.json({user})
}

export const logout = async (req,res)=>{
    res.clearCookie("token");
    res.json({message: "Logout Successfully"})
}