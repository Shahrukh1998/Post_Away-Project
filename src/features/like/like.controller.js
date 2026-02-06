import LikeModel from './like.model.js';

export default class LikeController {
    toggleLike(req, res) {
        const postId = req.params.postId;
        const userId = req.userId;
        const status = LikeModel.toggle(userId, postId);
        res.status(200).send({ message: status });
    }

    getLikes(req, res) {
        const likes = LikeModel.getLikesForPost(req.params.postId);
        res.status(200).send(likes);
    }
}