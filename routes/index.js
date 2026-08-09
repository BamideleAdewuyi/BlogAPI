const { Router } = require("express");
const postRouter = require("./post")
const commentRouter = require("./comment")
const userRouter = require("./user");
const router = Router();
const passport = require("../passport/passport").passport;
const authRouter = require("./auth");
const adminAuthRouter = require("./adminAuth");

router.use("/", postRouter);
router.use("/", commentRouter);
router.use("/", userRouter);
router.use('/', authRouter);
router.use("/", adminAuthRouter);

module.exports = router;