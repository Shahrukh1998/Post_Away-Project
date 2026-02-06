import PostModel from './post.model.js';
import { CustomError } from '../../middlewares/error-handler.middleware.js';

export default class PostController {
    getAllPosts(req, res) {
        res.status(200).send(PostModel.getAll());
    }

    createPost(req, res) {
        const { caption } = req.body;
        const imageUrl = req.file ? req.file.filename : null;
        const newPost = PostModel.add(req.userId, caption, imageUrl);
        res.status(201).send(newPost);
    }

    getOnePost(req, res) {
        const post = PostModel.getById(req.params.id);
        if (!post) throw new CustomError(404, "Post not found");
        res.status(200).send(post);
    }

    deletePost(req, res) {
        const isDeleted = PostModel.delete(req.params.id, req.userId);
        if (!isDeleted) throw new CustomError(403, "Unauthorized or Post not found");
        res.status(200).send("Post deleted successfully");
    }
}