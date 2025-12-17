const Task = require('../models/Task');

exports.createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, createdBy: req.user.id });
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const query = req.user.role === 'ADMIN'
    ? {}
    : { assignedTo: req.user.id };

  const tasks = await Task.find(query)
    .skip((req.query.page - 1) * 10)
    .limit(10);

  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.sendStatus(404);

  if (req.user.role !== 'ADMIN' && task.assignedTo.toString() !== req.user.id)
    return res.sendStatus(403);

  Object.assign(task, req.body);
  await task.save();
  res.json(task);
};
