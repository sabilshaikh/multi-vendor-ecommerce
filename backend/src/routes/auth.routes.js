import express from "express"
import { registerUser , loginUser } from "../controllers/auth.controllers.js";
import { registerValidation , loginValidation } from "../validators/auth.validators.js";


const authRouter = express.Router();


authRouter.post("/register" , registerValidation, registerUser )
authRouter.post("/login",loginValidation , loginUser)


export default authRouter