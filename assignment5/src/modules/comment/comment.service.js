import { Op } from "sequelize";
import { Comment, User, Post } from "../../DB/models/index.js";

// POST /comments
export const createComments = async (req, res) => {
  const { comments } = req.body;

  if (!comments || !comments.length) {
    return res.status(400).json({ message: "comments array is required." });
  }

  await Comment.bulkCreate(comments, { validate: true });
  res.status(201).json({ message: "comments created." });
};

// PATCH /comments/:commentId
export const updateComment = async (req, res) => {
  const { commentId } = req.params;
  const { userId, content } = req.body;

  const comment = await Comment.findByPk(commentId);
  if (!comment) {
    return res.status(404).json({ message: "comment not found." });
  }

  if (comment.userId != userId) {
    return res.status(403).json({ message: "You are not authorized to update this comment." });
  }

  comment.content = content;
  await comment.save();

  res.json({ message: "Comment updated." });
};

// POST /comments/find-or-create
export const findOrCreateComment = async (req, res) => {
  const { postId, userId, content } = req.body;

  const [comment, created] = await Comment.findOrCreate({
    where: { postId, userId, content },
  });

  res.status(created ? 201 : 200).json({ comment, created });
};

// GET /comments/search?word=
export const searchComments = async (req, res) => {
  const { word } = req.query;

  const { count, rows } = await Comment.findAndCountAll({
    where: { content: { [Op.like]: `%${word}%` } },
  });

  if (!count) {
    return res.status(404).json({ message: "no comments found." });
  }

  res.json({ count, comments: rows });
};

// GET /comments/newest/:postId
export const getNewestComments = async (req, res) => {
  const comments = await Comment.findAll({
    where: { postId: req.params.postId },
    attributes: ["id", "content", "createdAt"],
    order: [["createdAt", "DESC"], ["id", "DESC"]],
    limit: 3,
  });

  res.json(comments);
};

// GET /comments/details/:id
export const getCommentDetails = async (req, res) => {
  const comment = await Comment.findByPk(req.params.id, {
    attributes: ["id", "content"],
    include: [
      { model: User, as: "user", attributes: ["id", "name", "email"] },
      { model: Post, as: "post", attributes: ["id", "title", "content"] },
    ],
  });

  if (!comment) {
    return res.status(404).json({ message: "no comment found" });
  }

  res.json(comment);
};
