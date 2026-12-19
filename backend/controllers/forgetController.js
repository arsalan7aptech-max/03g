import UserModel from "../models/UserModel.js"
import otpGenerator from 'otp-generator'
const verifyEmail=async (req,res)=>{
    try {
        const {email}=req.body
        const checkUser=await UserModel.findOne({email})
        if(checkUser){
            const otp=await otpGenerator.generate(4,{lowerCaseAlphabets:false,upperCaseAlphabets:false,specialChars:false})
            res.status(200).json({msg:"email found",otp})
        }else{
          res.status(500).json({error:"please register first"})  
        }
        
    } catch (error) {
        res.status(500).json({error})
    }
   
}
const verifyOtp=()=>{}
const resetPassword=()=>{}


export {verifyEmail,verifyOtp,resetPassword}