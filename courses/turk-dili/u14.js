// Ünite 14 · Noktalama İşaretleri. Kaynak: turk-dili/pdf/tdi101_unite14.pdf ("p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Noktalama İşaretleri',
  short: 'Nokta, virgül, kesme…',
  color: '#5A4FA0',
  e: '❗',
  cards: [
    { id: '14-amac', e: '🎯', t: 'Noktalama neden var?', p: 4,
      s: ['Noktalama işaretlerinin amaçları şunlardır: Cümlenin **yapısını** ve **duraklama yerlerini** göstermek.',
          'Ayrıca cümleyi **daha anlaşılır** yapmak, **vurguyu** ve tonlamayı belirginleştirmek.',
          'Türkçede on iki noktalama işareti vardır. Listesi ekteki kutudadır.',
          'Her işaret **kelimeye bitişik** yazılır.',
          'İşaretten **sonra bir harf boşluk** bırakılır.'],
      x: ['İşaretler: nokta, virgül, noktalı virgül, iki nokta, üç nokta, soru işareti, ünlem işareti, eğik çizgi, tırnak, tek tırnak, ayraç, kesme.', '✅ Geldim**,** gördüm**,** yendim**.**', '❌ Geldim **,** gördüm **,** yendim **.**'],
      q: 'Noktalama işaretleri kelimeye nasıl yazılır?', a: 'Kelimeye bitişik, sonrasında bir harf boşluk bırakılarak',
      h: 'İşaret kelimeye yapışır, sonra nefes alır (bir boşluk). “Yapış, sonra boşluk.”' },
    { id: '14-nokta', e: '⏺️', t: 'Nokta (.)', p: 4,
      s: ['Noktanın en temel görevi şudur: **Cümlenin sonuna** konur.',
          'Bazı **kısaltmaların** sonuna konur. Örneğin Dr., Prof., Alm., Cad.',
          '**Sıra sayılarında** kullanılır. Örneğin 1. birinci, 5. beşinci demektir.',
          '**Tarihlerde** gün, ay ve yıl arasına konur. **Saat ile dakika** arasına da konur.',
          '**İnternet adreslerinde** kullanılır. Matematikte de **çarpma** yerine kullanılır.'],
      x: ['✅ Ders bitti**.**', '✅ **Dr.** Ayşe Yılmaz', '✅ **3.** sınıf', '✅ Tarih: **12.05.2023**', '✅ Saat: **10.00**, **12.30’da**', '✅ Çarpma: **12.2=24**'],
      q: 'Matematikte nokta hangi işlem yerine kullanılır?', a: 'Çarpma',
      h: 'Nokta 6 iş yapar: Cümle sonu, Kısaltma, Sıra, Tarih, Saat, Çarpma (+ internet). “Can Kız Sırada Tarih Saatini Çarptı.”' },
    { id: '14-virgul', e: '〰️', t: 'Virgül (,): kullanılır', p: 4,
      s: ['Virgül **eş görevli** kelimelerin arasına konur.',
          'Virgül **sıralı cümlelerin** arasına konur.',
          'Tırnak içine alınmayan bir **alıntıdan sonra** konur.',
          'Virgül **anlam karışıklığını** önlemek için de konur.',
          'Ayrıca **hitaptan** sonra, **kesirli sayılarda** ve art arda gelen zarf-fiillerden sonra konur.'],
      x: ['✅ Annesinden**,** babasından**,** evinden ayrı olmak', '✅ Hamdım**,** yandım**,** piştim.', '✅ Bugün geleceğim**,** dedi.', '✅ Bu gece**,** kuşu üşümüştü.', '✅ Sevgili Arkadaşım**,**', '✅ Kesir: **35,3**', '✅ dönerek**,** bağırarak'],
      q: '“Bu gece, kuşu üşümüştü.” cümlesinde virgül hangi amaçla kullanılmıştır?', a: 'Anlam karışıklığını önlemek için',
      h: 'Virgülsüz: “Bu gece kuşu” (bir kuş türü?). Virgül = anlam bekçisi.' },
    { id: '14-virgulyok', e: '🚫', t: 'Virgül kullanılmaz', p: 5,
      s: ['Bazı bağlaçlardan **önce ve sonra** virgül konmaz.',
          'Bu bağlaçlar şunlardır: **ve**, veya, yahut, ya ya ve **hem hem**.',
          '**Dahi** anlamındaki da ve de bağlacından **sonra** virgül konmaz.',
          '**Şart ekinden sonra** virgül konmaz.'],
      x: ['✅ Hem suçlu hem güçlü.', '✅ Elma **ve** armut aldım.', '❌ Elma**,** ve armut aldım.', '✅ Seni seviyor**sa** geri dönecektir.', '❌ Seni seviyorsa**,** geri dönecektir.'],
      q: '“Seni seviyorsa geri dönecektir.” cümlesinde “seviyorsa”dan sonra neden virgül yoktur?', a: 'Şart ekinden sonra virgül kullanılmaz',
      h: '“ve” zaten bağlar, virgüle gerek yok. “-sa”dan sonra virgül koyma: şart cümlesi akıp gider.' },
    { id: '14-noktalivirgul', e: '⏯️', t: 'Noktalı virgül (;)', p: 5,
      s: ['Noktalı virgül, **virgülle ayrılmış** grupları birbirinden ayırır.',
          'İçinde virgül olan **sıralı cümleleri** de birbirinden ayırır.',
          'Bazı cümlelerde ikiden fazla eş değer öge vardır. Aralarında virgül vardır.',
          'Bu cümlelerde noktalı virgül **özneden sonra** konabilir.'],
      x: ['✅ Birinci sınıftan İngilizce, Türk Dili**;** ikinci sınıftan…', '✅ At ölür, meydan kalır**;** yiğit ölür, şan kalır.', '✅ Şu yeni öğrenci**;** azimli, çalışkan, sevecen…'],
      q: '“At ölür, meydan kalır; yiğit ölür, şan kalır.” cümlesinde noktalı virgül ne iş görür?', a: 'İçinde virgül olan sıralı cümleleri birbirinden ayırır',
      h: 'Noktalı virgül = virgüllerin ağabeyi. Virgül grupları kalabalıksa, grupları o ayırır.' },
    { id: '14-ikinokta', e: '➗', t: 'İki nokta (:)', p: 5,
      s: ['İki nokta, arkasından **örnek ya da açıklama** gelecek cümlenin sonuna konur.',
          '**Karşılıklı konuşmalarda** konuşan kişinin adından sonra konur.',
          '**İnternet adreslerinde** kullanılır.',
          'Matematikte **bölme** işareti olarak kullanılır.'],
      x: ['✅ Çantama şunları koydum**:** kalem, defter, silgi.', '✅ Gazeteci**:** Bir dakika daha.', '✅ http**:**//tdk.gov.tr', '✅ Bölme: **100:4=25**'],
      q: 'Karşılıklı konuşmalarda konuşan kişiyi belirten sözden sonra hangi işaret konur?', a: 'İki nokta',
      h: 'İki nokta = “şimdi açıklıyorum” kapısı. Tiyatro metni: “Ali:”.' },
    { id: '14-ucnokta', e: '…', t: 'Üç nokta (…)', p: 6,
      s: ['Üç nokta **yarım kalan** cümlelerin sonuna konur.',
          '**Açıkça yazılmak istenmeyen** sözlerin yerine konur.',
          'Alıntıda **alınmayan bölümlerin** yerine konur.',
          '**Ünlem** ve **seslenmelerde** anlamı güçlendirmek için konur.',
          'Üç nokta yerine iki nokta **kullanılmaz**.',
          'Ama **ünlem** ve **soru işaretinden** sonra iki nokta kullanılır.'],
      x: ['✅ Bir varmış bir yokmuş**…**', '✅ b**…** yoluna gidecek.', '✅ Hey Ali**…** Canım, ciğerim Ali**…**', '✅ Canımdan can koptu**!..**'],
      q: 'Ünlem veya soru işaretinden sonra üç nokta yerine kaç nokta kullanılır?', a: 'İki nokta (!.. ?..)',
      h: '! + .. = 3 işaret. Ünlemin kendi noktası var, iki tane daha eklersin: “!..”' },
    { id: '14-soru', e: '❓', t: 'Soru işareti (?)', p: 6,
      s: ['Soru işareti, **soru eki** ya da **soru sözü** olan cümlelerin sonuna konur.',
          'Soru eki olmadan **tonlamayla** soru soran cümlelerden sonra da konur.',
          '**Bilinmeyen** ya da kesin olmayan yer ve tarihler için de kullanılır.',
          'Bazen mı ya da mi alan yan cümle bir **zarf tümlecidir**. O zaman sonda soru işareti **konmaz**.',
          '**Sıralı soru** cümlelerinde soru işareti **en sona** konur.'],
      x: ['✅ Yemek yedin mi**?** Vizeden kaç aldın**?**', '✅ Numaran**?**', '✅ Ana Altayca **(?-?)**, **?-1458**', '✅ Hava karardı mı ahırı kontrol etme vakti geldi demektir.', '✅ İstanbul’dan mı, İzmir’den mi, Bodrum’dan mı gelecek**?**'],
      q: '“Ana Altayca (?-?)” örneğinde soru işareti neyi gösterir?', a: 'Bilinmeyen, kesin olmayan tarihi',
      h: '“?” = “Bilmiyorum” rozeti: (?-1458) doğum tarihi belli değil.' },
    { id: '14-unlem', e: '❗', t: 'Ünlem işareti (!)', p: 6,
      s: ['Ünlem işareti **duygu** anlatan cümlelerin sonuna konur.',
          'Bu duygular sevinç, kıvanç, acı, **korku** ve şaşkınlık olabilir.',
          '**Seslenme**, hitap ve **uyarı** sözlerinden sonra da konur.',
          '**Alay**, kinaye ya da küçümseme için de kullanılır.',
          'Bu durumda ünlem, sözden hemen sonra **yay ayraç içinde** yazılır.'],
      x: ['✅ Ne mutlu Türk’üm diyene**!**', '✅ Ey Türk gençliği**!**', '✅ Dikkat**!** Köpek var.', '✅ O kadar akıllı **(!)** ki ne desem anlıyor.'],
      q: '“O kadar akıllı (!) ki…” cümlesinde ayraç içindeki ünlem ne anlam katar?', a: 'Alay, kinaye veya küçümseme',
      h: '(!) = göz kırpan ünlem: “akıllı (!)” aslında akıllı değil.' },
    { id: '14-egik', e: '⁄', t: 'Eğik çizgi (/)', p: 7,
      s: ['Şiir dizeleri **yan yana** yazılırsa aralarına eğik çizgi konur.',
          '**Adreste** apartman ve daire numarası arasına konur.',
          'Adreste **semt ile şehir** arasına da konur.',
          '**Tarihlerde** kullanılır.',
          '**İnternet adreslerinde** ve matematikte **bölme** işareti olarak kullanılır.'],
      x: ['✅ Eylül toparlandı gitti işte **/** Ekim filan da gider…', '✅ Adres: **6/21**, **Atakum/Samsun**', '✅ Tarih: **18/10/1991**', '✅ Bölme: **100/2=50**'],
      q: 'Şiir dizeleri yan yana yazıldığında aralarına hangi işaret konur?', a: 'Eğik çizgi',
      h: 'Eğik çizgi = duvar: dizeleri, daireleri, günleri ayırır.' },
    { id: '14-tirnak', e: '❝', t: 'Tırnak işareti (“ ”)', p: 7,
      s: ['**Alıntılar** tırnak içinde yazılır.',
          'Alıntının sonundaki nokta, soru ya da ünlem işareti **tırnağın içinde** kalır.',
          'Cümlede **vurgulanmak** istenen söz tırnak içine alınır.',
          'Cümle içindeki **eser adları**, yazı adları ve bölüm başlıkları da tırnak içine alınır.',
          'Tırnaktan sonra gelen eklerde **kesme işareti kullanılmaz**.',
          'Bilimsel künyelerde **makale adları** tırnak içinde yazılır.'],
      x: ['✅ Atatürk “Yurtta sulh, cihanda sulh**.**” demiştir.', '✅ Yeni bir “salgın” başlayacak.', '✅ “Noktalama İşaretleri” işlenecek.', '✅ “Yeni Tarama Sözlüğü”**nde**', '❌ “Çalıkuşu”’nu'],
      q: 'Tırnak içindeki sözden sonra gelen ek nasıl yazılır?', a: 'Kesme işareti kullanılmadan: “Yeni Tarama Sözlüğü”nde',
      h: 'Tırnak zaten ayırıyor, kesmeye gerek yok: ”nde.' },
    { id: '14-tektirnak', e: '❛', t: 'Tek tırnak (‘ ’)', p: 7,
      s: ['Bazen tırnak içindeki bir cümlenin **içinde** yeniden tırnak gerekir.',
          'O zaman **tek tırnak** kullanılır.',
          'Bu örnek **Falih Rıfkı Atay**’dan alınmıştır.'],
      x: ['✅ “Atatürk henüz **‘Gazi Mustafa Kemal Paşa’** idi…”', '✅ “Annem bana ‘Erken gel.’ dedi.” diye anlattı.'],
      q: 'Tırnak içindeki bir cümlede yeniden tırnağa alınması gereken söz için hangi işaret kullanılır?', a: 'Tek tırnak',
      h: 'Tırnak içinde tırnak = matruşka: büyük tırnağın içine küçük tırnak.' },
    { id: '14-ayrac', e: '( )', t: 'Yay ayraç ( )', p: 8,
      s: ['Yay ayraç, cümleyi tamamlayan **ek bilgiler** için kullanılır. Bu bilgiler cümlenin dışında kalır.',
          '**Tiyatro** ve senaryolarda konuşanın **hareketlerini** ve durumunu göstermek için kullanılır.',
          'Alıntının **eserini**, yazarını ve künyesini göstermek için de kullanılır.'],
      x: ['✅ **(Mehmet Bey polisti.)**', '✅ Muazzez **(belini tutup inleyerek)**: …', '✅ **(Falih Rıfkı Atay)**', '✅ Ali (benim kuzenim) yarın geliyor.'],
      q: 'Tiyatro eserlerinde konuşanın hareketlerini göstermek için hangi işaret kullanılır?', a: 'Yay ayraç',
      h: 'Ayraç = fısıltı: ana cümleyi bozmadan ek bilgi verir.' },
    { id: '14-kesme', e: '’', t: 'Kesme işareti (’): kullanılır', p: 8,
      s: ['**Özel adlara** gelen iyelik, durum ve bildirme ekleri kesmeyle ayrılır.',
          'Kişi adından sonraki **saygı** ve **unvan** sözlerine gelen ekler de kesmeyle ayrılır.',
          '**Kısaltmalara** gelen ekler kesmeyle ayrılır.',
          '**Sayılara** gelen ekler kesmeyle ayrılır.',
          '**Belirli bir tarih** bildiren ay ve gün adlarına gelen ekler de kesmeyle ayrılır.'],
      x: ['✅ Ayşe’ye, Türkiye’miz, Türk’üm, Eski Çağ’da', '✅ **Serkan Bey’den**, Enver Paşa’dan', '✅ **TDK’ye**, ABD’den', '✅ **1991’de**, 3’üncü kat', '✅ o **12 Ağustos’u**'],
      q: '“Serkan Bey’den” örneğinde kesme işareti neden kullanılmıştır?', a: 'Kişi adından sonraki unvan sözüne gelen eki ayırmak için',
      h: 'Kesme 5 yerde: Özel ad, Unvan, Kısaltma, Sayı, Tarih. “Ö-U-K-S-T: Öğretmen Uzun Kısa Sınav Tasarladı.”' },
    { id: '14-kesmeyok', e: '🙅', t: 'Kesme işareti kullanılmaz', p: 8,
      s: ['**Kurum**, kuruluş, kurul ve iş yeri adlarına gelen ekler kesmeyle **ayrılmaz**.',
          'Bazı özel adların sonunda 3. teklik iyelik eki vardır. Bunlara başka iyelik gelince kesme konmaz.',
          'Özel adlara gelen **yapım ekleri** ve **çokluk eki** kesmeyle ayrılmaz. Onlardan sonraki ekler de ayrılmaz.',
          'Başbakanlık ve Rektörlük gibi sözlere gelen ekler de kesmeyle ayrılmaz.',
          'Özel adın yerine kullanılan **o zamiri** büyük yazılmaz. Eki de kesmeyle ayrılmaz.'],
      x: ['✅ **Türk Dil Kurumundan**, Bakanlar Kurulunun, Cengiz Bakkalın', '✅ **Boğaz Köprümüzün**, Amik Ovamızın', '✅ **Türkçenin**, Türklükten, Farsların', '✅ **Rektörlüğe**', '❌ Türk Dil Kurumu’na', '❌ Türkçe’nin'],
      q: '“Türk Dil Kurumundan” örneğinde neden kesme işareti kullanılmaz?', a: 'Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmadığı için',
      h: 'Kurum adı zaten uzun ve büyük harfli, kesmeye gerek yok. Türkçe-nin: “-çe” yapım eki, kesme yok.' },
    { id: '14-yumusama', e: '🧈', t: 'Kesmeye rağmen yumuşama', p: 8,
      s: ['Bazı özel adlar **p, ç, t, k** ile biter.',
          'Bunlara **ünlüyle başlayan** bir ek gelebilir.',
          'O zaman kesme işareti olsa bile son ses **yumuşatılarak söylenir**.',
          'Ama yazarken harf değişmez. Sadece okunuş değişir.'],
      x: ['Ahmet, okunuşu **Ahmedi**. Halit, okunuşu Halidi. Şahap, okunuşu Şahabı.', 'Sinop, okunuşu **Sinobu**. Tokat, okunuşu Tokadı.', 'Zonguldak, okunuşu **Zonguldağı**. Kerkük, okunuşu Kerküğü. Bosna-Hersek, okunuşu Bosna-Herseği.', 'Yazılış: **Ahmet’i** gördüm. Okunuş: Ahmedi.'],
      q: '“Tokat” kelimesine ünlüyle başlayan ek geldiğinde nasıl söylenir?', a: 'Tokadı (son ses yumuşar)',
      h: 'p-ç-t-k = sert ünsüzler (“Pıtırcık”). Ünlü gelince yumuşar: Ahmet, Ahmed’i diye okunur.' }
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
14|6|Soru işareti|“Ana Altayca (?-?)” ve “?-1458” örneklerinde soru işareti neyi gösterir?|Bilinmeyen veya kesin olmayan tarihi|Tarihin yaklaşık değil kesin olduğunu|Olayın iki ayrı tarih arasında bütünüyle tamamlandığını|Tarihlerin tek bir takvim yılını temsil ettiğini|Bilinmeyen, kesin olmayan yer ve tarihlerde soru işareti kullanılır.|Rakamların açıklama için parantez içine alındığını
14|6|Soru işareti|“Hava karardı mı ahırı kontrol etme vakti geldi demektir.” cümlesinin sonuna neden soru işareti konmaz?|mı alan yan cümle zarf tümleci görevinde olduğu için|Cümle olumsuz olduğu için|Cümlede hitap olduğu için|Cümle tırnak içinde olmadığı için|mı/mi alan yan cümle zarf tümleci görevindeyse soru işareti konmaz.
14|6|Soru işareti|Soru ifadesi taşıyan sıralı cümlelerde soru işareti nereye konur?|En sona|Her cümlenin sonuna|En başa|Hiç konmaz|Örnek: İstanbul’dan mı, İzmir’den mi, Bodrum’dan mı gelecek?
14|6|Ünlem|“Ne mutlu Türk’üm diyene!” cümlesinde ünlem işareti neden kullanılmıştır?|Sevinç, kıvanç gibi bir duyguyu anlattığı için|Soru bildirdiği için|Alay anlamı kattığı için|Alıntı olduğu için|Duygu bildiren cümlelerin sonuna ünlem konur.
14|6|Ünlem|“Ey Türk gençliği!” sözünde ünlem işareti hangi görevdedir?|Seslenme ve hitaptan sonra|Alay ve kinaye|Bilinmeyen tarih|Tamamlanmamış cümle|Seslenme, hitap ve uyarı sözlerinden sonra ünlem konur.
14|7|Ünlem|“O kadar akıllı (!) ki ne desem anlıyor.” cümlesinde ayraç içindeki ünlem ne anlam katar?|Alay, kinaye veya küçümseme|Sözü olduğu gibi övme|Söylenen bilgiden emin olmama|Bildirilen durumdan korkma|Alay ve küçümseme için yay ayraç içinde ünlem kullanılır.|Karşıdakine doğrudan soru sorma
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
