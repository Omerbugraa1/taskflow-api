
const express = require("express");
const router = express.Router();
const validateTask = require("../middleware/validateTask");
const validateId = require("../middleware/validateId");

const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

router.get("/", getAllTasks);
router.get("/:id", validateId, getTaskById);
router.post("/", validateTask, createTask);
router.put("/:id", validateId, validateTask, updateTask);
router.delete("/:id", validateId, deleteTask);

module.exports = router;
