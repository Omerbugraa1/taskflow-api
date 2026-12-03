// POST ve PUT isteklerinde gönderilen görev verisini kontrol eder.
// Hata varsa 400 döner ve controller'a hiç gidilmez, böylece kayıt değişmez.

const allFields = ["title", "description", "assignedTo", "priority", "status"];
const priorities = ["low", "medium", "high"];
const statuses = ["pending", "in-progress", "completed"];

// Değerin boş olmayan bir metin olup olmadığını kontrol eder
const isNonEmptyString = (value) => typeof value === "string" && value.trim() !== "";

const validateTask = (req, res, next) => {
    // 1) İçerik türü application/json olmalı
    const contentType = req.get("content-type") || "";
    const mediaType = contentType.split(";")[0].trim().toLowerCase();

    if (mediaType !== "application/json") {
        return res.status(415).json({
            message: "Content-Type must be application/json"
        });
    }

    // 2) Gövde bir JSON nesnesi olmalı (dizi veya null olamaz)
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return res.status(400).json({
            message: "Body must be a JSON object"
        });
    }

    const isPost = req.method === "POST";
    const sentFields = Object.keys(body);
    const errors = [];

    // 3) En az bir alan gönderilmeli
    if (sentFields.length === 0) {
        errors.push("At least one field is required");
    }

    // 4) Bilinmeyen alanlar reddedilir. POST'ta status gönderilemez,
    //    çünkü yeni görev her zaman "pending" başlar. id hiçbir zaman gönderilemez.
    const allowedFields = isPost
        ? allFields.filter(field => field !== "status")
        : allFields;

    for (const field of sentFields) {
        if (!allowedFields.includes(field)) {
            errors.push(`Unknown or read-only field: ${field}`);
        }
    }

    // 5) title ve assignedTo: POST'ta zorunlu, PUT'ta gönderildiyse boş olamaz
    for (const field of ["title", "assignedTo"]) {
        const mustCheck = isPost || field in body;

        if (mustCheck && !isNonEmptyString(body[field])) {
            errors.push(`${field} must be a non-empty string`);
        }
    }

    // 6) description isteğe bağlı ama gönderildiyse metin olmalı
    if ("description" in body && typeof body.description !== "string") {
        errors.push("description must be a string");
    }

    // 7) priority ve status sadece izin verilen değerlerden biri olabilir
    if ("priority" in body && !priorities.includes(body.priority)) {
        errors.push("priority must be low, medium or high");
    }

    if ("status" in body && !statuses.includes(body.status)) {
        errors.push("status must be pending, in-progress or completed");
    }

    // Hata varsa hepsini birlikte döndür
    if (errors.length > 0) {
        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }

    // 8) Metinlerin başındaki ve sonundaki boşlukları temizle
    for (const field of ["title", "assignedTo", "description"]) {
        if (typeof body[field] === "string") {
            body[field] = body[field].trim();
        }
    }

    next();
};

module.exports = validateTask;
