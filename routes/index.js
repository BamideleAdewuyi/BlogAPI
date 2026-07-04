const { Router } = require("express");
const postRouter = require("./post")
const router = Router();

router.use("/", postRouter);

module.exports = router;