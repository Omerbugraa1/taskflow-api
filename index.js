const express = require("express");
const taskRoutes = require("./routes/tasks");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3001;

// Her isteği konsola yazan logger en başta çalışır
app.use(logger);

// Gelen JSON gövdesini req.body içine çevirir (en fazla 100 KB)
app.use(express.json({ limit: "100kb" }));

// API'nin çalıştığını gösteren ana adres
app.get("/", (req, res) => {
    res.status(200).json({
        message: "TaskFlow API is running",
        version: "1.0.0"
    });
});

// Görev işlemleri /tasks altında
app.use("/tasks", taskRoutes);

// Tanımlı olmayan adresler için 404
app.use((req, res) => {
    res.status(404).json({
        message: "Endpoint not found"
    });
});

// Hataları yakalayan middleware en sonda olmalı
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`TaskFlow API: http://localhost:${PORT}`);
});
