import userModel from "../models/user.model.js"

export const adminMiddleware = async (req , res , next) => {
try{

    const user_id = req.user

    const isUserExists = await userModel.findById(user_id)

    if(!isUserExists){
        return res.status(401).json({
            message : "unauthorized"
        })
    }

    if(isUserExists.role !== "admin"){
        return res.status(403).json({
            message : "forbidden",
            success : false
        })

    }


    next()
}catch(err){
    return res.status(500).json({
        message : "internal server error",
        success : false
    })
}
}