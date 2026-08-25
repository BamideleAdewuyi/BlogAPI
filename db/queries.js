const prisma = require("../lib/prisma.js");

async function findUserById({ userId }) {
    const user = await prisma.user.findUnique({
        where: { id: userId }
    });
    return user;
}

async function findUserByUsername({ username }) {
    const user = await prisma.user.findFirst({
        where: { username: username },
    });
    return user;
}

async function findAllPosts() {
    const posts = await prisma.post.findMany();
    return posts;
}

async function findAllPublishedPosts() {
    const publishedPosts = await prisma.post.findMany({
        where: { published: true }
    });
    return publishedPosts;
}

async function findAllDrafts() {
    const drafts = await prisma.post.findMany({
        where: { published: false }
    });
    return drafts;
}

async function findPostById({ postId }) {
    const post = await prisma.post.findFirst({
        where: {
            id: postId,
            published: true
        }
    });

    return post;
}

async function findDraftById({ postId }) {
    const draft = await prisma.post.findFirst({
        where: {
            id: postId,
            published: false,
        }
    });

    return draft;
}

async function findPostByTitle({ title }) {
    const post = await prisma.post.findFirst({
        where: {
            title: title,
        }
    });

    return post;
}

async function createNewPost({ authorId, title, text }) {
    const post = await prisma.post.create({
        data: {
            title: title,
            text: text,
            authorId: authorId,
            published: false
        }
    });
    return post;
}

async function publishPost({ postId }) {
    const post = await prisma.post.update({
        where: { id: postId },
        data: { 
            published: true,
            postedAt: new Date(),
        },
    });
    return post;
}

async function deletePost({ postId }) {
    const deletedPost = await prisma.post.delete({
        where: {
            id: postId
        }
    });
}

async function editPost({ postId, title, text }) {
    const editedPost = await prisma.post.update({
        where: { id: postId },
        data: {
            title: title,
            text: text
        },
    });
    return editedPost;
}

async function checkEdit({ postId, title }) {
    const post = await prisma.post.findFirst({
        where: {
            title: title,
            NOT: {
                id: postId
            },
        }
    })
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

async function deleteUser({ id }) {
    const deletedUser = await prisma.user.delete({
        where: {
            id: id
        }
    });
}

async function createNewComment({ text, authorId, postId }) {
    const comment = await prisma.comment.create({
        data: {
            text: text,
            authorId: authorId,
            postId: postId,
        }
    });
    return comment;
}

async function deleteComment({ commentId }) {
    const deleteComment = await prisma.comment.delete({
        where: {
            id: commentId,
        }
    });
}

async function findAllComments() {
    const comments = await prisma.comment.findMany();
    return comments;
}

async function findCommentsByPostId({ postId }) {
    const comments = await prisma.comment.findMany({
        where: {
            postId: postId
        }
    })
    return comments;
}

async function findCommentById({ id }) {
    const comment = await prisma.comment.findUnique({
        where: {
            id: id
        }
    });
    return comment;
}

module.exports = {
    findUserById,
    findUserByUsername,
    findAllPosts,
    findAllPublishedPosts,
    findAllDrafts,
    findAllComments,
    findCommentsByPostId,
    findCommentById,
    createNewPost,
    publishPost,
    createNewUser,
    deleteUser,
    createNewComment,
    deletePost,
    editPost,
    checkEdit,
    deleteComment,
    findPostById,
    findDraftById,
    findPostByTitle,
}