const db = require("../db/queries");
const { post } = require("../lib/prisma");
const validatePost = require("../validators/postValidator");
const { validationResult, matchedData } = require("express-validator");

function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function allPostsGet(req, res) {
    const posts = await db.findAllPosts();
    res.json({ posts: posts });
}

async function allPublishedPostsGet(req, res) {
    const publishedPosts = await db.findAllPublishedPosts();
    res.json({ publishedPosts: publishedPosts });
}

async function allDraftsGet(req, res) {
    const drafts = await db.findAllDrafts();
    res.json({ drafts: drafts });
}

async function postByIdGet(req, res) {
    const postId = Number(req.params.postId);
    const post = await db.findPostById({ postId });
    res.json({ post: post });
}

async function draftByIdGet(req, res) {
  const postId = Number(req.params.postId);
  const draft = await db.findDraftById({ postId });
  res.json({ draft: draft });
}

const newPostPost = [
    validatePost,
    asyncHandler(async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
          return res.status(400).json({
            errors: errors.array()
          })
        }
        
        const { title, text } = matchedData(req);
        const authorId = Number(req.body.authorId);
        const post = await db.createNewPost({ authorId, title, text });
        return res.status(201).json({
          msg: "Post created",
          post: post,
        })
    })
]

const editPostPut = [
  validatePost,
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
          return res.status(400).json({
            errors: errors.array()
      })
    }

    const { title, text } = matchedData(req);
    const postId = Number(req.body.postId);
    const editedPost = await db.editPost({ postId, title, text });
    return res.status(201).json({
      msg: "Post edited",
      post: editedPost,
    });
  })
]

async function publishPostPost(req, res) {
    const postId = Number(req.body.postId);
    const post = await db.publishPost({ postId });
    return res.status(201).json({
      msg: "Post published",
      post: post,
    })
}

async function deletePostDelete(req, res) {
    const postId = Number(req.body.postId);
    const deletedPost = await db.deletePost({ postId });
    return res.status(200).json({
      msg: "Post deleted",
      postId: postId
    });
}

module.exports = {
    allPostsGet,
    allPublishedPostsGet,
    allDraftsGet,
    newPostPost,
    editPostPut,
    publishPostPost,
    deletePostDelete,
    postByIdGet,
    draftByIdGet,
}