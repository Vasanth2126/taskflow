const Project = require("../models/Project");
const Task = require("../models/Task");

exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Only count logged-in user's projects
    const totalProjects = await Project.countDocuments({
      createdBy: userId,
    });

    // Get user's project IDs to filter tasks
    const userProjects = await Project.find(
      { createdBy: userId },
      "_id"
    );
    const projectIds = userProjects.map((p) => p._id);

    // Only count tasks belonging to user's projects
    const totalTasks = await Task.countDocuments({
      projectId: { $in: projectIds },
    });

    const completedTasks = await Task.countDocuments({
      projectId: { $in: projectIds },
      status: "Completed",
    });

    const pendingTasks = await Task.countDocuments({
      projectId: { $in: projectIds },
      status: "Pending",
    });

    const inProgressTasks = await Task.countDocuments({
      projectId: { $in: projectIds },
      status: "In Progress",
    });

    res.json({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};