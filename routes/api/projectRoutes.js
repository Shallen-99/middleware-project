const router = require('express').Router();
const Project = require('../../models/Project');
const auth = require('../../utils/auth');

router.use(auth);

router.post('/', async (req, res) => {
  const project = await Project.create({
    ...req.body,
    user: req.user._id
  });
  res.json(project);
});

router.get('/', async (req, res) => {
  const projects = await Project.find({ user: req.user._id });
  res.json(projects);
});

router.get('/:id', async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!project) return res.sendStatus(403);
  res.json(project);
});

router.put('/:id', async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  res.json(project);
});

router.delete('/:id', async (req, res) => {
  await Project.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id
  });
  res.sendStatus(204);
});

module.exports = router;
