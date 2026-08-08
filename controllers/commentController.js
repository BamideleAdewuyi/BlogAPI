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

const newCommentPost = [
    validateComment,
    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
          return res.status(400).json({
            errors: errors.array()
          })
        }
        
        const { text } = matchedData(req);
        const postId = req.body.postId;
        const authorId = req.body.authorId;
        const comment = await db.createNewComment({ text, authorId, postId });
        return res.status(201).json({
          msg: "Comment posted",
          comment: comment,
        })
    })
]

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

async function commentDelete(req, res) {
  const commentId = Number(req.body.commentId);
  await db.deleteComment({ commentId });
  return res.status(200).json({msg: "Comment deleted"});
}

module.exports = {
    allCommentsGet,
    newCommentPost,
    commentByPostIdGet,
    commentByIdGet,
    commentDelete,
}