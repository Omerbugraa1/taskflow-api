# TaskFlow API

TaskFlow, bir yazılım ekibinin görevlerini yönetmesi için Node.js ve Express.js ile geliştirilmiş bir REST API'dir. Görev oluşturma, görevi bir çalışana atama, öncelik belirleme ve durum takibi yapılabilir.

Node.js ile Backend Programlama eğitiminin bitirme projesidir.

## Kullanılan teknolojiler

- Node.js
- Express.js
- Postman (test için)

## Kurulum ve çalıştırma

Gereksinimler: Node.js 18 veya üzeri, npm ve Git.

1. Projeyi indirin:

   ```bash
   git clone https://github.com/Omerbugraa1/taskflow-api.git
   cd taskflow-api
   ```

   Git kullanmıyorsanız GitHub sayfasında **Code > Download ZIP** ile indirip ZIP'i açın ve `package.json` dosyasının bulunduğu klasöre girin.

2. Bağımlılıkları kurun:

   ```bash
   npm install
   ```

3. Sunucuyu başlatın:

   ```bash
   npm start
   ```

4. Sunucu `http://localhost:3001` adresinde çalışır. Durdurmak için terminalde `Ctrl + C` tuşlarına basın.

3001 portu doluysa farklı bir port kullanabilirsiniz (PowerShell):

```powershell
$env:PORT = "3002"
npm start
```

## Klasör yapısı

```text
taskflow-api/
├── index.js                      Uygulamanın başlangıç dosyası
├── routes/
│   └── tasks.js                  /tasks endpoint'leri
├── controllers/
│   └── taskController.js         CRUD işlemleri
├── middleware/
│   ├── logger.js                 İstekleri konsola yazan logger
│   ├── validateTask.js           Görev verisinin kontrolü
│   ├── validateId.js             ID kontrolü
│   └── errorHandler.js           Hata yanıtları
├── data/
│   └── tasks.js                  Başlangıç görevleri
├── postman/
│   └── TaskFlow.postman_collection.json
└── docs/
    ├── Proje_Tanitim_Dokumani.pdf
    └── screenshots/              Postman test ekran görüntüleri
```

## Veri modeli

| Alan | Tür | Açıklama |
| --- | --- | --- |
| id | number | Sunucu otomatik verir |
| title | string | Görev başlığı, zorunlu |
| description | string | Görev açıklaması, isteğe bağlı |
| assignedTo | string | Görevden sorumlu çalışan, zorunlu |
| priority | string | `low`, `medium` veya `high` (varsayılan: `medium`) |
| status | string | `pending`, `in-progress` veya `completed` (yeni görev: `pending`) |

Veriler bellekte tutulur. Sunucu yeniden başlatıldığında `data/tasks.js` içindeki iki örnek göreve geri dönülür.

## Endpoint'ler

| Metot | Endpoint | Açıklama | Başarılı yanıt |
| --- | --- | --- | --- |
| GET | `/tasks` | Tüm görevleri listeler | 200 |
| GET | `/tasks/:id` | Bir görevin detayını getirir | 200 |
| POST | `/tasks` | Yeni görev ekler | 201 |
| PUT | `/tasks/:id` | Görevi günceller | 200 |
| DELETE | `/tasks/:id` | Görevi siler | 200 |

POST ve PUT isteklerinde `Content-Type: application/json` başlığı gönderilmelidir.

### Görev ekleme

`POST /tasks`

```json
{
  "title": "Mobil uygulama tasarimi",
  "description": "Ana sayfa arayuzunu hazirla",
  "assignedTo": "Ali Demir",
  "priority": "high"
}
```

Yanıt (201):

```json
{
  "id": 3,
  "title": "Mobil uygulama tasarimi",
  "description": "Ana sayfa arayuzunu hazirla",
  "assignedTo": "Ali Demir",
  "priority": "high",
  "status": "pending"
}
```

### Görev güncelleme

`PUT /tasks/3`

```json
{
  "status": "completed",
  "priority": "medium"
}
```

Sadece gönderilen alanlar güncellenir, diğer alanlar aynı kalır. Yanıt olarak güncellenmiş görev döner.

### Görev silme

`DELETE /tasks/3`

```json
{
  "message": "Task deleted successfully"
}
```

### Hata yanıtları

| Kod | Ne zaman döner? |
| --- | --- |
| 400 | Eksik veya hatalı alan, geçersiz ID, bozuk JSON |
| 404 | Görev veya endpoint bulunamadı |
| 413 | İstek gövdesi 100 KB'tan büyük |
| 415 | Content-Type `application/json` değil |
| 500 | Beklenmeyen sunucu hatası |

Örnek (400):

```json
{
  "message": "Validation failed",
  "errors": ["title must be a non-empty string"]
}
```

## Logger

`middleware/logger.js` her isteğin zamanını, metodunu ve adresini konsola yazar:

```text
[2026-12-03T10:15:42.120Z] POST /tasks
```

## Postman ile test

1. `npm start` ile sunucuyu başlatın.
2. Postman'de **Import** ile `postman/TaskFlow.postman_collection.json` dosyasını açın.
3. İstekleri 01'den 10'a kadar sırayla çalıştırın. 02 numaralı istek, oluşturulan görevin id'sini `taskId` değişkenine kaydeder; sonraki istekler bu id'yi kullanır.

| No | Test | Beklenen |
| --- | --- | --- |
| 01 | Görevleri listeleme | 200 |
| 02 | Görev ekleme | 201 |
| 03 | Görev güncelleme | 200 |
| 04 | Görev detayı | 200 |
| 05 | Görev silme | 200 |
| 06 | Silinen görevi getirme | 404 |
| 07 | Eksik alanla görev ekleme | 400 |
| 08 | Hatalı güncelleme | 400 |
| 09 | Bozuk JSON | 400 |
| 10 | Yanlış Content-Type | 415 |

Test ekran görüntüleri `docs/screenshots` klasöründedir.
