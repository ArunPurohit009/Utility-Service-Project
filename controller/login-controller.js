const loginService = require("../service/login-service");
const Joi = require("joi");

exports.login = async (req, res) => {
    try {

        const schema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().required(),
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const response = await loginService.loginUser(req.body);
        if (!response.status) {
            return res.status(400).json({
                success: false,
                message: response.message,
                data: []
            });
        }
        return res.status(201).json({
            success: true,
            message: 'User login successfully',
            data: response.data
        });

    } catch {

    }
}