import express from "express"
import { registerUser , loginUser, getme, logout } from "../controllers/auth.controllers.js";
import { registerValidation , loginValidation } from "../validators/auth.validators.js";
import {authUser } from "../middleware/auth.middleware.js";


const authRouter = express.Router();


authRouter.post("/register" , registerValidation, registerUser )
authRouter.post("/login",loginValidation , loginUser)
authRouter.get("/getme",authUser,getme)
authRouter.post("/logout",logout)


export default authRouter