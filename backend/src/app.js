import express from "express"

// Routes
import authRouter from "./routes/auth.routes.js"
import sellerRouter from "./routes/seller.routes.js";
import adminRouter from "./routes/admin.routes.js";

//  cookie-parser
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser())



app.use(express.json())
app.use("/api/auth",authRouter)
app.use("/api/seller", sellerRouter)
app.use("/api/admin",adminRouter)

export default app