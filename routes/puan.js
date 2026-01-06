const express = require('express');
const router = express.Router();

const netHesapla = ({ dogru = 0, yanlis = 0 }) => {
  return dogru - (yanlis / 4);
};

router.post('/', (req, res) => {
  const {
    genelYetenek, genelKultur,
    egitim, hukuk, iktisat, isletme,
    maliye, muhasebe, calisma, istatistik,
    kamu, uluslararasi
  } = req.body;

  const gyNet = netHesapla(genelYetenek);
  const gkNet = netHesapla(genelKultur);
  const egitimNet = netHesapla(egitim);
  const hukukNet = netHesapla(hukuk);
  const iktisatNet = netHesapla(iktisat);
  const isletmeNet = netHesapla(isletme);
  const maliyeNet = netHesapla(maliye);
  const muhasebeNet = netHesapla(muhasebe);
  const calismaNet = netHesapla(calisma);
  const istatistikNet = netHesapla(istatistik);
  const kamuNet = netHesapla(kamu);
  const uluslararasiNet = netHesapla(uluslararasi);

  const agi = gyNet * 0.5 + gkNet * 0.5; 
  const puan = 50 + (agi * 1.2); 

  res.json({
    puan: puan.toFixed(2),
    mesaj: "Gerçeğe yakın yaklaşık KPSS puanınız hesaplandı."
  });
});

module.exports = router;
