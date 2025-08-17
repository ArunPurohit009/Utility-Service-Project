const bcrypt = require("bcrypt");
const user = require("../models/User");
const userDetails = require("../model/user-details");

exports.registerUser = async ({ username, password, email, role, address, dob , gender , state, city, pincode, country , serviceType = null}) => {

    const validateExistingUser = await user.findOne({ where: { email } });
    if (validateExistingUser) {
        return { status: false, message: 'User already exists' }
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const transaction = await user.sequelize.transaction();
    const userCreation = await user.create({ username, email, password: hashedPassword, role, dob ,gender , verified : 0 , active : 0 , service_type : serviceType}, { transaction });


    await userDetails.create({
        user_id: userCreation.id, // foreign key
        address,
        state,
        city,
        pincode,
        country 
    }, { transaction });

    await transaction.commit();

    return {
        data: {
            id: user.id,
            username: user.username,
            email: user.email
        }
        ,
        status: true
    };
}