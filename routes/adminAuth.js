const { Router } = require("express");
const adminAuthRouter  = Router();
const jwt = require('jsonwebtoken');
const passport = require("passport");

adminAuthRouter.post('/admin/login', function (req, res, next) {
    passport.authenticate('admin-local', {session: false}, (err, user, info) => {
        if (err || !user) {
            return res.status(400).json({
                message: info.message,
                user   : user
            });
        }
       req.login(user, {session: false}, (err) => {
           if (err) {
               res.send(err);
           }
           const userObj = { 
            id: user.id,
            username: user.username,
            admin: user.admin,
            comments: user.comments,
            posts: user.posts,
           }
           const token = jwt.sign(userObj, process.env.SECRET);
           return res.json({user, token});
        });
    })(req, res, next);
});
adminAuthRouter.post("/admin/validate", passport.authenticate('jwt', {session: false}), (req, res) => res.json(req.user));

module.exports = adminAuthRouter