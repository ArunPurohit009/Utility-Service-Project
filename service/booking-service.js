const { model } = require("mongoose");
const bookingDetails = require("../model/booking-details");
const User = require("../model/user");
const { where } = require("sequelize");
const bookingStatus = require("../model/booking_status_types");
const complaint = require("../model/complaint");


exports.returnsAllBookings = async ({ startDate, endDate, userId, userRole }) => {

    const userIdType = userRole == 'Service Provider' ? service_person_id : customer_id;
    const allBookings = await bookingDetails.findAll({
        where: {
            createdAt: {
                [Op.between]: [startDate, endDate]
            },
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
        }
        ]
    })

    return { success: true, data: allBookings };

}


exports.returnsBookingDetails = async ({ bookingId }) => {
    const bookingData = await bookingDetails.findOne({
        where: {
            id: bookingId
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
        }
        ]
    })

    return { success: true, data: bookingData };
}


exports.insertBooking = async ({ customerId, bookingTypeId, servicePersonId, bookingStartDate, bookingEndDate }) => {
    const bookingData = await bookingDetails.create({
        customer_id: customerId,
        service_person_id: servicePersonId,
        booking_type_id: bookingTypeId,
        booking_status: 1,
        booking_start_date: bookingStartDate,
        booking_end_date: bookingEndDate,
    })

    return { success: true, data: bookingData };


}


exports.modifyBookingStatus = async ({ bookingId, bookingStatus, bookingStartDate, bookingEndDate }) => {
    const bookingData = await bookingDetails.update({
        booking_status: bookingStatus,
        booking_end_date: bookingEndDate,
        booking_start_date: bookingStartDate
    }, {
        where: {
            id: bookingId
        }

    })

    return { success: true, data: bookingData };


}


exports.insertComplaint = async ({ bookingId,reason , complaintType }) => {
    const complaintData = await complaint.create({
        booking_details_id: bookingId,
        reason: reason,
        complaint_type: complaintType,
        complaint_status : 'Active'
    })

    return { success: true, data: complaintData };


}

exports.modifyComplaintStatus = async ({ complaintId, remarks , status = 'Closed'}) => {
    const complaintData = await complaint.update({
        complaint_status: status,
        remarks: remarks,
    }, {
        where: {
            id: complaintId
        }

    })

    return { success: true, data: complaintData };


}


