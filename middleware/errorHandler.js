// Uygulamada oluşan hataları yakalayıp JSON olarak cevap döner.
// Express, 4 parametreli middleware'i hata yakalayıcı olarak tanır.
const errorHandler = (err, req, res, next) => {
    // Cevap zaten gönderilmeye başlandıysa Express'in kendi hata yönetimine bırak
    if (res.headersSent) {
        return next(err);
    }

    // Bozuk JSON gönderildi (ör. kapanmayan süslü parantez)
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON body" });
    }

    // Gövde 100 KB sınırını aştı
    if (err.type === "entity.too.large") {
        return res.status(413).json({ message: "Request body is too large" });
    }

    // Desteklenmeyen karakter kodlaması veya sıkıştırma
    if (err.status === 415) {
        return res.status(415).json({ message: "Unsupported encoding or charset" });
    }

    // Beklenmeyen hata: ayrıntıyı sadece konsola yaz, kullanıcıya gösterme
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
};

module.exports = errorHandler;
