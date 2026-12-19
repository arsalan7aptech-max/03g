
import express  from 'express';
import { Getusers, signup,login,getuserbyId,logout } from '../controllers/UserController.js';
import authmiddleware from '../middlewares/authmiddleware.js';

const UserRoutes = express.Router();

UserRoutes.post("/users",signup)
UserRoutes.get("/users",Getusers)
UserRoutes.get("/check",authmiddleware,getuserbyId)
UserRoutes.post("/login",login)
UserRoutes.post("/logout",authmiddleware,logout)

export default UserRoutes