import mongoose from "mongoose"
import { Config } from "./config.js"

async function connectToDB() {

   await mongoose.connect(Config.MONGO_URI)
    console.log("database connected successfully");
    
    
}

export default connectToDB