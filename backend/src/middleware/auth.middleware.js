import jwt from "jsonwebtoken"
import { Config } from "../config/config.js";

export  function authUser(req , res , next) {
   
    const token = req.cookies.token ;


    

    if(!token){
        return res.status(401).json({
            message : "unauthorized user",
            success : false
        })
    }

    try{
        const decoded = jwt.verify(token , Config.JWT_SECRET)
  
        

        req.user = decoded.id

        next()


    }catch(err){
    return res.status(401).json({
        message : "invalid token" ,
        success : false
    })
    }

}