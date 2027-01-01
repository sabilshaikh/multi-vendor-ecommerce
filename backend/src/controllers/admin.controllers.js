import mongoose from "mongoose";
import sellerModel from "../models/sellerProfile.model.js";
import userModel from "../models/user.model.js";

// approve for seller controller
export const approveSeller = async (req, res) => {
  try {
    const sellerProfileId = req.params.id;
    console.log("params ki id", sellerProfileId);

    const sellerProfile = await sellerModel.findById(sellerProfileId);

    if (!sellerProfile) {
      return res.status(404).json({
        message: "seller application not found",
        success: false,
      });
    }

    const user = await userModel.findById(sellerProfile.user);

    if (!user) {
      return res.status(404).json({
        message: "user not found",
        success: false,
      });
    }

    if (sellerProfile.status === "approved") {
      return res.status(409).json({
        message: "application is approved already",
        success: false,
      });
    }

    if (sellerProfile.status === "rejected") {
      return res.status(400).json({
        message: "the application has been rejected please re-apply",
        success: false,
      });
    }

    if (sellerProfile.status === "pending") {
      sellerProfile.status = "approved";
      const updatedSellerProfile = await sellerProfile.save();

      user.role = "seller";
      await user.save();

      return res.status(200).json({
        message: "user application is approved successfully",
        success: true,
        sellerProfile: {
          user: updatedSellerProfile.user,
          storeName: updatedSellerProfile.storeName,
          description: updatedSellerProfile.description,
          status: updatedSellerProfile.status,
          role: user.role,
        },
      });
    }
  } catch (err) {
    return res.status(500).json({
      message: "internal server error",
      success: false,
    });
  }
};

//  reject seller application controller

export const rejectSeller = async (req, res) => {
  try {
    const { reason } = req.body || {};

    const sellerProfileId = req.params.id;

    if(!mongoose.Types.ObjectId.isValid(sellerProfileId)){
        return res.status(400).json({
            message : "invalid application ID",
            success : false
        })
    }


    if(!reason || typeof reason !== "string" || !reason.trim()){
        return res.status(400).json({
            message : "rejection reason is required",
            success : false
        })
    }

    const sellerProfile = await sellerModel.findById(sellerProfileId);



    if (!sellerProfile) {
      return res.status(404).json({
        message: "user application not found",
        success: false,
      });
    }

    const user = await userModel.findById(sellerProfile.user);


    if(sellerProfile.status !== "pending"){

        return res.status(409).json({
            message : `Application is already ${sellerProfile.status}`,
            success : false
        })
    }

    sellerProfile.status = "rejected";
    sellerProfile.rejectionReason = reason.trim();
    await sellerProfile.save()

    return res.status(200).json({
        message : `seller application rejected ${reason.trim()} `,
        success : true,
        data : sellerProfile
    })

  } catch (err) {
    return res.status(500).json({
      message: "internal server error",
      success: false,
    });
  }
};






