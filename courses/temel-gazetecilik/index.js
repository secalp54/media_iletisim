// Temel Gazetecilik (MI103) dersi. Her ünite kendi dosyasında: kartlar + soru satırları. "p" her zaman PDF sayfasıdır.
// Bu dosya üretilir: yeni ünite eklenince listeye kendiliğinden girer.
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
  id: 'temel-gazetecilik',
  title: 'Temel Gazetecilik',
  code: 'MI103',
  e: '📰',
  color: '#3D5266',
  term: '1. dönem',
  exam: '2026-12-26', // final sınavı (öğrenci Ayarlar'dan değiştirebilir)
  pdf: (unit, page) => `./courses/temel-gazetecilik/pdf/${unit === 5 ? 'mip103' : 'MI103'}_unite${unit}.pdf#page=${page}`,
  units,
  rows, // yeni soruları hep SONA ekle
};
