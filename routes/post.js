const { Router } = require("express");
const postController = require("../controllers/postController");
const postRouter = Router();

postRouter.get('/', postController.allPostsGet);
postRouter.post('/post/new', postController.newPostPost)

module.exports = postRouter;