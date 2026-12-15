const mongoose = require('mongoose');
const Task = require('../models/Task');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Validation failed', message: 'A non-empty title is required.' });
    }

    const task = await Task.create({ title, description, isCompleted, dueDate });
    return res.status(201).json(task);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ error: 'Validation failed', message: error.message });
    }
    return next(error);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) {
        return res.status(400).json({ error: 'Invalid query', message: 'completed must be true or false.' });
      }
      filter.isCompleted = req.query.completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return next(error);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID', message: 'The supplied ID is not a valid MongoDB ObjectId.' });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Not found', message: 'Task not found.' });
    }
    return res.status(200).json(task);
  } catch (error) {
    return next(error);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID', message: 'The supplied ID is not a valid MongoDB ObjectId.' });
    }

    const allowedFields = ['title', 'description', 'isCompleted', 'dueDate'];
    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields', message: 'Provide at least one supported field to update.' });
    }

    if (Object.prototype.hasOwnProperty.call(updates, 'title') &&
        (typeof updates.title !== 'string' || !updates.title.trim())) {
      return res.status(400).json({ error: 'Validation failed', message: 'Title cannot be empty.' });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
      context: 'query'
    });

    if (!task) {
      return res.status(404).json({ error: 'Not found', message: 'Task not found.' });
    }
    return res.status(200).json(task);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ error: 'Validation failed', message: error.message });
    }
    return next(error);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid task ID', message: 'The supplied ID is not a valid MongoDB ObjectId.' });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Not found', message: 'Task not found.' });
    }
    return res.status(200).json({ message: 'Task deleted successfully.', deletedTask: task });
  } catch (error) {
    return next(error);
  }
};
