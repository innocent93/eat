import orderModel from "../models/Ordermodel.mjs";

import userModel from "../models/UserModel.mjs"
import Stripe from "stripe";


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

//placing user order from frontend 
const placeOrder = async (req, res) => {
    
    const frontend_url = "http://localhost:5173"
    try {
        //create new user order
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address:req.body.address
        })
        //save the new order in the database
        await newOrder.save();
        //cleaning the user cartData
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} })
        //using the user item thta is neccessary for the stripe item
        const line_items = req.body.items.map((item) => ({
            price_data: {
                currency: "inr",
                product_data: {
                    name:item.name
                },
                unit_amount:item.price*100*80
            },
            quantity:item.quantity
        }))
//adding one more entry which is deivery charges 2$  multiplies by 80 for inr
        line_items.push({
            price_data: {
                product_data: {
                    name:"Delivery Charges"
                },
                unit_amount:2*100*80
            },
            quantity: 1
        })

        const session = await stripe.checkout.session.create({
            line_items: line_items,
            mode: 'payment',
            success_url: `${frontend_url}/verify?success=true&orderid=${newOrder._id}`,
             cancel_url: `${frontend_url}/verify?success=false&orderid=${newOrder._id}`,
        })
        
        res.json({success:true,session_url:session.url})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

const verifyOrder = async(req, res) => {
    const { orderId, success } = req.body;
    try {
        if (success==="true") {
            await orderModel.findByIdAndUpdate(orderId, { payment: true })
            res.json({success:true,message:"Paid"})
        } else {
            await orderModel.findByIdAndDelete(orderId)
            res.json({success:false,message:"Not Paid"})
        }
    } catch (error) {
        console.log(error);
         res.json({success:false,message:"Error"})
        
    }
}

//user orders for frontend
const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.body.userId })
        res.json({ success: true, data: orders})
    } catch (error) {
       console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export {placeOrder,verifyOrder,userOrders}
