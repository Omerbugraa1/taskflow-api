
const tasks = require("../data/tasks");

let nextId = Math.max(0, ...tasks.map(task => task.id)) + 1;

const getAllTasks = (req, res) => {
    res.status(200).json(tasks);
};

const getTaskById = (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
};

const createTask = (req, res) => {
    const { title, description, assignedTo, priority } = req.body;

    const newTask = {
        id: nextId++,
        title,
        description: description || "",
        assignedTo,
        priority: priority || "medium",
        status: "pending"
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

const updateTask = (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const fields = [
        "title",
        "description",
        "assignedTo",
        "priority",
        "status"
    ];

    fields.forEach(field => {
        if (req.body[field] !== undefined) {
            task[field] = req.body[field];
        }
    });

    res.status(200).json(task);
};

const deleteTask = (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(200).json({
        message: "Task deleted successfully"
    });
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
