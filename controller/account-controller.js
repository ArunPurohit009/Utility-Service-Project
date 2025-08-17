const Joi = require("joi");
const accountService = require("../service/account-service");

exports.approveOrRejectUser = async (req , res) => {
    try{
        const schema = Joi.object({
            message : Joi.string().required(),
            isApprove : Joi.bool().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }
        const userUpdated = await accountService.processUserProfile(req.body);
        return res.status(200).json({
            success : true,
            message : "User profile process successfully"
        });
    }catch(error){ 
        console.log(error);
        return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });
    }
}



exports.getAllUserDetails = async (req , res) => {
    try{

        const allUserDetails = await accountService.returnAllUserDetails();
        return res.status(200).json({
            success : true,
            data: allUserDetails
        });
    }catch(error){ 
        console.log(error);
        return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });
    }
}