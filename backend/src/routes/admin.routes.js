import express from "express"
import { authUser } from "../middleware/auth.middleware.js";
import { adminMiddleware } from "../middleware/admin.middleware.js";
import { approveSeller, rejectSeller } from "../controllers/admin.controllers.js";

const adminRouter = express.Router();

adminRouter.patch("/application/:id/approve",authUser,adminMiddleware,approveSeller)
adminRouter.patch("/application/:id/rejection", authUser , adminMiddleware , rejectSeller)


export default adminRouter