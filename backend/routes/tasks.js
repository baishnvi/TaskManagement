const express = require('express');
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} = require('../controllers/taskController');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(
    [body('title').trim().notEmpty().withMessage('Title is required')],
    createTask
  );

router
  .route('/:id')
  .put(
    [body('title').trim().notEmpty().withMessage('Title is required')],
    updateTask
  )
  .delete(deleteTask);

router.patch('/:id/toggle', toggleTask);

module.exports = router;
