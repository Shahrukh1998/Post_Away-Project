import express from 'express';
import PostController from './post.controller.js';
import { upload } from '../../middlewares/file-upload.middleware.js';

const postRouter = express.Router();
const postController = new PostController();

postRouter.get('/all', postController.getAllPosts);
postRouter.get('/:id', postController.getOnePost);
postRouter.post('/', upload.single('imageUrl'), postController.createPost);
postRouter.delete('/:id', postController.deletePost);

export default postRouter;