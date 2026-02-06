export default class CommentModel {
    constructor(id, userId, postId, content) {
        this.id = id;
        this.userId = userId;
        this.postId = postId;
        this.content = content;
    }

    // Add a new comment
    static add(userId, postId, content) {
        const newComment = new CommentModel(
            comments.length + 1,
            userId,
            postId,
            content
        );
        comments.push(newComment);
        return newComment;
    }

    // Get all comments for a specific post
    static getByPostId(postId) {
        return comments.filter((c) => c.postId == postId);
    }
}

let comments = [];