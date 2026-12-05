// Ünite 14 · Noktalama İşaretleri. Kaynak: turk-dili/pdf/tdi101_unite14.pdf ("p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Noktalama İşaretleri',
  short: 'Nokta, virgül, kesme…',
  color: '#5A4FA0',
  e: '❗',
  cards: [
    { id: '14-amac', e: '🎯', t: 'Noktalama neden var?', p: 4,
      s: ['Amaçlar: cümlenin **yapısını** ve **duraklama noktalarını** belirlemek, **anlaşılırlığı** artırmak, **vurgu ve tonlamayı** belirginleştirmek.',
          'Türkçedeki işaretler: **nokta, virgül, noktalı virgül, iki nokta, üç nokta, soru işareti, ünlem işareti, eğik çizgi, tırnak, tek tırnak, ayraç, kesme**.',
          'Her işaret **kelimeye bitişik** yazılır; kendisinden **sonra bir harf boşluk** bırakılır.'],
      x: ['✅ Geldim**,** gördüm**,** yendim**.** (işaret bitişik, sonra boşluk)',
          '❌ Geldim **,** gördüm **,** yendim **.**'],
      q: 'Noktalama işaretleri kelimeye nasıl yazılır?', a: 'Kelimeye bitişik, sonrasında bir harf boşluk bırakılarak',
      h: 'İşaret kelimeye yapışır, sonra nefes alır (bir boşluk). “Yapış, sonra boşluk.”' },
    { id: '14-nokta', e: '⏺️', t: 'Nokta (.)', p: 4,
      s: ['En temel görevi: **cümle sonuna** konur.',
          'Bazı **kısaltmaların** sonuna: Dr., Prof., Alm., Cad.',
          '**Sıra sayılarında**: 1. (birinci), 5. (beşinci).',
          '**Tarihlerde** gün, ay, yıl arasında: 12.05.2023 · **Saat ve dakika** arasında: 10.00, 12.30’da.',
          '**İnternet adreslerinde** ve matematikte **çarpma** yerine: 12.2=24.'],
      x: ['✅ Ders bitti**.** (cümle sonu)',
          '✅ **Dr.** Ayşe Yılmaz · **3.** sınıf · **12.05.2023** · saat **10.30**'],
      q: 'Matematikte nokta hangi işlem yerine kullanılır?', a: 'Çarpma',
      h: 'Nokta 6 iş yapar: Cümle sonu, Kısaltma, Sıra, Tarih, Saat, Çarpma (+ internet). “Can Kız Sırada Tarih Saatini Çarptı.”' },
    { id: '14-virgul', e: '〰️', t: 'Virgül (,): kullanılır', p: 4,
      s: ['**Eş görevli** kelimeler arasında: Annesinden, babasından, evinden ayrı olmak…',
          '**Sıralı cümleler** arasında: Hamdım, yandım, piştim.',
          '**Tırnaksız alıntı** cümlesinden sonra: Bugün geleceğim, dedi.',
          '**Anlam karışıklığını** önlemek için: Bu gece, kuşu üşümüştü.',
          '**Hitaptan** sonra (Sevgili Arkadaşım,), **kesirlerde** (35,3), art arda **zarf-fiillerden** sonra (dönerek, bağırarak…).'],
      x: ['✅ Elma**,** armut**,** muz aldım. (eş görevli kelimeler)',
          '✅ Sevgili Ali**,** yarın gel. (hitap)',
          '✅ Yaşlı**,** adama yardım etti. ↔ Yaşlı adama yardım etti. (anlam değişir)'],
      q: '“Bu gece, kuşu üşümüştü.” cümlesinde virgül hangi amaçla kullanılmıştır?', a: 'Anlam karışıklığını önlemek için',
      h: 'Virgülsüz: “Bu gece kuşu” (bir kuş türü?). Virgül = anlam bekçisi.' },
    { id: '14-virgulyok', e: '🚫', t: 'Virgül kullanılmaz', p: 5,
      s: ['**ve, veya, yahut, ya…ya, hem…hem** bağlaçlarından **önce ve sonra** kullanılmaz: Hem suçlu hem güçlü.',
          '**Dahi** anlamındaki **da/de** bağlacından **sonra** kullanılmaz.',
          '**Şart ekinden sonra** kullanılmaz: Seni seviyorsa geri dönecektir.'],
      x: ['✅ Elma **ve** armut aldım.',
          '❌ Elma**,** ve armut aldım.',
          '✅ Çalışır**sa**n kazanırsın.',
          '❌ Çalışırsan**,** kazanırsın.'],
      q: '“Seni seviyorsa geri dönecektir.” cümlesinde “seviyorsa”dan sonra neden virgül yoktur?', a: 'Şart ekinden sonra virgül kullanılmaz',
      h: '“ve” zaten bağlar, virgüle gerek yok. “-sa”dan sonra virgül koyma: şart cümlesi akıp gider.' },
    { id: '14-noktalivirgul', e: '⏯️', t: 'Noktalı virgül (;)', p: 5,
      s: ['Zaten **virgülle ayrılmış** tür veya takımları birbirinden ayırır: Birinci sınıftan İngilizce, Türk Dili; ikinci sınıftan…',
          'İçinde virgül olan **sıralı cümleleri** ayırır: **At ölür, meydan kalır; yiğit ölür, şan kalır.**',
          'İkiden fazla eş değer öge arasında virgül olan cümlelerde **özneden sonra** kullanılabilir: Şu yeni öğrenci; azimli, çalışkan, sevecen…'],
      x: ['✅ At ölür, meydan kalır**;** yiğit ölür, şan kalır.',
          '✅ Kızlar: Ayşe, Fatma**;** erkekler: Ali, Can.'],
      q: '“At ölür, meydan kalır; yiğit ölür, şan kalır.” cümlesinde noktalı virgül ne iş görür?', a: 'İçinde virgül olan sıralı cümleleri birbirinden ayırır',
      h: 'Noktalı virgül = virgüllerin ağabeyi. Virgül grupları kalabalıksa, grupları o ayırır.' },
    { id: '14-ikinokta', e: '➗', t: 'İki nokta (:)', p: 5,
      s: ['Kendisiyle ilgili **örnek veya açıklama** verilecek cümlenin sonuna konur.',
          '**Karşılıklı konuşmalarda** konuşan kişiden sonra: Gazeteci: Bir dakika daha. · Ali: …',
          '**Genel ağ adreslerinde**: http://tdk.gov.tr',
          'Matematikte **bölme** işareti: 100:4=25.'],
      x: ['✅ Çantama şunları koydum**:** kalem, defter, silgi.',
          '✅ Öğretmen**:** Kitaplarınızı açın.'],
      q: 'Karşılıklı konuşmalarda konuşan kişiyi belirten sözden sonra hangi işaret konur?', a: 'İki nokta',
      h: 'İki nokta = “şimdi açıklıyorum” kapısı. Tiyatro metni: “Ali:”.' },
    { id: '14-ucnokta', e: '…', t: 'Üç nokta (…)', p: 6,
      s: ['**Tamamlanmamış** cümlelerin sonuna konur.',
          '**Açıkça yazılmak istenmeyen** ifadelerin yerine: b… yoluna gidecek.',
          'Alıntıya **eklenmeyen bölümlerin** yerine konur.',
          '**Ünlem ve seslenmelerde** anlamı pekiştirmek için: Hey Ali… Canım, ciğerim Ali…',
          'Üç nokta yerine iki nokta **kullanılmaz**; ama **ünlem ve soru işaretinden sonra** iki nokta kullanılır: **Canımdan can koptu!..**'],
      x: ['✅ Bir varmış bir yokmuş**…** (tamamlanmamış)',
          '✅ Eyvah**!..** Tren kaçtı. (ünlemden sonra iki nokta)'],
      q: 'Ünlem veya soru işaretinden sonra üç nokta yerine kaç nokta kullanılır?', a: 'İki nokta (!.. ?..)',
      h: '! + .. = 3 işaret. Ünlemin kendi noktası var, iki tane daha eklersin: “!..”' },
    { id: '14-soru', e: '❓', t: 'Soru işareti (?)', p: 6,
      s: ['Soru eki veya sözü olan cümlelerin sonuna: Yemek yedin mi? · Vizeden kaç aldın?',
          'Soru eki olmadan **tonlamayla** soru bildiren cümlelerden sonra: Numaran?',
          '**Bilinmeyen, kesin olmayan** yer, tarih için: Ana Altayca (?-?), ?-1458.',
          '**mı/mi** alan yan cümle **zarf tümleci** ise sonda soru işareti konmaz: Hava karardı **mı** ahırı kontrol etme vakti geldi demektir.',
          'Sıralı soru cümlelerinde soru işareti **en sona** konur: İstanbul’dan mı, İzmir’den mi, Bodrum’dan mı gelecek?'],
      x: ['✅ Ödevini yaptın mı**?**',
          '✅ Hava karardı mı eve dönerim. (zarf tümleci → soru işareti yok)',
          '✅ Bugün mü, yarın mı gelecek**?** (sıralı soruda en sona)'],
      q: '“Ana Altayca (?-?)” örneğinde soru işareti neyi gösterir?', a: 'Bilinmeyen, kesin olmayan tarihi',
      h: '“?” = “Bilmiyorum” rozeti: (?-1458) doğum tarihi belli değil.' },
    { id: '14-unlem', e: '❗', t: 'Ünlem işareti (!)', p: 6,
      s: ['**Sevinç, kıvanç, acı, korku, şaşma** gibi duyguları anlatan cümlelerin sonuna: Ne mutlu Türk’üm diyene!',
          '**Seslenme, hitap ve uyarı** sözlerinden sonra: Ey Türk gençliği!',
          '**Alay, kinaye, küçümseme** için sözden hemen sonra **yay ayraç içinde** ünlem: O kadar akıllı **(!)** ki ne desem anlıyor.'],
      x: ['✅ Ne güzel bir gün**!**',
          '✅ Dikkat**!** Köpek var.',
          '✅ Çok çalışkan **(!)** bir öğrenci. (alay)'],
      q: '“O kadar akıllı (!) ki…” cümlesinde ayraç içindeki ünlem ne anlam katar?', a: 'Alay, kinaye veya küçümseme',
      h: '(!) = göz kırpan ünlem: “akıllı (!)” aslında akıllı değil.' },
    { id: '14-egik', e: '⁄', t: 'Eğik çizgi (/)', p: 7,
      s: ['Şiir dizeleri **yan yana** yazıldığında: Eylül toparlandı gitti işte / Ekim filan da gider…',
          '**Adreste** apartman ve daire numarası arasında, semt ile şehir arasında: **6/21, Atakum/Samsun**.',
          '**Tarihlerde**: 18/10/1991.',
          '**Genel ağ adreslerinde** ve matematikte **bölme**: 100/2=50.'],
      x: ['✅ Adres: Gül Apt. No: **6/21** Atakum**/**Samsun',
          '✅ Tarih: **18/10/1991**'],
      q: 'Şiir dizeleri yan yana yazıldığında aralarına hangi işaret konur?', a: 'Eğik çizgi',
      h: 'Eğik çizgi = duvar: dizeleri, daireleri, günleri ayırır.' },
    { id: '14-tirnak', e: '❝', t: 'Tırnak işareti (“ ”)', p: 7,
      s: ['**Alıntılar** tırnak içinde yazılır; alıntının sonundaki işaret (. ? !) **tırnağın içinde** kalır.',
          'Cümlede **vurgulanmak** istenen söz: Yeni bir “salgın” başlayacak.',
          'Cümle içinde **eser, yazı adları ve bölüm başlıkları**: “Noktalama İşaretleri” işlenecek.',
          'Tırnaktan sonra gelen ekler için **kesme kullanılmaz**: “Yeni Tarama Sözlüğü”nde.',
          'Bilimsel künyede **makale adları** tırnak içinde yazılır.'],
      x: ['✅ Atatürk “Yurtta sulh, cihanda sulh**.**” demiştir. (nokta tırnağın içinde)',
          '✅ “Çalıkuşu”**nu** okudum. (tırnaktan sonra kesme yok)',
          '❌ “Çalıkuşu”’nu'],
      q: 'Tırnak içindeki sözden sonra gelen ek nasıl yazılır?', a: 'Kesme işareti kullanılmadan: “Yeni Tarama Sözlüğü”nde',
      h: 'Tırnak zaten ayırıyor, kesmeye gerek yok: ”nde.' },
    { id: '14-tektirnak', e: '❛', t: 'Tek tırnak (‘ ’)', p: 7,
      s: ['Tırnak içindeki cümlenin **içinde yeniden** tırnağa alınması gereken sözü belirtir.',
          'Örnek: “Atatürk henüz **‘Gazi Mustafa Kemal Paşa’** idi…” (Falih Rıfkı Atay)'],
      x: ['✅ “Annem bana ‘Erken gel.’ dedi.” diye anlattı.'],
      q: 'Tırnak içindeki bir cümlede yeniden tırnağa alınması gereken söz için hangi işaret kullanılır?', a: 'Tek tırnak',
      h: 'Tırnak içinde tırnak = matruşka: büyük tırnağın içine küçük tırnak.' },
    { id: '14-ayrac', e: '( )', t: 'Yay ayraç ( )', p: 8,
      s: ['Cümledeki anlamı tamamlayan, **cümlenin dışında kalan ek bilgiler** için: (Mehmet Bey polisti.)',
          '**Tiyatro ve senaryolarda** konuşanın **hareketlerini, durumunu** göstermek için: Muazzez (belini tutup inleyerek)…',
          'Alıntının **eserini, yazarını, künyesini** göstermek için: (Falih Rıfkı Atay)'],
      x: ['✅ Ahmet **(belini tutarak)**: Çok yoruldum. (tiyatro)',
          '✅ Ali (benim kuzenim) yarın geliyor.'],
      q: 'Tiyatro eserlerinde konuşanın hareketlerini göstermek için hangi işaret kullanılır?', a: 'Yay ayraç',
      h: 'Ayraç = fısıltı: ana cümleyi bozmadan ek bilgi verir.' },
    { id: '14-kesme', e: '’', t: 'Kesme işareti (’): kullanılır', p: 8,
      s: ['**Özel adlara** getirilen iyelik, durum ve bildirme ekleri: Ayşe’ye, Türkiye’miz, Türk’üm, Eski Çağ’da.',
          'Kişi adlarından sonraki **saygı ve unvan** sözlerine gelen ekler: **Serkan Bey’den, Enver Paşa’dan**.',
          '**Kısaltmalara** gelen ekler: **TDK’ye, ABD’den**.',
          '**Sayılara** gelen ekler: **1991’de, 3’üncü kat**.',
          '**Belirli tarih** bildiren ay ve gün adlarına gelen ekler: o **12 Ağustos’u**.'],
      x: ['✅ **Ankara’ya** gittim. · **Ayşe’nin** kitabı',
          '✅ **1923’te** · **TDK’den** · **Ahmet Bey’e**'],
      q: '“Serkan Bey’den” örneğinde kesme işareti neden kullanılmıştır?', a: 'Kişi adından sonraki unvan sözüne gelen eki ayırmak için',
      h: 'Kesme 5 yerde: Özel ad, Unvan, Kısaltma, Sayı, Tarih → “Ö-U-K-S-T: Öğretmen Uzun Kısa Sınav Tasarladı.”' },
    { id: '14-kesmeyok', e: '🙅', t: 'Kesme işareti kullanılmaz', p: 8,
      s: ['**Kurum, kuruluş, kurul, iş yeri** adlarına gelen ekler: **Türk Dil Kurumundan, Bakanlar Kurulunun, Cengiz Bakkalın**.',
          'Sonunda 3. teklik iyelik olan özel ada **başka iyelik** gelince: **Boğaz Köprümüzün**, Amik Ovamızın.',
          'Özel adlara gelen **yapım ekleri, çokluk eki** ve sonrakiler: **Türkçenin, Türklükten, Farsların**.',
          '**Başbakanlık, Rektörlük** gibi sözler: **Rektörlüğe**.',
          'Özel ad yerine kullanılan **“o” zamiri** büyük yazılmaz, eki **kesmeyle ayrılmaz**.'],
      x: ['✅ **Türk Dil Kurumuna** yazdık. (kurum adı → kesme yok)',
          '✅ **Türkçenin** zenginliği (yapım eki → kesme yok)',
          '❌ Türk Dil Kurumu’na · Türkçe’nin'],
      q: '“Türk Dil Kurumundan” örneğinde neden kesme işareti kullanılmaz?', a: 'Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmadığı için',
      h: 'Kurum adı zaten uzun ve büyük harfli → kesmeye gerek yok. Türkçe-nin: “-çe” yapım eki → kesme yok.' },
    { id: '14-yumusama', e: '🧈', t: 'Kesmeye rağmen yumuşama', p: 8,
      s: ['Sonu **p, ç, t, k** ile biten özel adlara **ünlüyle başlayan** ek gelince, kesme olsa da son ses **yumuşatılarak söylenir**.',
          '**Ahmet → Ahmedi**, Halit → Halidi, Şahap → Şahabı',
          '**Sinop → Sinobu**, Tokat → Tokadı, Zonguldak → **Zonguldağı**, Kerkük → Kerküğü, Bosna-Hersek → Bosna-Herseği.'],
      x: ['Yazılış: **Ahmet’i** gördüm. → Okunuş: “Ahmedi”',
          'Yazılış: **Tokat’a** gittik. → Okunuş: “Tokada”'],
      q: '“Tokat” kelimesine ünlüyle başlayan ek geldiğinde nasıl söylenir?', a: 'Tokadı (son ses yumuşar)',
      h: 'p-ç-t-k = sert ünsüzler (“Pıtırcık”). Ünlü gelince yumuşar: Ahmet → Ahmed’i.' },
  ],
  timeline: [],
  pairs: [
    ['Nokta', 'Sıra sayısı, çarpma'], ['Virgül', 'Hitap, kesir'], ['Noktalı virgül', 'Virgüllü grupları ayırır'],
    ['İki nokta', 'Konuşan kişiden sonra'], ['Üç nokta', 'Tamamlanmamış cümle'], ['Soru işareti', 'Bilinmeyen tarih (?-?)'],
    ['(!)', 'Alay, kinaye'], ['Eğik çizgi', 'Yan yana şiir dizeleri'], ['Tek tırnak', 'Tırnak içinde tırnak'],
    ['Yay ayraç', 'Tiyatroda hareket'], ['Kesme', 'Özel ada gelen ek'],
  ],
};

export const rows = `
14|4|Genel|Noktalama işaretlerinin kullanım amaçları arasında hangisi yoktur?|Kelime türetmek|Cümlenin yapısını belirlemek|Anlaşılırlığı artırmak|Vurgu ve tonlamayı belirginleştirmek|Noktalama yapı, duraklama, anlaşılırlık ve vurgu için kullanılır.
14|4|Genel|Noktalama işaretleri nasıl yazılır?|Kelimeye bitişik yazılır, kendisinden sonra bir harf boşluk bırakılır|Kelimeden ayrı yazılır|Önce ve sonra boşluk bırakılır|Boşluk hiç bırakılmaz|Her işaret kelimeye bitişik yazılır, sonrasında bir boşluk bırakılır.
14|4|Nokta|Noktanın en temel görevi nedir?|Cümlelerin sonuna konulması|Hitaptan sonra konulması|Alıntıları göstermesi|Soru bildirmesi|Noktanın en temel görevi cümle sonuna konmasıdır.
14|4|Nokta|“1. (birinci), 5. (beşinci)” örneklerinde nokta hangi görevde kullanılmıştır?|Sıra sayılarında|Kısaltmalarda|Tarihlerde|Saatlerde|Sıra sayılarında nokta kullanılır.
14|4|Nokta|“12.05.2023” örneğinde nokta ne iş görür?|Gün, ay ve yılı ayırır|Saat ve dakikayı ayırır|Çarpma işareti olur|Kısaltma yapar|Tarihlerde gün, ay ve yıl arasında nokta kullanılır.
14|4|Nokta|“12.2=24” örneğinde nokta hangi işlemi gösterir?|Çarpma|Bölme|Toplama|Çıkarma|Matematikte nokta çarpma yerine kullanılır.
14|4|Virgül|“Annesinden, babasından, evinden ayrı olmak çok zordu.” cümlesinde virgül neden kullanılmıştır?|Eş görevli kelimeleri ayırmak için|Sıralı cümleleri ayırmak için|Hitaptan sonra|Kesir göstermek için|Eş görevli kelime grupları arasında virgül kullanılır.
14|4|Virgül|“Hamdım, yandım, piştim.” cümlesinde virgül ne görev yapar?|Sıralı cümleleri ayırır|Anlam karışıklığını önler|Hitabı ayırır|Kesir gösterir|Sıralı cümleler arasında virgül kullanılır.
14|4|Virgül|“Bugün geleceğim, dedi.” cümlesinde virgül neden kullanılmıştır?|Tırnak içinde olmayan alıntı cümlesinden sonra|Hitaptan sonra|Kesir için|Zarf-fiilden sonra|Tırnaksız alıntı cümlelerinden sonra virgül konur.
14|4|Virgül|“Bu gece, kuşu üşümüştü.” cümlesinde virgülün görevi nedir?|Anlam karışıklığını engellemek|Sıralı cümleleri ayırmak|Hitabı belirtmek|Alıntıyı göstermek|Virgül, anlam karışıklığını önlemek için konmuştur.
14|5|Virgül|“35,3” örneğinde virgül hangi görevdedir?|Kesir ifadesi|Sıra sayısı|Tarih|Saat|Kesir ifadelerinde virgül kullanılır.
14|5|Virgül|Aşağıdakilerden hangisinden sonra virgül kullanılır?|Hitap için kullanılan kelime gruplarından sonra|Şart ekinden sonra|“ve” bağlacından sonra|“hem…hem” bağlacından sonra|Hitaptan sonra virgül konur: Sevgili Arkadaşım,
14|5|Virgül|Hangi bağlaçlardan önce ve sonra virgül kullanılmaz?|ve, veya, yahut, ya…ya, hem…hem|ama, fakat, lakin|çünkü, zira|ki, oysa|Bu bağlaçlardan önce ve sonra virgül kullanılmaz.
14|5|Virgül|“Seni seviyorsa geri dönecektir.” cümlesinde virgül kullanılmamasının sebebi nedir?|Şart ekinden sonra virgül kullanılmaz|Cümle kısa olduğu için|Hitap olmadığı için|Soru cümlesi olduğu için|Şart ekinden sonra virgül konmaz.
14|5|Noktalı virgül|“At ölür, meydan kalır; yiğit ölür, şan kalır.” cümlesinde hangi işaret, içinde virgül olan sıralı cümleleri ayırır?|Noktalı virgül|İki nokta|Üç nokta|Eğik çizgi|İçinde virgül barındıran sıralı cümleleri noktalı virgül ayırır.
14|5|Noktalı virgül|Zaten virgülle ayrılmış tür veya takım adlarını birbirinden ayırmak için hangi işaret kullanılır?|Noktalı virgül|Virgül|Kesme|Tırnak|Virgüllü grupları noktalı virgül ayırır.
14|5|Noktalı virgül|“Şu yeni öğrenci; azimli, çalışkan, sevecen birine benziyor.” cümlesinde noktalı virgül nerede kullanılmıştır?|Özneden sonra|Yüklemden sonra|Hitaptan sonra|Şart ekinden sonra|Eş değer ögeler arasında virgül olan cümlelerde özneden sonra noktalı virgül kullanılabilir.
14|5|İki nokta|Kendisiyle ilgili örnek veya açıklama verilecek cümlenin sonuna hangi işaret konur?|İki nokta|Noktalı virgül|Üç nokta|Virgül|Açıklama ve örnek öncesi iki nokta konur.
14|5|İki nokta|Karşılıklı konuşmalarda konuşan kişiyi belirten sözden sonra hangi işaret konur?|İki nokta|Virgül|Tırnak|Eğik çizgi|Örnek: Gazeteci: Bir dakika daha.
14|5|İki nokta|“100:4=25” örneğinde iki nokta hangi işlemi gösterir?|Bölme|Çarpma|Toplama|Çıkarma|Matematikte iki nokta bölme işaretidir.
14|6|Üç nokta|Anlatımı tamamlanmamış cümlelerin sonuna hangi işaret konur?|Üç nokta|Nokta|İki nokta|Noktalı virgül|Tamamlanmamış cümlelerin sonuna üç nokta konur.
14|6|Üç nokta|“Böyle devam ederse b… yoluna gidecek.” cümlesinde üç nokta neden kullanılmıştır?|Açıkça yazılmak istenmeyen ifadenin yerine|Alıntıya eklenmeyen bölüm yerine|Seslenmeyi pekiştirmek için|Cümle tamamlandığı için|Açıkça yazılmak istenmeyen ifadeler yerine üç nokta kullanılır.
14|6|Üç nokta|“Canımdan can koptu!..” örneğinde ünlemden sonra neden iki nokta kullanılmıştır?|Ünlem ve soru işaretinden sonra üç nokta yerine iki nokta kullanıldığı için|Yazım yanlışı olduğu için|Cümle bir hitap olduğu için|İki nokta her zaman kullanılabilir|Ünlem ve soru işaretinden sonra üç nokta yerine iki nokta kullanılır.
14|6|Soru işareti|“Numaran?” sözünde soru eki olmamasına rağmen neden soru işareti kullanılmıştır?|Tonlama ile soru bildirdiği için|Cümle çok kısa olduğu için|Hitap olduğu için|Yanlış kullanılmıştır|Soru eki olmasa da vurgu ve tonlamayla soru bildiren sözlerden sonra soru işareti konur.
14|6|Soru işareti|“Ana Altayca (?-?)” ve “?-1458” örneklerinde soru işareti neyi gösterir?|Bilinmeyen veya kesin olmayan tarihi|Alay anlamını|Hitabı|Ara sözü|Bilinmeyen, kesin olmayan yer ve tarihlerde soru işareti kullanılır.
14|6|Soru işareti|“Hava karardı mı ahırı kontrol etme vakti geldi demektir.” cümlesinin sonuna neden soru işareti konmaz?|mı alan yan cümle zarf tümleci görevinde olduğu için|Cümle olumsuz olduğu için|Cümlede hitap olduğu için|Cümle tırnak içinde olmadığı için|mı/mi alan yan cümle zarf tümleci görevindeyse soru işareti konmaz.
14|6|Soru işareti|Soru ifadesi taşıyan sıralı cümlelerde soru işareti nereye konur?|En sona|Her cümlenin sonuna|En başa|Hiç konmaz|Örnek: İstanbul’dan mı, İzmir’den mi, Bodrum’dan mı gelecek?
14|6|Ünlem|“Ne mutlu Türk’üm diyene!” cümlesinde ünlem işareti neden kullanılmıştır?|Sevinç, kıvanç gibi bir duyguyu anlattığı için|Soru bildirdiği için|Alay anlamı kattığı için|Alıntı olduğu için|Duygu bildiren cümlelerin sonuna ünlem konur.
14|6|Ünlem|“Ey Türk gençliği!” sözünde ünlem işareti hangi görevdedir?|Seslenme ve hitaptan sonra|Alay ve kinaye|Bilinmeyen tarih|Tamamlanmamış cümle|Seslenme, hitap ve uyarı sözlerinden sonra ünlem konur.
14|7|Ünlem|“O kadar akıllı (!) ki ne desem anlıyor.” cümlesinde ayraç içindeki ünlem ne anlam katar?|Alay, kinaye veya küçümseme|Sevinç|Korku|Soru|Alay ve küçümseme için yay ayraç içinde ünlem kullanılır.
14|7|Eğik çizgi|Şiir dizeleri yan yana yazıldığında aralarına hangi işaret konur?|Eğik çizgi|Virgül|Noktalı virgül|Kesme|Yan yana yazılan dizeler eğik çizgiyle ayrılır.
14|7|Eğik çizgi|“6/21, Atakum/Samsun” örneğinde eğik çizgi neyi ayırır?|Apartman ve daire numarasını, semt ve şehri|Gün ve ayı|Şiir dizelerini|Saat ve dakikayı|Adres yazarken eğik çizgi bu ögeleri ayırır.
14|7|Tırnak|Alıntının sonunda bulunan nokta, soru veya ünlem işareti nerede kalmalıdır?|Tırnağın içinde|Tırnağın dışında|Hiç kullanılmamalı|Tırnaktan önce iki kez|Alıntının sonundaki işaret tırnağın içinde kalır.
14|7|Tırnak|“Yeni bir “salgın” başlayacak.” cümlesinde tırnak işareti ne amaçla kullanılmıştır?|Vurgulanmak istenen kelimeyi göstermek için|Alıntı yapmak için|Eser adını göstermek için|Hitap için|Vurgulanmak istenen kelimeler tırnak içine alınır.
14|7|Tırnak|Aşağıdakilerden hangisi doğru yazılmıştır?|“Yeni Tarama Sözlüğü”nde|“Yeni Tarama Sözlüğü”’nde|“Yeni Tarama Sözlüğü” nde|Yeni Tarama Sözlüğü’nde”|Tırnak içindeki sözlerden sonra gelen ekler kesmeyle ayrılmaz.
14|7|Tek tırnak|Tırnak içindeki cümlede yeniden tırnağa alınması gereken söz için hangi işaret kullanılır?|Tek tırnak|Yay ayraç|Kesme|Eğik çizgi|Örnek: “Atatürk henüz ‘Gazi Mustafa Kemal Paşa’ idi.”
14|8|Yay ayraç|Tiyatro eserlerinde konuşanın hareketlerini ve durumunu göstermek için hangi işaret kullanılır?|Yay ayraç|Tırnak|İki nokta|Kesme|Örnek: Muazzez (belini tutup inleyerek) odadan içeri girdi.
14|8|Yay ayraç|Alıntının aktarıldığı eseri veya yazarını göstermek için hangi işaret kullanılır?|Yay ayraç|Tek tırnak|Eğik çizgi|Üç nokta|Örnek: (Falih Rıfkı Atay).
14|8|Kesme|Özel adlara getirilen iyelik, durum ve bildirme ekleri nasıl yazılır?|Kesme işaretiyle ayrılır|Kesmesiz bitişik yazılır|Ayrı yazılır|Tırnak içinde yazılır|Örnek: Ayşe’ye, Türkiye’miz, Türk’üm.
14|8|Kesme|Aşağıdakilerin hangisinde kesme işareti yanlış kullanılmıştır?|Türk Dil Kurumu’ndan|TDK’ye|1991’de|Enver Paşa’dan|Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz: Türk Dil Kurumundan.
14|8|Kesme|“Türkçenin, Türklükten, Farsların” kelimelerinde neden kesme işareti yoktur?|Özel adlara getirilen yapım ve çokluk eklerinden sonra kesme kullanılmaz|Bunlar özel ad değildir|Yazım yanlışıdır|Kısaltma oldukları için|Yapım ekleri, çokluk eki ve sonrakiler kesmeyle ayrılmaz.
14|8|Kesme|“Boğaz Köprümüzün güzelliği” örneğinde neden kesme kullanılmamıştır?|Sonunda 3. teklik iyelik olan özel ada başka iyelik eki geldiği için|Kurum adı olduğu için|Sayı olduğu için|Tarih olduğu için|3. teklik iyelikli özel ada başka iyelik gelince kesme konmaz.
14|8|Kesme|Özel adlar yerine kullanılan “o” zamiri için hangisi doğrudur?|Büyük harfle yazılmaz ve ekleri kesmeyle ayrılmaz|Büyük harfle yazılır|Ekleri kesmeyle ayrılır|Tırnak içinde yazılır|“o” zamiri büyük yazılmaz, eki kesmeyle ayrılmaz.
14|8|Kesme|“1991’de, 3’üncü kat” örneklerinde kesme işareti neden kullanılmıştır?|Sayılara getirilen ekleri ayırmak için|Kısaltmalara gelen ekleri ayırmak için|Unvanlara gelen ekleri ayırmak için|Kurum adlarına gelen ekleri ayırmak için|Sayılara gelen ekler kesmeyle ayrılır.
14|8|Kesme|“Seninle tanıştığım o 12 Ağustos’u hatırlıyorum.” cümlesinde kesme neden kullanılmıştır?|Belirli bir tarih bildiren ay adına gelen eki ayırmak için|Ay adları hep kesmeyle yazıldığı için|Sayıya gelen eki ayırmak için|Kurum adı olduğu için|Belirli tarih bildiren ay ve gün adlarına gelen ekler kesmeyle ayrılır.
14|8|Kesme|“Sinop” kelimesine ünlüyle başlayan bir ek geldiğinde nasıl söylenir?|Sinobu|Sinopu|Sinopı|Sinoğu|p, ç, t, k ile biten özel adlarda kesmeye rağmen son ses yumuşatılarak söylenir.
14|8|Kesme|Rektörlük kelimesine ünlüyle başlayan ek geldiğinde nasıl yazılır?|Rektörlüğe|Rektörlük’e|Rektörlük’ğe|Rektörlüke|Başbakanlık, Rektörlük gibi sözlere gelen ekler kesmeyle ayrılmaz: Rektörlüğe.
`;
