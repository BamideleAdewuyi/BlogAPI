const prisma = require("../lib/prisma.js")

async function findAllPosts() {
    const posts = prisma.post.findMany();
    return posts;
}

async function findAllComments() {
    const comments = prisma.comment.findMany();
    return comments
}

module.exports = {
    findAllPosts,
    findAllComments,
}