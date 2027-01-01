import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema({

    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        unique : true,
        required : true,
    },

    storeName : {
        type : String,
        trim : true,
        required : true,
        
    },

    description : {
        type : String,
        trim : true,
        required : true
    },

    status : {
        type : String,
        enum : ["pending" , "approved" , "rejected"],
        default : "pending"

    },

    rejectionReason : {
        type : String,
        default : null
    }

},{timestamps : true})

const sellerModel = mongoose.model("SellerProfile" , sellerSchema)
export default sellerModel