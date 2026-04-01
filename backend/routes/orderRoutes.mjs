import express from 'express'
import auth from '../middleware/auth.mjs'
import { placeOrder, userOrders, verifyOrder } from '../controllers/orderController.mjs'
import authMiddleware from '../middleware/auth.mjs';


const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder)
orderRouter.post("/verify", verifyOrder)
orderRouter.post("/userorder",authMiddleware,userOrders)

export default orderRouter;