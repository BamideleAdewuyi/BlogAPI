const db = require("../db/queries");

async function allPostsGet(req, res) {
    const posts = await db.findAllPosts();
    res.json({ posts: posts });
}

async function allPublishedPostsGet(req, res) {
    const publishedPosts = await db.findAllPublishedPosts();
    res.json({ publishedPosts: publishedPosts });
}

async function allUnpublishedPostsGet(req, res) {
    const unpublishedPosts = await db.findAllUnpublishedPosts();
    res.json({ unpublishedPosts: unpublishedPosts });
}

async function postByIdGet(req, res) {
    const postId = Number(req.params.postId);
    const post = await db.findPostById({ postId });
    res.json({ post: post });
}

async function newPostPost(req, res) {
    const title = req.body.title;
    const text = req.body.text;
    const authorId = Number(req.body.authorId);
    const post = await db.createNewPost({ authorId, title, text });
    res.json(post);
}

async function publishPostPost(req, res) {
    const postId = Number(req.body.postId);
    const post = await db.publishPost({ postId });
    return res.status(201).json({
      msg: "Post published"
    })
}

async function deletePost(req, res) {
    const postId = req.body.postId;
    const deletedPost = await db.deletePost({ postId });
    res.redirect("/");
}

module.exports = {
    allPostsGet,
    allPublishedPostsGet,
    allUnpublishedPostsGet,
    newPostPost,
    publishPostPost,
    deletePost,
    postByIdGet,
}