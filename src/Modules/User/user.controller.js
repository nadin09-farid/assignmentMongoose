import express from 'express';
import { login, signup, update , getUserProfile , deleteUser , getUserData} from './user.service.js';
import { successResponse } from '../../Common/Responses/response.js';

const userRouter = express.Router();

userRouter.post('/signup' , async (req , res) => {
    const result =  await signup(req.body);
    return successResponse({res , 
        message: "added successfully",
        statusCode: 201 , data : result});

});
userRouter.post('/login' , async (req , res) => {
    const result =  await login(req.body);
    return successResponse({res ,
        message: "Login successful"
        , statusCode: 201 , data : result});

});
userRouter.patch('/update', async (req, res) => {
    try {
        const userId = await getUserProfile(req.headers);
        const result = await update(userId, req.body);
        return successResponse({
            res,
            message: "User updated successfully",
            data: result,
        });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});
userRouter.delete("/delete", async (req, res) => {
    try {
        const userId = await getUserProfile(req.headers);
        const result = await deleteUser(userId);
        return successResponse({
            res,
        });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});
userRouter.get("/getbyId", async (req, res) => {
    try {
        const userId = await getUserProfile(req.headers);
        const user = await getUserData(userId);
        return successResponse({
            res,
            message: "User profile retrieved successfully",
            data: user,
        });
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
});



















export default userRouter;