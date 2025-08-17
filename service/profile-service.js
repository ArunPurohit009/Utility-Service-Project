const bookingDetails = require("../model/booking-details");
const bookingStatus = require("../model/booking_status_types");
const complaint = require("../model/complaint");
const userDetails = require("../model/user-details");

exports.returnUserDetails = async ({userData}) => {
    
    const userDetailsData = await user.findOne({ where : {
      id : userData.userId
    },
  include: [{
    model: userDetails,
  }]
});
    return {
        success : true,
        data : userDetailsData
    }

}

exports.returnUserBookingDetails = async ({userId, userRole}) => {
    

    const userIdType = userRole == 'Service Provider' ? service_person_id : customer_id;
    const allBookings = await bookingDetails.findAll({
        where: {
            [userIdType]: userId

        },
        include: [{
            model: User,
            as: customer,
        },
        {
            model: User,
            as: provider,
        },
        {
            model: bookingStatus
        },
        {
            model: complaint
        },
        ]
    })

    return { success: true, data: allBookings };

}


exports.returnAllComplaints = async ({bookingIds}) => {
    
    const allComplaints = await complaint.findAll({
        where: {
            booking_details_id : {
                [Op.in]: bookingIds
            }
        },
    })

    return { success: true, data: allComplaints };

}