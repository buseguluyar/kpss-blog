const express = require('express');
const cors = require('cors');
const path = require('path'); // BU SATIR OLMALI!

const postsRoutes = require('./routes/posts');
const authRoutes = require('./routes/auth');
const puanRoutes = require('./routes/puan');
const countdownRoutes = require('./routes/countdown');
const slidersRoutes = require('./routes/sliders');
const footerRoutes = require('./routes/footer');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint’leri
app.use('/api/posts', postsRoutes);
app.use('/auth', authRoutes);
app.use('/api/puan', puanRoutes);
app.use('/api/countdown', countdownRoutes);
app.use('/api/sliders', slidersRoutes);
app.use('/api/footer', footerRoutes);

// Upload klasörünü dışa aç (resimler için)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.listen(5000, () => {
  console.log('✅ Sunucu 5000 portunda çalışıyor');
});
