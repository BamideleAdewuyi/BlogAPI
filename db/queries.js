const prisma = require("../lib/prisma.js")

async function findAllPosts(params) {
    const posts = prisma.post.findMany();
    return posts;
}

module.exports = {
    findAllPosts,
}