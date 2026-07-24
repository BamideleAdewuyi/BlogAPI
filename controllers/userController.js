const db = require("../db/queries");

async function userGet(req, res) {
    const userId = Number(req.params.userId);
    const user = await db.findUserById({ userId });
    res.json({ user: user });
}

async function newUserPost(req, res) {
    const username = req.body.username;
    const password = req.body.password;
    const user = await db.createNewUser({ username, password });
    res.json({ user: user });
}

async function userDelete(req, res) {
    const id = Number(req.body.id);
    const deletedUser = await db.deleteUser({ id });
    res.redirect("/");
}

module.exports = {
    userGet,
    newUserPost,
    userDelete,
}