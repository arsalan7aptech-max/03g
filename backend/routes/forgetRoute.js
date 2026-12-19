import express from "express"
import { resetPassword, verifyEmail, verifyOtp } from "../controllers/forgetController.js"

const forgetRouter=express.Router()

forgetRouter.post('/verifyemail',verifyEmail)
forgetRouter.post('/verifyotp',verifyOtp)
forgetRouter.post('/resetpassword',resetPassword)

export default forgetRouter