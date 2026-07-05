const { Router } = require("express");
const commentController = require("../controllers/commentController");
const commentRouter = Router();

commentRouter.get('/', commentController.allCommentsGet);

module.exports = commentRouter;