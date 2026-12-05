// Medya Tarihi (MI107) dersi, 14 ünite: üniteler, ek ayrıntı kartları ve soru bankası bir araya gelir.
import { units } from './units.js';
import { extraCards, extraRows } from './extra.js';
import { detailRows } from './details.js';
import { glossary } from './glossary.js';
import * as u08 from './u08.js';
import * as u09 from './u09.js';
import * as u10 from './u10.js';
import * as u11 from './u11.js';
import * as u12 from './u12.js';
import * as u13 from './u13.js';
import * as u14 from './u14.js';

// Ünite 8-14 kendi dosyalarında (kartlar + sorular birlikte).
const later = [u08, u09, u10, u11, u12, u13, u14];

// Ayrıntı kartları, ünitenin kendi kartları arasına sayfa sırasına göre yerleşir.
for (const u of units) {
  const more = extraCards[u.n] || [];
  u.cards = [...u.cards, ...more].sort((a, b) => a.p - b.p);
}
for (const m of later) units.push(m.unit);
const laterRows = later.flatMap(m => m.rows.trim().split('\n').map(r => r.split('|')));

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
  glossary, // az bilinen kelimelerin açıklaması
  rows: [...detailRows, ...extraRows, ...laterRows], // yeni soruları hep SONA ekle
};
