import express from 'express';
import CommentModel from './comment.model.js'; // Assuming model handles simple logic

const commentRouter = express.Router();

commentRouter.get('/:id', (req, res) => {
    const comments = CommentModel.getByPostId(req.params.id);
    res.status(200).send(comments);
});

commentRouter.post('/:id', (req, res) => {
    const { content } = req.body;
    const comment = CommentModel.add(req.userId, req.params.id, content);
    res.status(201).send(comment);
});

export default commentRouter;