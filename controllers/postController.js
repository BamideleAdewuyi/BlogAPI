const db = require("../db/queries");

async function allPostsGet(req, res) {
    const posts = await db.findAllPosts();
    res.json({ posts: posts });
}

module.exports = {
    allPostsGet,
}