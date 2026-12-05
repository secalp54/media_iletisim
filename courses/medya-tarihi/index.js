// Medya Tarihi (MI107) dersi: üniteler, ek ayrıntı kartları ve soru bankası bir araya gelir.
import { units } from './units.js';
import { extraCards, extraRows } from './extra.js';
import { detailRows } from './details.js';

// Ayrıntı kartları, ünitenin kendi kartları arasına sayfa sırasına göre yerleşir.
for (const u of units) {
  const more = extraCards[u.n] || [];
  u.cards = [...u.cards, ...more].sort((a, b) => a.p - b.p);
}

export default {
  id: 'medya-tarihi',
  title: 'Medya Tarihi',
  code: 'MI107',
  e: '📰',
  color: '#C2683B',
  term: '1. dönem',
  exam: '2026-12-26', // final sınavı (öğrenci Ayarlar'dan değiştirebilir)
  // PDF'ler bu klasörde durur ama herkese açık GitHub'a yüklenmez (.gitignore).
  pdf: (unit, page) => `./courses/medya-tarihi/pdf/MI107_unite${unit}.pdf#page=${page}`,
  units,
  rows: [...detailRows, ...extraRows],
};
