import express from 'express';
import {SERVER_PORT} from '../config/config.service.js';
import { testDBConnection } from './DB/connection.js';
import { globalErrHandling } from './Common/Responses/response.js';
import userRouter from './Modules/User/user.controller.js';
import noteRouter from './Modules/Note/note.controller.js';
async function bootstrap() { 

    const app = express();    
    const port = SERVER_PORT;
    await testDBConnection();
    app.use(express.json());

    app.use('/user' , userRouter);
    app.use('/note' , noteRouter);

    app.use(globalErrHandling);

    app.listen(port , () => {
        console.log(`server is running on port ${port}`);
    });
};

export default bootstrap;