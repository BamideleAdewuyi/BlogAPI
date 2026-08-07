const db = require("../db/queries");
const { validationResult, matchedData } = require("express-validator");
const validateComment = require("../validators/commentValidator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function allCommentsGet(req, res) {
    const comments = await db.findAllComments();
    res.json({ comments: comments });
}

async function newCommentPost(req, res) {
    const text = req.body.text;
    const authorId = req.body.authorId;
    const postId = req.body.postId;
    const comment = await db.createNewComment({ text, authorId, postId });
    res.json(comment);
}

async function commentByPostIdGet(req, res) {
    const postId = Number(req.params.postId);
    const comments = await db.findCommentsByPostId({ postId });
    res.json({ comments: comments });
}

async function commentByIdGet(req, res) {
    const id = Number(req.params.id);
    const comment = await db.findCommentById({ id });
    res.json({ comment: comment });
}

module.exports = {
    allCommentsGet,
    newCommentPost,
    commentByPostIdGet,
    commentByIdGet,
}