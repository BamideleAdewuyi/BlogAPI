const db = require("../db/queries");

async function allCommentsGet(req, res) {
    const comments = await db.findAllComments();
    res.json({ comments: comments });
}

async function newCommentPost(req, res) {
    const text = req.body.text;
    const authorId = req.body.authorId;
    const postedAt = Date.now();
    const postId = req.body.postId;
    const comment = await db.createNewComment({ text, authorId, postedAt, postId });
    res.json(comment);
}

module.exports = {
    allCommentsGet,
    newCommentPost,
}