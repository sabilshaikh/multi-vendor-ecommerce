import {body , validationResult} from "express-validator"


function validate(req , res , next){
    const errors = validationResult(req)

    if(!errors.isEmpty()){
        return res.status(400).json({
            message : errors.array(),
            success : false
        })
    }

    next()
}


export const sellerValidation = [
    body("storeName")
   .trim()
    .notEmpty()
    .withMessage('Name is required'),


    body("description")
   .trim()
    .notEmpty()
    .withMessage('description is required'),

    validate

]