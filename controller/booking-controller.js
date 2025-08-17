const Joi = require("joi");
const { start } = require("pm2");
const bookingService = require("../service/booking-service");

exports.getAllBookings = async (req ,res) => {
    try{

        const schema  = Joi.object({
            startDate : Joi.date().required(),
            endDate : Joi.date().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.returnsAllBookings({startDate : req.body.startDate , endDate : req.body.endDate , userId : req.body.userId , userRole:req.user.role})

        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}


exports.getBookingDetails = async (req ,res) => {
    try{

        const schema  = Joi.object({
            bookingId : Joi.number().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.returnsBookingDetails({bookingId : req.body.bookingId})

        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}

exports.registerBooking = async (req , res) => {
    try{
        const schema  = Joi.object({
            customerId : Joi.number().required(),
            bookingTypeId : Joi.number().required(),
            servicePersonId : Joi.number().required(),
            bookingStartDate : Joi.date().required(),
            bookingEndDate : Joi.date().required(),
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.insertBooking(req.body);

        return res.status(200).json({
            success : true,
            data : response.data
        });
        

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}

exports.updateBooking = async (req , res) => {
    try{
        const schema  = Joi.object({
            bookingId : Joi.number().required(),
            bookingStatus : Joi.string().required(),
            bookingStartDate : Joi.date().required(),
            bookingEndDate : Joi.date().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.modifyBookingStatus({bookingId : req.body.bookingId , bookingStatus : req.body.bookingStatus ,bookingStartDate : bookingStartDate ,bookingEndDate : bookingEndDate});
        
        return res.status(200).json({
            success : true,
            data : response.data
        });
        

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}

exports.registerComplaint = async (req ,res) => {
    try{
        const schema  = Joi.object({
            bookingId : Joi.number().required(),
            reason : Joi.string().required(),
            complaintType : Joi.string().required(), 
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.insertComplaint({bookingId : req.body.bookingId ,reason : req.body.reason ,complaintType : req.body.complaintType});
        
        return res.status(200).json({
            success : true,
            data : response.data
        });
        

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}


exports.updateComplaint = async (req ,res) => {
    try{
        const schema  = Joi.object({
            complaintId : Joi.number().required(),
            remarks : Joi.string().required(),
            complaintStatus : Joi.string(), 
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.modifyComplaintStatus({complaintId : req.body.complaintId ,remarks : req.body.remarks ,status :  req.body.complaintStatus});
        
        return res.status(200).json({
            success : true,
            data : response.data
        });
        

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}


exports.getAllComplaints = async (req ,res) => {
    try{

        const schema  = Joi.object({
            startDate : Joi.date().required(),
            endDate : Joi.date().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.returnsAllBookings({startDate : req.body.startDate , endDate : req.body.endDate , userId : req.body.userId})

        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}


exports.getBookingDetails = async (req ,res) => {
    try{

        const schema  = Joi.object({
            bookingId : Joi.number().required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await bookingService.returnsBookingDetails({bookingId : req.body.bookingId})

        return res.status(200).json({
            success : true,
            data : response.data
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "something went wrong"
        });
    }
}