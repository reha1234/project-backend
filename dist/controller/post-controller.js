"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPosts = exports.getPosts = void 0;
const post_model_1 = require("../models/post-model");
const getPosts = (req, res) => {
    res.json(post_model_1.post);
};
exports.getPosts = getPosts;
const createPosts = (req, res) => {
    const { title, content } = req.body;
    const newpPost, { id: post, length };
    +1,
        title,
        content;
};
exports.createPosts = createPosts;
post_model_1.post.push(newPost);
res.status(201).json(newPost);
