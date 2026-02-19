import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const post = await Post.create({
    user: req.user,
    content: req.body.content,
  });

  res.json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("user", "username");
  res.json(posts);
};

export const likePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post.likes.includes(req.user)) {
    post.likes.push(req.user);
    await post.save();
  }

  res.json(post);
};
