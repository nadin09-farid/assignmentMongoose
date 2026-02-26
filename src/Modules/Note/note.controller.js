import express from 'express';
import { createNote , updateNote , replaceDoc, updateAll ,deleteNote ,getPaginatedNotes, getNoteById, getByContent , getNotesWithUser  , aggregateNotesWithUser , deleteeNote} from './note.service.js';
import {successResponse} from '../../Common/Responses/response.js';

const noteRouter = express.Router();

noteRouter.post('/' , async(req , res) => {
    const result = await createNote(req.body, req.headers);
    return successResponse({
        res,
        statusCode: 201,
        data: result,
    });

});


noteRouter.patch('/all' , async (req , res) => {
    const result = await updateAll(
        req.body,
        req.headers
    );
    return res.json({msg : "All notes updated" });
});


noteRouter.patch('/:noteId' , async(req , res) => {
    const { noteId } = req.params;

    const result = await updateNote(
        noteId,
        req.body,
        req.headers
    );

    return successResponse({
        res,
        statusCode: 200,
        data: result,
    });

});

noteRouter.put('/replace/:noteId' , async(req , res) => {

    const { noteId } = req.params;

    const result = await replaceDoc(
        noteId,
        req.body,
        req.headers
    );

    return successResponse({
        res,
        statusCode: 201,
        data: result,
    });
});

noteRouter.get("/paginate-sort", async (req, res) => {
    const result = await getPaginatedNotes(req.headers, req.query);

    return successResponse({
        res,
        statusCode: 200,
        data: result
    });
});


noteRouter.get('/note-by-content' , async(req , res) =>{

    const result = await getByContent(req.headers , req.query);
    return successResponse({
        res ,
        statusCode: 200 , 
        data: result
    });
});

noteRouter.get("/note-with-user", async (req, res) => {
    const result = await getNotesWithUser(req.headers);

    return successResponse({
        res,
        data: result
    });
});

noteRouter.get("/aggregate", async (req, res) => {
    const result = await aggregateNotesWithUser(req.headers, req.query);

    return successResponse({
        res,
        data: result
    });
});

noteRouter.get("/:noteId" , async(req , res) => {
    const result = await getNoteById(req.headers , req.params);
    return successResponse({
        res , 
        statusCode:200,
        data: result
    });
});

// delete note by userID from token question : 11
noteRouter.delete("/deleteNote", async (req, res) => {
    const result = await deleteeNote(req.headers);

    return res.json({msg : 'Deleted'});
});

// delete note by noteID question : 5
noteRouter.delete("/:noteId", async (req, res) => {
    const { noteId } = req.params;

    const result = await deleteNote(noteId, req.headers);

    return successResponse({
        res,
        statusCode: 200,
        data: result
    });
});
export default noteRouter;