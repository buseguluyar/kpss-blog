const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const filePath = path.join(__dirname, '../data/countdown.json');

router.put('/', (req, res) => {
  const { examDate, startDate, endDate, lateStart, lateEnd, resultDate } = req.body;

  if (!examDate) {
    return res.status(400).json({ message: 'examDate gerekli' });
  }

  const data = {
    examDate,
    startDate,
    endDate,
    lateStart,
    lateEnd,
    resultDate
  };

  fs.writeFile(filePath, JSON.stringify(data), (err) => {
    if (err) return res.status(500).json({ message: 'Dosya yazılamadı' });
    res.json({ message: 'Sayaç güncellendi' });
  });
});

router.get('/', (req, res) => {
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Sayaç verisi okunamadı' });
    res.json(JSON.parse(data));
  });
});

module.exports = router;
