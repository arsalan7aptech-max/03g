import express from "express"
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/StudentRoute.js";
import ProductRouter from "./routes/ProductRoute.js";
import UserRoutes from "./routes/UserRoute.js";
import cookieParser from "cookie-parser";
import 'dotenv/config';
import forgetRouter from "./routes/forgetRoute.js";


const app = express();
app.use(cookieParser());
app.use(cors(
    {
        origin: process.env.FRONTEND_URL,
        credentials: true 
    }
));
app.use(express.json());
app.use("/uploads",express.static("uploads"));
app.use("/api",studentRoutes);
app.use("/api",ProductRouter);
app.use("/api",UserRoutes);
app.use('/forget',forgetRouter)

app.get("/",(req,res)=>{
    res.send("Welcome to my Server")
})

mongoose.connect(process.env.DB_URL)
.then(()=>{
    console.log("Mongodb Connected")
})
.catch((error)=>{
    console.log("Connection Failed",error)
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is Running on http://localhost:${process.env.PORT}`)
})

