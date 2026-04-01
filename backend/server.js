import express from 'express'
import cors from "cors";
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
dotenv.config();




import connectDB from './config/db.js'


import foodRouter from './routes/foodRoute.mjs';
import userRouter from './routes/Userroutes.mjs';
import cartRouter from './routes/CartRoutes.mjs';
import orderRouter from './routes/orderRoutes.mjs';





//app congfig
const app = express()
const port = process.env.PORT || 5000;

//middleware

// Middlewares
app.use(cors());
app.use(express.json()); // To parse JSON data in the req.body
app.use(express.urlencoded({ extended: true })); // To parse form data in the req.body
app.use(cookieParser());






//api endpoint
app.use("/api/food", foodRouter)
app.use("/api/user", userRouter)
app.use("/api/cart", cartRouter)
app.use("/api/order",orderRouter)
//to show our images in the frontend
app.use("/images",express.static('uploads'))


// const port = process.env.PORT || 5000;


//db
connectDB();





app.get("/", (req, res) => {
    res.send("APi is working")
});


app.listen(port, () => {
    console.log(`server started on http:localhost:${port}`);
    
})