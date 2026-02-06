export default class PostModel {
    constructor(id, userId, caption, imageUrl) {
        this.id = id;
        this.userId = userId;
        this.caption = caption;
        this.imageUrl = imageUrl;
    }

    static add(userId, caption, imageUrl) {
        const newPost = new PostModel(posts.length + 1, userId, caption, imageUrl);
        posts.push(newPost);
        return newPost;
    }

    static getAll() { return posts; }

    static getById(id) { return posts.find(p => p.id == id); }

    static delete(id, userId) {
        const index = posts.findIndex(p => p.id == id && p.userId == userId);
        if (index === -1) return false;
        posts.splice(index, 1);
        return true;
    }
}
let posts = [];