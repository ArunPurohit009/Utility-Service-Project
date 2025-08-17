const utilityService = require("../service/utility-service");
const Joi = require("joi");

exports.getAllUtilityServices = async (req , res) => {

    try{
        const response = await utilityService.returnAllUtilityServices();
        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
         return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });

    }

}


exports.getAllUtilityPersonList = async (req , res) => {

    try{
        const response = await utilityService.returnAllUtilityPersonList(req.user);
        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
         return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });

    }

}

exports.getUtilityPersonDetails = async (req , res) => {

    try{
         const schema = Joi.object({
                    utilityPersonId : Joi.number().required()
                });
                const { error, value } = schema.validate(req.body);
                if (error) {
                    return res.status(400).json({
                        success: false,
                        message: error.details[0].message,
                    });
                }
        const response = await utilityService.returnUtilityPersonDetails(req.body);
        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
         return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });

    }

}