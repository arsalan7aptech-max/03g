import  jwt from 'jsonwebtoken';
import 'dotenv/config';

const authmiddleware = (req,res,next)=>{
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({error: "Unauthorized"})
    }
    
    const verified = jwt.verify(token,process.env.JWT_KEY);
    if(!verified){
        return res.status(401).json({error: "Unauthorized"})
    }
    req.user = verified;
    next();
}

export default authmiddleware;