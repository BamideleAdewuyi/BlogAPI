const { Router } = require("express");
const commentController = require("../controllers/commentController");
const commentRouter = Router();
const checkToken = require('./checkToken');

commentRouter.get('/', commentController.allCommentsGet);
commentRouter.get('/comment/onPost/:postId', commentController.commentByPostIdGet);
commentRouter.get('/comment/:id', commentController.commentByIdGet);
commentRouter.post("/comment/new", checkToken, commentController.newCommentPost);
commentRouter.delete("/comment/delete", checkToken, commentController.commentDelete);

module.exports = commentRouter;