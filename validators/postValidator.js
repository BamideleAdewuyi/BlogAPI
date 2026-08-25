const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");

const lengthErr = "cannot be blank";
const textErr = "cannot be more than 6000 characters";
const titleInUseErr = "Title already in use";

const validatePost = [
    body("title").trim()
        .isLength({ min: 1 }).withMessage(`Title ${lengthErr}`)
        .custom(async (value, meta) => {
                    if (meta.req.params.postId) {
                        const postId = Number(meta.req.params.postId);
                        const post = await db.checkEdit({ postId, title: value });
                        if (post) {
                            throw new Error(titleInUseErr);
                        }
                    } else {
                        const post = await db.findPostByTitle({ title: value });
                        if (post) {
                            throw new Error(titleInUseErr);
                        }
                    }
                }),
    body("text").trim()
        .isLength({ max: 6000 }).withMessage(`Post ${textErr}`),
];

module.exports = validatePost;