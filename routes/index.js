const { Router } = require("express");
const postRouter = require("./post")
const commentRouter = require("./comment")
const router = Router();

router.use("/", postRouter);
router.use("/", commentRouter);

module.exports = router;