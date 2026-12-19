import mongoose from "mongoose";

const forgetSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    otp:{
        type:Number,
        required:true,
    }
},{timestamps:true})

forgetSchema.index({updatedAt:1},{expireAfterSeconds:300})
export default mongoose.model('forget',forgetSchema)