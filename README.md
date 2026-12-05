# Final Kampı

Medya ve İletişim ön lisans öğrencileri için final hazırlık sitesi.
Disleksi ve dikkat dağınıklığı göz önünde tutularak tasarlandı: kısa günlük görevler,
tek fikirli kartlar, sesli okuma, aralıklı tekrar ve ünite sonu testleri.

- Canlı site: https://secalp54.github.io/media_iletisim/
- İlerleme öğrencinin kendi tarayıcısında saklanır (aynı cihazla çalışılmalı).

## Yeni ders eklemek
1. `courses/<ders-adi>/` klasörü aç (`courses/medya-tarihi/` örnektir).
2. `index.js` içinde `{ id, title, code, e, color, term, exam, pdf, units, rows }` dışa aktar.
3. `courses.js` listesine ekle.

Ders PDF'leri telif nedeniyle bu depoda yoktur (`.gitignore`).
