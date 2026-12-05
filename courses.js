// Ders listesi. Yeni ders eklemek için:
// 1) courses/<ders-adi>/ klasörü aç (medya-tarihi klasörünü örnek al).
// 2) index.js içinde { id, title, code, e, color, term, pdf, units, rows } dışa aktar.
// 3) Aşağıdaki listeye ekle. Ana sayfadaki ders seçimi kendiliğinden görünür.
import medyaTarihi from './courses/medya-tarihi/index.js';
import turkDili from './courses/turk-dili/index.js';
import inkilapTarihi from './courses/inkilap-tarihi/index.js';

export const courses = [medyaTarihi, turkDili, inkilapTarihi];
