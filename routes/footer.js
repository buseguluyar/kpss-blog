const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const UPLOADS_DIR = path.join(__dirname, '../public/uploads');
const FOOTER_JSON_PATH = path.join(__dirname, '../data/footer.json');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

router.get('/', (req, res) => {
  try {
    if (!fs.existsSync(FOOTER_JSON_PATH)) {
      return res.json({}); 
    }

    const jsonData = fs.readFileSync(FOOTER_JSON_PATH, 'utf-8');
    const ad = JSON.parse(jsonData);
    res.json(ad);
  } catch (err) {
    res.status(500).json({ message: 'Footer verisi okunamadı.', error: err.message });
  }
});

router.post('/', upload.single('image'), (req, res) => {
  try {
    const { link } = req.body;
    if (!req.file) {
      return res.status(400).json({ message: 'Resim dosyası zorunludur.' });
    }

    const image = '/uploads/' + req.file.filename;
    const footerData = { image, link };

    fs.writeFileSync(FOOTER_JSON_PATH, JSON.stringify(footerData, null, 2), 'utf-8');
    res.json({ message: 'Footer reklamı başarıyla güncellendi.', ...footerData });
  } catch (err) {
    res.status(500).json({ message: 'Reklam güncellenemedi.', error: err.message });
  }
});
module.exports = router;
