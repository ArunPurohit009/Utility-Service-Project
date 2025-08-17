const Joi = require('joi');
const bcrypt = require("bcrypt");
const user = require("../model/user");
const userDetails = require("../model/user-details");
const jwt = require('jsonwebtoken')
require("dotenv").config();

exports.loginUser = async ({email , password}) =>  {
 
    const isUserExists = await user.findOne({where:{email}});
    if(!isUserExists){
        return {status : false , 'message' : 'user does not exists kindly sign-up'};
    }
    const userDetailsData  = userDetails.findOne({where:{user_id:isUserExists.id}})
    const isValidPassword = await bcrypt.compare(isUserExists.password , password)
    if(!isValidPassword){
        return {status : false , message : 'Entered password is incorrect'};
    }
 
    const token = jwt.sign({
        email: isUserExists.email , id: isUserExists.id , role: isUserExists.role , userCity:userDetailsData.city , userState : userDetailsData.state ,serviceType : isUserExists.service_type
    } , process.env.JWT_SECRET , {expiresIn : "7d"})

    user.password = undefined;
    user.token = token;
    return {status : true  , data : user};

}