const Comment = require("../models/Comment");

// Create Comment
exports.createComment = async (req, res) => {
  try {
    const { message, taskId } = req.body;

    const comment = await Comment.create({
      message,
      taskId,
      userId: req.user._id,
    });

    res.status(201).json(comment);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Comments By Task
exports.getCommentsByTask = async (req, res) => {
  try {
    const comments = await Comment.find({
      taskId: req.params.taskId,
    })
      .populate("userId", "name email")
      .populate("taskId", "title");

    res.json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Comment
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    await comment.deleteOne();

    res.json({
      message: "Comment deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};