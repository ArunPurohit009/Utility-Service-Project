const Joi = require('joi');
const signUpService = require("../service/signup-service");

exports.signup = async (req, res) => {

    try {

        const validateEmailReq = validateSignUp(req.body);
        if (!validateEmailReq.status) {
            return res.status(400).json({
                success: false,
                message: validateEmailReq.message,
            });
        }

        const response = await signUpService.registerUser(req.body);

        if (!response.status) {
            return res.status(400).json({
                success: false,
                message: response.message,
                data: []
            });
        }
        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: response.data
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "user signup failed kindly contact customer support"
        });
    }

}

let validateSignUp =  (body) => {
    const schema = Joi.object({
        username: Joi.string().min(3).max(30).required(),
        password: Joi.string().min(6).required(),
        email: Joi.string().email().required(),
        phone: Joi.string().pattern(/^(\+91[\-\s]?)?[6-9]\d{9}$/)
    .required(),
        role: Joi.number().valid(1, 2, 3, 4, 5).required(),
        dob: Joi.date().required(),
        gender: Joi.string().required(),
        address: Joi.string().required(),
        state: Joi.string().required(),
        city: Joi.string().required(),
        pincode: Joi.string().pattern(/^[0-9]{6}$/).required(),
        country: Joi.string().required()
    });

    const { error, value } = schema.validate(body);
    if (error) {
        return {
            success: false,
            message: error.details[0].message,
        };
    }
    return {
        success: true,
    };

}