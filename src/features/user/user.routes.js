import express from 'express';
import UserController from './user.controller.js';

const userRouter = express.Router();
const userController = new UserController();

// POST -> http://localhost:8000/api/user/signup
userRouter.post('/signup', userController.signup);

// POST -> http://localhost:8000/api/user/signin
userRouter.post('/signin', userController.signin);

export default userRouter;