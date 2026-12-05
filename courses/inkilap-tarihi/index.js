// Atatürk İlkeleri ve İnkılap Tarihi I (ATİ101) dersi, 14 ünite. Her ünite kendi dosyasında: kartlar + soru satırları.
// Ünite 1, 4, 7, 9, 11, 12, 13 sunumdan; diğerleri kitaptan yazıldı. "p" her zaman PDF sayfasıdır.
import { glossary } from './glossary.js';
import * as u01 from './u01.js';
import * as u02 from './u02.js';
import * as u03 from './u03.js';
import * as u04 from './u04.js';
import * as u05 from './u05.js';
import * as u06 from './u06.js';
import * as u07 from './u07.js';
import * as u08 from './u08.js';
import * as u09 from './u09.js';
import * as u10 from './u10.js';
import * as u11 from './u11.js';
import * as u12 from './u12.js';
import * as u13 from './u13.js';
import * as u14 from './u14.js';

const all = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11, u12, u13, u14];

// Kartlar her ünitede PDF sayfa sırasına göre dizilir.
const units = all.map(m => ({ ...m.unit, cards: [...m.unit.cards].sort((a, b) => a.p - b.p) }));
const rows = all.flatMap(m => m.rows.trim().split('\n').map(r => r.split('|')));

export default {
  id: 'inkilap-tarihi',
  title: 'Atatürk İlkeleri ve İnkılap Tarihi I',
  code: 'ATİ101',
  e: '🇹🇷',
  color: '#B22234',
  term: '1. dönem',
  exam: '2026-12-26', // final sınavı (öğrenci Ayarlar'dan değiştirebilir)
  pdf: (unit, page) => `./courses/inkilap-tarihi/pdf/ati101_unite${unit}.pdf#page=${page}`,
  units,
  glossary, // az bilinen kelimelerin açıklaması
  rows, // yeni soruları hep SONA ekle
};
