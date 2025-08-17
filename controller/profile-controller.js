const profileService = require("../service/profile-service");


exports.getUserProfileDetails = async (req , res) => {

    try{
        const userData = await profileService.returnUserDetails(req.body);
        const bookingData = await profileService.returnUserBookingDetails({userId : req.body.userId , userRole:req.user.role});
        return res.status(200).json({
            success : true,
            data : {user : userData , bookingData : bookingData}
        });

    }catch(error){
        console.log(error);
         return res.status(500).json({
            success : true,
            message : "Something went wrong"
        });

    }

}

