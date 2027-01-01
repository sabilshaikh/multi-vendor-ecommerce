import express from "express"
import { authUser } from "../middleware/auth.middleware.js"
import { sellerValidation } from "../validators/seller.validators.js"
import { applySeller } from "../controllers/seller.controller.js"


const sellerRouter = express.Router()

sellerRouter.post("/application",authUser,sellerValidation,applySeller)



export default sellerRouter