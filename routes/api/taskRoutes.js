const router = require('express').Router();
const Task = require('../../models/Task');
const Project = require('../../models/Project');
const auth = require('../../utils/auth');

router.use(auth);

router.post('/projects/:projectId/tasks', async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.projectId,
    user: req.user._id
  });

  if (!project) return res.sendStatus(403);

  const task = await Task.create({
    ...req.body,
    project: project._id
  });

  res.json(task);
});

router.get('/projects/:projectId/tasks', async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.projectId,
    user: req.user._id
  });

  if (!project) return res.sendStatus(403);

  const tasks = await Task.find({ project: project._id });
  res.json(tasks);
});

router.put('/tasks/:taskId', async (req, res) => {
  const task = await Task.findById(req.params.taskId).populate('project');

  if (!task || task.project.user.toString() !== req.user._id) {
    return res.sendStatus(403);
  }

  Object.assign(task, req.body);
  await task.save();
  res.json(task);
});

router.delete('/tasks/:taskId', async (req, res) => {
  const task = await Task.findById(req.params.taskId).populate('project');

  if (!task || task.project.user.toString() !== req.user._id) {
    return res.sendStatus(403);
  }

  await task.deleteOne();
  res.sendStatus(204);
});

module.exports = router;
