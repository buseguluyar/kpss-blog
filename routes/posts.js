const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const router = express.Router();

const postsFile = path.join(__dirname, '../data/posts.json');
const uploadDir = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
const upload = multer({ dest: uploadDir });

router.get('/', (req, res) => {
  let posts = [];
  if (fs.existsSync(postsFile)) {
    posts = JSON.parse(fs.readFileSync(postsFile, 'utf-8'));
  }
  res.json(posts);
});

router.post('/', upload.single('image'), (req, res) => {
  const { title, content, date } = req.body;
  if (!title || !content || !date)
    return res.status(400).json({ message: 'Eksik alan var.' });

  let posts = [];
  if (fs.existsSync(postsFile)) {
    posts = JSON.parse(fs.readFileSync(postsFile, 'utf-8'));
  }

  let newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;

  let imageUrl = '';
  if (req.file) {
    imageUrl = '/uploads/' + req.file.filename;
  }

  const newPost = {
    id: newId,
    title,
    content,
    date,
    image: imageUrl
  };
  posts.unshift(newPost);
  fs.writeFileSync(postsFile, JSON.stringify(posts, null, 2), 'utf-8');
  res.status(201).json({ message: 'Gönderi eklendi.', post: newPost });
});

router.delete('/:id', (req, res) => {
  let posts = [];
  if (fs.existsSync(postsFile)) {
    posts = JSON.parse(fs.readFileSync(postsFile, 'utf-8'));
  }
  const id = parseInt(req.params.id);
  const index = posts.findIndex(p => p.id === id);
  if (index === -1)
    return res.status(404).json({ message: 'Gönderi bulunamadı.' });

  posts.splice(index, 1);
  fs.writeFileSync(postsFile, JSON.stringify(posts, null, 2), 'utf-8');
  res.json({ message: 'Gönderi silindi.' });
});

router.put('/:id', upload.single('image'), (req, res) => {
  let posts = [];
  if (fs.existsSync(postsFile)) {
    posts = JSON.parse(fs.readFileSync(postsFile, 'utf-8'));
  }
  const id = parseInt(req.params.id);
  const { title, content } = req.body;
  const post = posts.find(p => p.id === id);
  if (!post)
    return res.status(404).json({ message: 'Gönderi bulunamadı.' });

  post.title = title || post.title;
  post.content = content || post.content;
  post.date = new Date().toISOString();

  if (req.file) {
    post.image = '/uploads/' + req.file.filename;
  }

  fs.writeFileSync(postsFile, JSON.stringify(posts, null, 2), 'utf-8');
  res.json({ message: 'Gönderi güncellendi.', post });
});

module.exports = router;
