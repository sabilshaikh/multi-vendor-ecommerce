// register user controller
import userModel from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import {Config} from "../config/config.js"


// registration controller

export const registerUser = async (req , res) => { 

try{

        const {name , email , password} = req.body ;

        const isUserExists = await userModel.findOne({
            email
        })

        if(isUserExists){
            return res.status(409).json({
                success : false,
                message : "user already exists with this email"
            })
        }
        const salt = 10

        const hash = await bcrypt.hash(password , salt)

        const user = await userModel.create({
            name ,
            email ,
            password : hash
        })

        const token = jwt.sign(
            {id : user._id },
            Config.JWT_SECRET,
            {expiresIn : "8h" ,}


        )

        res.cookie("token" , token ,{
            httpOnly : true,
            secure : process.env.NODE_ENV === "production",
            sameSite : "lax",
            maxAge : 8 * 60 *  60 * 1000
        })

        return res.status(201).json({
            success : true,
            message : "user registered successfully",
            user : {
                name : user.name,
                email : user.email
            }

        })




}catch(err){
    return res.status(500).json({
        message : err.message
    })
}




}

// login controller


export const loginUser = async (req , res) => {

 try{
   const {email , password} = req.body;

    const isUserExists = await userModel.findOne({email : email}).select("+password")

    if(!isUserExists){
        return res.status(401).json({
            success : false,
            message : "invalid email or password"
        })
    }
       
    const isPasswordValid = await bcrypt.compare(password , isUserExists.password)

    if(!isPasswordValid){
        return res.status(401).json({
            success : false,
            message : "invalid email or password"
        })
    }

    const token = jwt.sign(
        {id : isUserExists._id},
        Config.JWT_SECRET,
        {expiresIn : "8h"}
    )

    res.cookie("token" , token , {
        httpOnly : true,
        secure : process.env.NODE_ENV === "production",
        sameSite : "lax",
        maxAge : 8 * 60 * 60 * 1000,
    })


    return res.status(200).json({
        success : true,
        message : "user logged in successfully",
        user : {
            name : isUserExists.name,
            email : isUserExists.email

        }
    })

 }catch(err){
    return res.status(500).json({
        success : false,
    message: "Internal server error"
    })
 }

}

// getMe controller 

export const getme = async (req , res) => {
   
    try{

         const user_id = req.user;

    const user = await userModel.findById(user_id)

    if(!user){
        return res.status(404).json({
            message : "user not found",
            success : false
        })
    }
    
    return res.status(200).json({
        message : "user fetched successfully",
        success : true,
        user : {
            name : user.name,
            email : user.email,
            role : user.role
        }

    })
    }catch(err){
        return res.status(500).json({
            message : "internal server error",
            success : false
        })
    }


}

// logout controller

export const logout = async (req , res) => {
  try{

    
 res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
})

    return res.status(200).json({
        message : "user logged out successfully",
        success : true
    })
  }catch(err){
    return res.status(500).json({
        message : "internal server error",
        success : false
    })
  }
}