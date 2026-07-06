const { Router } = require("express");
const postRouter = require("./post")
const commentRouter = require("./comment")
const userRouter = require("./user");
const router = Router();

router.use("/", postRouter);
router.use("/", commentRouter);
router.use("/", userRouter);

module.exports = router;