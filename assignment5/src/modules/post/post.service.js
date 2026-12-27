import { Sequelize } from "sequelize";
import { Post, User, Comment } from "../../DB/models/index.js";

// POST /posts
export const createPost = async (req, res) => {
  const { title, content, userId } = req.body;

  const user = await User.findByPk(userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  const post = new Post({ title, content, userId });
  await post.save();

  res.status(201).json({ message: "Post created successfully." });
};

// DELETE /posts/:postId  (userId of who wants to delete comes in the body)
export const deletePost = async (req, res) => {
  const { postId } = req.params;
  const { userId } = req.body;

  const post = await Post.findByPk(postId);
  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  if (post.userId != userId) {
    return res.status(403).json({ message: "You are not authorized to delete this post." });
  }

  await post.destroy(); // soft delete because of paranoid
  res.json({ message: "Post deleted." });
};

// GET /posts/details
export const getPostsDetails = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, as: "user", attributes: ["id", "name"] },
      { model: Comment, as: "comments", attributes: ["id", "content"] },
    ],
  });

  res.json(posts);
};

// GET /posts/comment-count
export const getCommentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: [
      "id",
      "title",
      [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentCount"],
    ],
    include: [{ model: Comment, as: "comments", attributes: [] }],
    group: ["Post.id"],
  });

  res.json(posts);
};
