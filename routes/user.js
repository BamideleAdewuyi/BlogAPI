const { Router } = require("express");
const userController = require("../controllers/userController")
const userRouter = Router();
const passport = require('../passport/passport').passport;

userRouter.get('/user/:userId', userController.userGet);
userRouter.post('/user/new', userController.newUserPost);
userRouter.delete('/user/delete', userController.userDelete);
userRouter.post(
    "/login",
    passport.authenticate("user-local", {
        successRedirect: "/",
        failureRedirect: "/"
    })
);

module.exports = userRouter;