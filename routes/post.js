const { Router } = require("express");
const postController = require("../controllers/postController");
const postRouter = Router();
const checkToken = require('./checkToken');

postRouter.get('/', postController.allPostsGet);
postRouter.get('/published', postController.allPublishedPostsGet);
postRouter.get('/unpublished', checkToken, postController.allUnpublishedPostsGet);
postRouter.get('/post/:postId', postController.postByIdGet);
postRouter.post('/post/new', checkToken, postController.newPostPost);
postRouter.post('/post/publish', checkToken, postController.publishPostPost);
postRouter.delete('/post/delete', postController.deletePost);

module.exports = postRouter;