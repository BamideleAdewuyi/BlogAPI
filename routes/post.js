const { Router } = require("express");
const postController = require("../controllers/postController");
const postRouter = Router();
const checkToken = require('./checkToken');

postRouter.get('/', postController.allPostsGet);
postRouter.get('/published', postController.allPublishedPostsGet);
postRouter.get('/drafts', checkToken, postController.allDraftsGet);
postRouter.get('/post/:postId', postController.postByIdGet);
postRouter.get('/draft/:postId', checkToken, postController.draftByIdGet);
postRouter.post('/post/new', checkToken, postController.newPostPost);
postRouter.post('/post/publish', checkToken, postController.publishPostPost);
postRouter.put('/post/edit/:postId', checkToken, postController.editPostPut);
postRouter.delete('/post/delete', checkToken, postController.deletePostDelete);

module.exports = postRouter;