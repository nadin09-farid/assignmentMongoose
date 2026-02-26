import notesModel from "../../DB/Models/Notes.Model.js";
import jwt from 'jsonwebtoken';
import { TOKEN_SIGNATURE } from "../../../config/config.service.js";
import * as DBRepo from '../../DB/db.repository.js';
import mongoose from "mongoose";

export async function createNote(bodyData , headerData) {
    const { authorization } = headerData;
    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);

    const userId = decoded.sub;
    bodyData.userId = userId;

    const note = await DBRepo.create({
        model: notesModel,
        insertedData: bodyData  ,
    });
    return note;
};

export async function updateNote(noteId , bodyData , headerData) {
    const { authorization } = headerData;
    
    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const updatedNote = await DBRepo.findOneAndUpdate({
        model: notesModel,
        filters: {
            _id: noteId,
            userId: userId, 
        },
        updatedData: bodyData,
        options: { new: true },
    });

    return updatedNote;
    
};

export async function replaceDoc(noteId , bodyData , headerData) {

    const { authorization } = headerData;
    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    bodyData.userId = userId;

    const replacedNote = await DBRepo.replaceOne({
        model: notesModel,
        filters: {
            _id: noteId,
            userId: userId,
        },
        replacement: bodyData,
        options: { new: true },
    });

    return replacedNote;
};


export async function updateAll(bodyData , headerData) {
    const { authorization } = headerData;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const { title } = bodyData;
    

    const result = await DBRepo.updateMany({
        model: notesModel,
        filters: { userId },
        updatedData: { title },
    });

    return {
        matchedCount: result.matchedCount,
        modifiedCount: result.modifiedCount,
    };
    
};

export async function deleteNote(noteId, headerData) {

    const { authorization } = headerData;
    
    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const deletedNote = await DBRepo.findOneAndDelete({
        model: notesModel,
        filters: { 
            _id: noteId,
            userId }
    });

    if (!deletedNote) {
        throw new Error("Note not found");
    }

    return deletedNote;
};

export async function getPaginatedNotes(headerData, queryData) {

    const { authorization } = headerData;
    
    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    let page = parseInt(queryData.page) || 1;
    let limit = parseInt(queryData.limit) || 10;
    const skip = (page - 1) * limit;

    const notes = await notesModel
        .find({ userId })
        .sort({ createdAt: -1 })   
        .skip(skip)
        .limit(limit);
    return notes;
};

export async function getByContent(headerData , queryData) {
    const { authorization } = headerData;
    const { content } = queryData;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const note = await notesModel.findOne({
        userId,
        content
    });
    return note;
};

export async function getNoteById(headerData, params) {
    const { authorization } = headerData;
    const { noteId } = params;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const note = await notesModel.findOne({
        _id: noteId,
        userId: userId
    });

    return note;
};

export async function getNotesWithUser(headerData) {
    const { authorization } = headerData;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const notes = await notesModel.find({ userId })
        .select("title userId createdAt")  
        .populate({
            path: "userId",                
            select: "email"                
        });

    return notes;
};

export async function aggregateNotesWithUser(headerData, query) {
    const { authorization } = headerData;
    const { title } = query;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const notes = await notesModel.aggregate([
        { 
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
                title: { $regex: title || "", $options: "i" } 
            }
        },
        {
            $lookup: {
                from: "users",               
                localField: "userId",
                foreignField: "_id",
                as: "userInfo"
            }
        },
        { $unwind: "$userInfo" },
        {
            $project: {
                title: 1,
                content: 1,
                createdAt: 1,
                userId:1,
                "userInfo.name": 1,
                "userInfo.email": 1
            }
        }
    ]);

    return notes;
};

export async function deleteeNote(headerData) {
    const { authorization } = headerData;

    const decoded = jwt.verify(authorization, TOKEN_SIGNATURE);
    const userId = decoded.sub;

    const result = await notesModel.deleteMany({ userId });

    return result;
}