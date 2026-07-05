const prisma = require("../lib/prisma.js")

async function findAllPosts() {
    const posts = prisma.post.findMany();
    return posts;
}

async function createNewPost({ authorId, author, title, text, published }) {
    const post = await prisma.post.create({
        data: {
            title: title,
            text: text,
            authorId: authorId,
            author: author,
            published: published
        }
    })
    return post;
}

async function findAllComments() {
    const comments = prisma.comment.findMany();
    return comments
}

module.exports = {
    findAllPosts,
    findAllComments,
    createNewPost,
}