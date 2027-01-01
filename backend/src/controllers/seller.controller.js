import userModel from "../models/user.model.js";
import sellerModel from "../models/sellerProfile.model.js";

// apply for seller controller

export const applySeller = async (req, res) => {
  try {
    const { storeName, description } = req.body;

    const user_id = req.user;

    const isUserExists = await userModel.findById(user_id);

    if (!isUserExists) {
      return res.status(404).json({
        message: "user not found",
        success: false,
      });
    }

    if (isUserExists.role === "seller") {
      return res.status(409).json({
        message: "you are already seller",
        success: false,
      });
    }
    if (isUserExists.role === "admin") {
      return res.status(403).json({
        message: "you are admin you can't apply for seller role",
        success: false,
      });
    }

    const findProfile = await sellerModel.findOne({ user: user_id });

    if (findProfile) {
      if (findProfile.status === "pending") {
        return res.status(409).json({
          message: "application is pending",
          success: false,
        });
      }

      if (findProfile.status === "approved") {
        return res.status(409).json({
          message: "application is approved",
          success: false,
        });
      }


if(findProfile.status === "rejected"){
        
    findProfile.storeName = storeName;
    findProfile.description = description;
    findProfile.status = "pending";


    await findProfile.save()




    return res.status(200).json({
        message : "seller application submitted successfully",
        success : true,
        sellerProfile : {
            user : user_id,
            storeName : findProfile.storeName,
            description : findProfile.description,
            status : findProfile.status
        }
    })



}


    return res.status(409).json({
        message : "invalid seller application status",
        success : false
    })
      
} else{
const newSeller = await sellerModel.create({
    user : user_id,
    storeName : storeName,
    description : description,
    
})

return res.status(201).json({
    message : "seller application submitted successfully",
    success : true,
    sellerProfile : {
        user : user_id,
        storeName : newSeller.storeName,
        description : newSeller.description,
        status : newSeller.status,

    }
})
}

  } catch (err) {
    return res.status(500).json({
      message: "internal server error",
      success: false,
    });
  }
};

