const { Router } = require("express");
const commentController = require("../controllers/commentController");
const commentRouter = Router();

commentRouter.get('/', commentController.allCommentsGet);
commentRouter.post("/comment/new", commentController.newCommentPost);

module.exports = commentRouter;