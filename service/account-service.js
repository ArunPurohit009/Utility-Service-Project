const { model } = require("mongoose");
const user = require("../model/user");
const userDetails = require("../model/user-details");


exports.processUserProfile = async ({ message, isApprove, userId }) => {
    const active = 0;
    const verified = 0;
    if (isApprove) {
        const active = 1;
        const verified = 1;
    }

    await user.update({
        notes:message,
        active: active,
        verified:verified
    } , {where : {id:userId}});

    return {
        status:true
    }
}


exports.returnAllUserDetails = async () => {
   
    const allUserDetails = await user.findAll({
        include:[
            {
                model:userDetails
            }
        ]
    });
    return {
        status:true,
        data : allUserDetails
    }
}