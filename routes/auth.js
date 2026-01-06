const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { readJSON, writeJSON } = require('../utils/fileHandler');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const admins = readJSON('admin.json');

  const user = admins.find(admin => admin.email === email);
  if (!user) {
    return res.status(401).json({ message: 'Geçersiz e-posta adresi' });
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Geçersiz şifre' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    'gizliAnahtar',
    { expiresIn: '1d' }
  );

  res.json({ message: 'Giriş başarılı', token });
});


router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const admins = readJSON('admin.json');

  if (admins.find(admin => admin.email === email)) {
    return res.status(400).json({ message: 'Bu e-posta zaten kayıtlı' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newAdmin = {
    id: Date.now(),
    email,
    password: hashedPassword
  };

  admins.push(newAdmin);
  writeJSON('admin.json', admins);

  res.status(201).json({ message: 'Kayıt başarılı' });
});

module.exports = router;