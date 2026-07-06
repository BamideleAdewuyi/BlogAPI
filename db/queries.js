const prisma = require("../lib/prisma.js");

async function findUserById({ userId }) {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });
    return user;
}

async function findAllPosts() {
    const posts = await prisma.post.findMany();
    return posts;
}

async function createNewPost({ authorId, title, text, published }) {
    const post = await prisma.post.create({
        data: {
            title: title,
            text: text,
            authorId: authorId,
            published: published
        }
    });
    return post;
}

async function createNewUser({ username, password }) {
    const user = await prisma.user.create({
        data: {
            username: username,
            password: password,
            admin: false,
        }
    });
    return user;
}

async function createNewComment({ text, authorId, postedAt, postId }) {
    const comment = await prisma.comment.create({
        data: {
            text: text,
            authorId: authorId,
            postedAt: postedAt,
            postId: postId,
        }
    })
}

async function findAllComments() {
    const comments = await prisma.comment.findMany();
    return comments
}

module.exports = {
    findUserById,
    findAllPosts,
    findAllComments,
    createNewPost,
    createNewUser,
    createNewComment,
}