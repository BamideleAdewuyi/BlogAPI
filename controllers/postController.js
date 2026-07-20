const db = require("../db/queries");

async function allPostsGet(req, res) {
    const posts = await db.findAllPosts();
    res.json({ posts: posts });
}

async function allPublishedPostsGet(req, res) {
    const publishedPosts = await db.findAllPublishedPosts();
    res.json({ publishedPosts: publishedPosts });
}

async function postByIdGet(req, res) {
    const postId = req.postId;
    const post = await db.findPostById({ postId });
    res.json({ post: post });
}

async function authorByIdGet(req, res) {
    const authorId = req.authorId;
    const author = await db.findAuthorById({ authorId });
    res.json({ author: author });
}

async function newPostPost(req, res) {
    const title = req.body.title;
    const text = req.body.text;
    const published = req.body.published;
    const authorId = req.body.authorId;
    const post = await db.createNewPost({ authorId, title, text, published });
    res.json(post);
}

async function deletePost(req, res) {
    const postId = req.body.postId;
    const deletedPost = await db.deletePost({ postId });
    res.redirect("/");
}

module.exports = {
    allPostsGet,
    allPublishedPostsGet,
    newPostPost,
    deletePost,
    postByIdGet,
    authorByIdGet,
}