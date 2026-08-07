const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");

const lengthErr = "Comment cannot be blank";

const validateComment = [
    body("text").trim()
        .isLength({ min: 1 }).withMessage(lengthErr)
];

module.exports = validateComment;