// URL'deki :id değerinin pozitif bir tam sayı olup olmadığını kontrol eder.
// Örnek: /tasks/3 geçerli; /tasks/abc, /tasks/0, /tasks/-1, /tasks/1.5 geçersiz.
const validateId = (req, res, next) => {
    const value = req.params.id;

    // Sadece rakamlardan oluşmalı ve 0 ile başlamamalı
    const isPositiveNumber = /^[1-9]\d*$/.test(value);

    // Çok büyük sayılar JavaScript'te doğru tutulamaz, onları da reddediyoruz
    const isSafe = Number.isSafeInteger(Number(value));

    if (!isPositiveNumber || !isSafe) {
        return res.status(400).json({
            message: "Task id must be a positive integer"
        });
    }

    next();
};

module.exports = validateId;
