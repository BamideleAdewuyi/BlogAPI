const { Router } = require("express");
const postController = require("../controllers/postController");
const router = Router();

router.get('/', postController.allPostsGet);

module.exports = router;