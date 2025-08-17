const utilityService = require("../model/utiltiy-services");
const user = require("../model/user");
const userDetails = require("../model/user-details");

exports.returnAllUtilityServices = async () => {
    
    const allUtilityService = utilityService.findAll();
    return {
        success : true,
        data : allUtilityService
    }

}

exports.returnAllUtilityPersonList = async ({userData}) => {
    
    const allUtilityPersonList = await user.findAll({where : { active : 1 , service_type : userData.serviceType },
  include: [{
    model: userDetails,
    where: { city: userData.userCity} 
  }]
});
    return {
        success : true,
        data : allUtilityPersonList
    }

}


exports.returnUtilityPersonDetails = async ({userData}) => {
    
    const utilityPersonDetails = await user.findOne({ where : {
      id : userData.utilityPersonId
    },
  include: [{
    model: userDetails,
  }]
});
    return {
        success : true,
        data : utilityPersonDetails
    }

}