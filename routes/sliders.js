const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const dataFile = path.join(__dirname, '../data/sliders.json');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

function readSliders() {
  if (!fs.existsSync(dataFile)) return [];
  const content = fs.readFileSync(dataFile);
  return JSON.parse(content);
}

function writeSliders(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

router.get('/', (req, res) => {
  const sliders = readSliders();
  res.json(sliders);
});

router.get('/:id', (req, res) => {
  const sliders = readSliders();
  const id = parseInt(req.params.id);
  const slider = sliders.find(s => s.id === id);
  if (!slider) return res.status(404).json({ message: 'Slider bulunamadı.' });
  res.json(slider);
});

router.post('/', upload.single('image'), (req, res) => {
  const sliders = readSliders();
  const { title, description, link } = req.body;

  if (!req.file) return res.status(400).json({ message: 'Resim yüklenmedi.' });

  const newSlider = {
    id: Date.now(),
    title,
    description,
    link,
    image: '/uploads/' + req.file.filename
  };

  sliders.push(newSlider);
  writeSliders(sliders);

  res.json({ message: 'Slider başarıyla eklendi.' });
});

router.put('/:id', upload.single('image'), (req, res) => {
  let sliders = readSliders();
  const id = parseInt(req.params.id);

  const index = sliders.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ message: 'Slider bulunamadı.' });

  const oldSlider = sliders[index];
  const { title, description, link } = req.body;

  const updatedSlider = {
    ...oldSlider,
    title,
    description,
    link
  };

  if (req.file) {
    const oldPath = path.join(__dirname, '../', oldSlider.image);
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    updatedSlider.image = '/uploads/' + req.file.filename;
  }

  sliders[index] = updatedSlider;
  writeSliders(sliders);

  res.json({ message: 'Slider güncellendi.' });
});

router.delete('/:id', (req, res) => {
  let sliders = readSliders();
  const id = parseInt(req.params.id);

  const slider = sliders.find(s => s.id === id);
  if (!slider) return res.status(404).json({ message: 'Slider bulunamadı.' });

  const imagePath = path.join(__dirname, '../', slider.image);
  if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);

  sliders = sliders.filter(s => s.id !== id);
  writeSliders(sliders);

  res.json({ message: 'Slider silindi.' });
});

module.exports = router;
