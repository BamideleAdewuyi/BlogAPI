const db = require("../db/queries");

async function allCommentsGet(req, res) {
    const comments = await db.findAllComments();
    res.json({ comments: comments });
}

module.exports = {
    allCommentsGet,
}