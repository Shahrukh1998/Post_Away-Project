export default class LikeModel {
    constructor(id, userId, postId) {
        this.id = id;
        this.userId = userId;
        this.postId = postId;
    }

    // Toggle like: Add if not exists, remove if it does
    static toggle(userId, postId) {
        const index = likes.findIndex(
            (l) => l.postId == postId && l.userId == userId
        );

        if (index === -1) {
            const newLike = new LikeModel(likes.length + 1, userId, postId);
            likes.push(newLike);
            return "Post Liked";
        } else {
            likes.splice(index, 1);
            return "Like Removed";
        }
    }

    // Get list of likes for a post
    static getLikesForPost(postId) {
        return likes.filter((l) => l.postId == postId);
    }
}

let likes = [];