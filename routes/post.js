const { Router } = require("express");
const postController = require("../controllers/postController");
const postRouter = Router();

postRouter.get('/', postController.allPostsGet);
postRouter.get('/published', postController.allPublishedPostsGet);
postRouter.post('/post/new', postController.newPostPost);
postRouter.delete('/post/delete', postController.deletePost);

module.exports = postRouter;