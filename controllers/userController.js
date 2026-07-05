const db = require("../db/queries");

async function userGet(req, res) {
    const userId = req.body.userId;
    const user = await db.findUserById({ userId });
    res.json({ user: user });
}

module.exports = {
    userGet,
}