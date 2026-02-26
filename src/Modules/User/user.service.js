import userModel from "../../DB/Models/User.Model.js";
import { conflictException , notFoundException } from "../../Common/Responses/response.js";
import {hashOperation , compareOperation} from '../../Common/Security/hash.js';
import * as DBRepo from '../../DB/db.repository.js';
import CryptoJS from "crypto-js";
import { ENCRYPTION_KEY , TOKEN_SIGNATURE } from "../../../config/config.service.js";
import jwt from "jsonwebtoken";


export async function signup(bodyData) {

    const {email} = bodyData;
    const isEmail = await DBRepo.findOne({
        model : userModel,
        filters : {email},
    });

    if (isEmail) {
        return conflictException("Email already exists");
    }

    bodyData.password = await hashOperation({plainText : bodyData.password });

    const phoneEncrypted  = CryptoJS.AES.encrypt(
        bodyData.phone ,
        ENCRYPTION_KEY,
    );
    
    bodyData.phone = phoneEncrypted;

    const result = await DBRepo.create({
        model : userModel,
        insertedData : bodyData,
});
    return result;
    
};
export async function login(bodyData)  {

    const {email , password} = bodyData;

    const user = await DBRepo.findOne({model: userModel , filters: {email}});

    if(!user){
        return notFoundException("Invalid INFO");
    }

    const isPasswordValid = await compareOperation({
        plainValue: password,
        hashedValue : user.password,
    }) ;

    if(!isPasswordValid){
        return notFoundException("Invalid INFO");
    }



    const access_token = jwt.sign({sub : user._id} ,TOKEN_SIGNATURE ,{
        // expiresIn : 60*60,
    }
);
    return access_token;
    
};
export async function getUserProfile(headerData) {
    const token = headerData?.authorization;

    if (!token) {
        throw new Error("JWT must be provided in the authorization header");
    }
    const verifiedToken = jwt.verify(token, TOKEN_SIGNATURE);
    return verifiedToken.sub;
};
export async function update(userId, bodyData) {

    if (bodyData.email) {
        const isEmailExist = await DBRepo.findOne({
            model: userModel,
            filters: { email: bodyData.email },
        });

        if (isEmailExist && isEmailExist._id.toString() !== userId) {
            return conflictException("Email already exists");
        }
    }

    return await DBRepo.findByIdAndUpdate({
        model: userModel,
        id: userId,
        updatedData: bodyData,
        options: { new: true },
    });
};
export async function deleteUser(userId) {

    const deletedUser = await DBRepo.findByIdAndDelete({
        model: userModel,
        id: userId,
    });

    if (!deletedUser) {
        throw new Error("User not found or already deleted");
    }

    return deletedUser;
};

export async function getUserData(userId) {

    const user = await DBRepo.findById({
        model: userModel,
        id: userId,
    });

    if (!user) throw new Error("User not found");

    return user;
}


















