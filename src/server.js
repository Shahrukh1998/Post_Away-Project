import express from 'express';
import userRouter from './features/user/user.routes.js';
import postRouter from './features/post/post.routes.js';
import commentRouter from './features/comment/comment.routes.js';
import likeRouter from './features/like/like.routes.js'; // Note: Use like.routes, not controller

import jwtAuth from './middlewares/auth.middleware.js';
import { loggerMiddleware } from './middlewares/logger.middleware.js';
import { errorHandler } from './middlewares/error-handler.middleware.js';

const PORT = 8000;
const app = express();

app.use(express.json());
app.use(loggerMiddleware);

// --- 1. PUBLIC ROUTES ---
// This allows you to Signup and Signin without a token
app.use('/api/user', userRouter); 

// --- 2. PROTECTED ROUTES ---
// jwtAuth is the gatekeeper. It ONLY runs for these routes.
app.use('/api/posts', jwtAuth, postRouter);
app.use('/api/comments', jwtAuth, commentRouter);
app.use('/api/likes', jwtAuth, likeRouter);

// --- 3. ERROR HANDLER ---
app.use(errorHandler);

app.listen(PORT, () => {
    console.log('Server started at port', PORT);
});