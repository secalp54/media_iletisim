// Ders listesi. Yeni ders eklemek için:
// 1) courses/<ders-adi>/ klasörü aç (medya-tarihi klasörünü örnek al).
// 2) index.js içinde { id, title, code, e, color, term, pdf, units, rows } dışa aktar.
// 3) Aşağıdaki listeye ekle. Ana sayfadaki ders seçimi kendiliğinden görünür.
import medyaTarihi from './courses/medya-tarihi/index.js';
import turkDili from './courses/turk-dili/index.js';
import inkilapTarihi from './courses/inkilap-tarihi/index.js';
import iletisimeGiris from './courses/iletisime-giris/index.js';
import temelGazetecilik from './courses/temel-gazetecilik/index.js';
import sosyoloji from './courses/sosyoloji/index.js';
import insanKaynaklari from './courses/insan-kaynaklari/index.js';

export const courses = [medyaTarihi, turkDili, inkilapTarihi, iletisimeGiris, temelGazetecilik, sosyoloji, insanKaynaklari];
