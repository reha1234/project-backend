import express from "express";
import {
  getPosts,
  getCommentsByPost,
  getCommentsSummary,
} from "../controllers/postController";

const router = express.Router();

router.get("/posts", getPosts);
router.get("/posts/:id/comments", getCommentsByPost);
router.get("/posts/comments-summary", getCommentsSummary);

export default router;
