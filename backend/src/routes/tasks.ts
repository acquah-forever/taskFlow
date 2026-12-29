import express from "express";
import { getTasks, getTaskById, createTasks, updateTasks, deleteTasks } from "../controllers/tasks";

const router = express.Router();

router.get('/', getTask);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;