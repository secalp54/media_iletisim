// Ünite 5 · Türk Dilinin Tarihî Gelişimi I. Kaynak: turk-dili/pdf/tdi101_unite5.pdf ("p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'Türk Dilinin Tarihî Gelişimi I',
  short: 'Altaycadan Karahanlıcaya',
  color: '#9A5B13',
  e: '🏺',
  cards: [
    { id: '5-iki', e: '🌗', t: 'İki büyük dönem', p: 4,
      s: ['Türk dilinin geçmişi **iki dönemde** incelenir.',
          'Birinci dönemi **yazılı kaynaklarla takip edemeyiz**. İkinci dönemi ise **yazıyla takip edebiliriz**.',
          'Birinci dönemde Türkçe **vardı**. Ama bugüne ulaşan **yazılı eser yoktur**.',
          'Bu yüzden araştırmacılar **tahminlerle** yorum yapar. Bu döneme **Türk dilinin karanlık dönemi** denir.',
          'Karanlık dönemin **üç alt dönemi** vardır: Altay, En Eski Türkçe ve İlk Türkçe.'],
      q: 'Türk dilinin yazılı kaynaklarla takip edilemeyen dönemine ne ad verilir?', a: 'Karanlık dönem',
      h: 'Karanlık = yazı yok, ışık yok. 3 alt dönem: “Altın En İlk” (Altay, En Eski, İlk Türkçe).' },
    { id: '5-altay', e: '⛰️', t: 'Altay Dönemi: yaklaşık MÖ 9000', p: 4,
      s: ['Bu dönemin diğer adı **Ana Altayca**’dır. Yaklaşık **MÖ 9000** yılına tarihlenir.',
          'Bu dönemde beş dilin **ortak** olduğu düşünülür: **Türk**, Moğol, Mançu-Tunguz, Kore ve Japon dilleri.',
          'Bu bir **tahmindir**. Bu yüzden dönemin başlangıç ve bitiş tarihleri **net değildir**.'],
      q: 'Türk, Moğol, Mançu-Tunguz, Kore ve Japon dillerinin ortak olduğu varsayılan dönem hangisidir?', a: 'Altay Dönemi (Ana Altayca)',
      h: 'Altay = 9000. “Dokuz dağ (Altay) beş dili tek çatıda topladı.”' },
    { id: '5-eneski', e: '🌄', t: 'En Eski Türkçe Dönemi: yaklaşık MÖ 4000', p: 4,
      s: ['Bu dönem yaklaşık **MÖ 4000**’e tarihlenir. Yazılı kaynak olmadığı için sınırları **net değildir**.',
          'Bu dönemde **önce Japonca ve Korece** ana kaynaktan ayrıldı. Sonra diğer diller ayrıldı.',
          'Türkçe bu dönemde **Altay dil birliğinden koptu**.',
          'Böylece **müstakil**, yani bağımsız bir dil oldu.'],
      q: 'Türkçenin Altay dil birliğinden koparak bağımsız bir dil olduğu dönem hangisidir?', a: 'En Eski Türkçe Dönemi',
      h: 'MÖ 4000 = Türkçe evden ayrıldı. İlk giden: Japon ile Kore (“JK önce çıktı”).' },
    { id: '5-sumer', e: '🏛️', t: 'Sümerce ve Türkçe', p: 4,
      s: ['**Sümerler**, **MÖ 4000 ile 2000** arasında Mezopotamya’da yaşadı.',
          'Türkiye’de bu konudaki en önemli çalışmayı **Osman Nedim Tuna** yaptı.',
          'Tuna, iki dil arasında **168 ortak kelime** buldu. **3 benzer ikileme** de buldu.',
          'Sonuç şudur: Türkler en azından MÖ 4000-2000 arasında Sümerlerle **karşılaştı**.',
          'İki toplum birbirinden **kelime aldı**.'],
      x: ['Sümerce **dingir**, Türkçe **Tengri**.', 'Sümerce **kapkagak**, Türkçe **kap kaçak**.', 'Sümerce **uşub**, Türkçe **kuş eb**.', 'Sümerce **me**, Türkçe **ben**.'],
      q: 'Osman Nedim Tuna, Sümerce ile Türkçe arasında kaç ortak kelime tespit etmiştir?', a: '168 ortak kelime (ve 3 benzer ikileme)',
      h: '1-6-8: “Bir Sümerli altı sekiz kelime verdi.” Tuna = nehir, Sümer de nehir (Mezopotamya) kenarında.' },
    { id: '5-ilk', e: '🐎', t: 'İlk Türkçe Devri: Ana Bulgarca ve Ana Türkçe', p: 5,
      s: ['Bu dönemde **Hun**, Avar, Bulgar, Sabir ve **Hazar** gibi Türk toplulukları ortaya çıktı.',
          'Bu dönem çoğunlukla **Hun devri Türk dilidir**.',
          'Dönem **milattan önce** başlar. Milattan sonraki birkaç yüzyılı da kapsar.',
          'Bu dönemden kalan dil malzemesi azdır. Sadece **kişi ve yer adları** ile bazı araç-gereç adları vardır.',
          'Bu dönem **Çin kaynaklarıyla** izlenir. Huncadan Çinceye geçen kelimelere bakılır.',
          'Çünkü Çincenin en eski yazılı kaynakları daha eskidir.'],
      q: 'İlk Türkçe Devri hangi kaynaklarla izlenebilir?', a: 'Huncadan Çinceye geçen kelimeler ve Çin kaynaklarıyla',
      h: 'H-A-B-S-H: “Hunlar Atla Bulgaristan’dan Sabaha Hazar’a.” Kanıt Çin’de.' },
    { id: '5-takip', e: '✍️', t: 'Yazıyla takip edebildiğimiz dönem', p: 5,
      s: ['Bu dönem, ilk yazılı eserlerden **birkaç yüzyıl önce** başlar.',
          'Dilimizin ilk eserleri **8. yüzyıla** aittir.',
          'İlk eserlerden **13. yüzyıla kadar** Türkçe **tek bir yazı dilidir**.',
          'Coğrafya, devlet ve yüzyıl farklı olabilir. Ama **Türk yazı dili tektir**.',
          'Bu yazı dili, Orta Türkçeye kadar bütün tarihî lehçeler için **ortaktır**.'],
      q: 'Türk dili hangi yüzyıla kadar tek bir yazı dili olarak devam etmiştir?', a: '13. yüzyıla kadar',
      h: '8. yy başlar, 13. yy ikiye ayrılır. “8’de yazdık, 13’te ayrıldık.”' },
    { id: '5-lehce', e: '🗣️', t: 'Dil, lehçe, ağız', p: 5,
      s: ['**Dil** için Ergin’in tanımı kullanılır. Dil doğal bir araçtır, canlı bir varlıktır ve gizli antlaşmalar sistemidir.',
          '**Lehçe**, bir dilin koludur. Diğer adı **diyalekttir**.',
          'Lehçe tarihsel, bölgesel ve siyasal sebeplerle ayrılır. Ses, yapı ve söz dizimi bakımından farklılaşır.',
          '**Ağız**, belli bir yerleşim bölgesine özgü dildir.',
          'Ağız **yazı dili hâline gelmemiştir**.'],
      q: 'Belli yerleşim bölgelerine özgü, yazı dili hâline gelmemiş dile ne denir?', a: 'Ağız',
      h: 'Büyükten küçüğe: DİL > LEHÇE > AĞIZ. Ağız = köyün konuşması, yazıya geçmemiş.' },
    { id: '5-eski', e: '📜', t: 'Eski Türkçe 5-12. yy: elde metin olmayan dönem', p: 5,
      s: ['**Eski Türkçe** dönemi **5. ile 12. yüzyıllar** arasındadır.',
          'Bu dönemin ilk kısmına **elde metin olmayan dönem** denir. Bu kısım **5-8. yüzyıllar** arasındadır.',
          'Bu dönem **I. Köktürk** devleti zamanında yazılan metinleri anlatır.',
          'Bu metinler bugüne **ulaşmadı**. Ama **Çin kaynakları** bu eserlerden bahseder.'],
      q: 'Elde metin olmayan dönem hangi devletin zamanına işaret eder?', a: 'I. Köktürk Kağanlığı',
      h: 'I. Köktürk = yazdı ama kayboldu. II. Köktürk = taşa yazdı, kaldı.' },
    { id: '5-orhun', e: '🪨', t: 'Orhun Abideleri: II. Köktürk, 8. yy', p: 6,
      s: ['Bu dönem **II. Köktürk Kağanlığı** dönemidir. Diğer adı **Kutluk devletidir**. 8. yüzyıldadır.',
          'Elimizdeki **en eski Türkçe yazılı kaynaklar** bu dönemde **taşlara** kazındı.',
          'Üç yazıta **Orhun Abideleri** denir: **Tonyukuk**, Köl Tigin ve Bilge Kağan yazıtları.',
          'Bu dönemden başka yazıtlar da vardır.'],
      x: ['Diğer yazıtlar: Çoyr, Hoytu Tamir, Ongin, İhe-Huşotu, İhe-Aşete, İhe-Nur, Hangiday.'],
      q: 'Orhun Abideleri olarak anılan üç yazıt hangileridir?', a: 'Tonyukuk, Köl Tigin ve Bilge Kağan',
      h: 'T-K-B: “Taşa Kazınan Bilgi”. Tonyukuk, Köl Tigin, Bilge Kağan.' },
    { id: '5-alfabe', e: '🔣', t: 'Köktürk alfabesi: 38 harf', p: 6,
      s: ['Bu dönemin eserleri **Köktürk alfabesi** ile yazıldı. Bu alfabede **38 harf** vardır.',
          'Harflerin **4’ü ünlü**, **31’i ünsüz**, 3’ü çift ünsüzdür.',
          'Bu alfabede **bütün ünlüler gösterilmez**. Bu yüzden aynı kelime farklı okunabilir.',
          'Yazılar **sağdan sola** yazılır.'],
      x: ['Aynı kelimenin farklı okunuşları:', 'Kül Tigin ve **Köl Tigin**', 'Tonyukuk ve Tunyukuk', 'Orhon ve Orhun'],
      q: 'Köktürk alfabesi kaç harften oluşur?', a: '38 harf (4 ünlü, 31 ünsüz, 3 çift ünsüz)',
      h: '4 + 31 + 3 = 38. “Dört ünlü, otuz bir ünsüz, üç çift: toplam 38.” Ünlü az, okuyuş farklı.' },
    { id: '5-uygur', e: '☸️', t: 'Uygur Dönemi: 8-9. yy', p: 7,
      s: ['Bu dönemde metinler **Eski Uygur Türkçesi** ile yazıldı.',
          'Uygurlar genellikle **Maniheizm** ve **Budizm** etkisinde eser verdi. Eserlerin çoğu dinî metinlerdir.',
          'Eserler çoğunlukla **Uygur alfabesi** ile yazıldı. Bu alfabe **Soğd kökenlidir**. 18 harfi vardır. Sağdan sola yazılır.',
          'Bu dönemde **Köktürk alfabesiyle** yazılmış metinler de vardır.'],
      q: 'Uygur alfabesi kaç harften oluşur ve hangi kökenlidir?', a: '18 harf, Soğd kökenli',
      h: 'Uygur = 18 yaşında Soğd’lu bir genç. Köktürk 38, Uygur 18: “20 harf farkı”.' },
    { id: '5-karahanli', e: '🕌', t: 'Karahanlıca Dönemi: 10-13. yy', p: 7,
      s: ['Bu dönem **10. ile 13. yüzyıllar** arasındadır.',
          'Bu dönemden kalan metin **azdır**. Ama etkileri **büyüktür**.',
          'Dönemin üç önemli eseri vardır: **Kutadgu Bilig**, **Dîvânü Lûgati’t-Türk** ve Atebetü’l-Hakayık.',
          'Bu döneme ait Türkçeye **Hakaniye Türkçesi** denir. **Han dili** de denir.',
          'Bu dönemde **Arap alfabesi** kullanıldı. Sağdan sola yazıldı.'],
      q: 'Karahanlıca dönemindeki Türkçeye hangi ad verilir?', a: 'Hakaniye Türkçesi ya da Han dili',
      h: 'Karahanlı, yani “Han” dili, Hakaniye (Hakan’ın dili). Üç eser: K-D-A, yani “Kitap Defter Ajanda”.' },
    { id: '5-kb', e: '👑', t: 'Kutadgu Bilig', p: 7,
      s: ['Kutadgu Bilig, **Türk-İslam edebiyatının bilinen ilk büyük eseridir**.',
          'Adı **mutluluk veren bilgi** demektir.',
          'Bir **manzum siyasetnamedir**. Yani devlet yönetimini şiirle anlatır. Yazarı **Yusuf Has Hâcib**’tir.',
          'Eserde dört sembol karakter vardır.',
          'Bu eser şunu kanıtlar: **11. yüzyılda** Türkçe bir **bilim dili** olarak kullanılıyordu.'],
      x: ['**Ay Toldı**: kut ve baht, yani talih.', '**Kün Togdı**: adalet.', '**Ögdülmiş**: akıl ve idrak.', '**Odgurmış**: akıbet, yani sonuç.'],
      q: 'Kutadgu Bilig’in yazarı kimdir?', a: 'Yusuf Has Hâcib',
      h: 'Kutad = kut (mutluluk), Bilig = bilgi. Karakterler: “Ay kutlu, Gün adil, Ögdülmiş akıllı, Odgurmış akıbet.”' },
    { id: '5-dlt', e: '📕', t: 'Dîvânü Lûgati’t-Türk', p: 8,
      s: ['Dîvânü Lûgati’t-Türk, **Türkçenin bilinen ilk sözlüğüdür**.',
          'Yazarı **Kâşgarlı Mahmud**’dur.',
          'Eser **Abbasî halifesi Ebü’l-Kasım Abdullah**’a sunuldu.',
          'Eser **Araplara Türkçe öğretmek** için yazıldı.',
          'Eserde sözlüğün yanında **şiirler** ve gramer kuralları da vardır. Bir **Türk dünyası haritası** da vardır.'],
      q: 'Dîvânü Lûgati’t-Türk hangi amaçla yazılmıştır?', a: 'Araplara Türkçe öğretmek için',
      h: 'Lûgat = sözlük. Kâşgarlı, Araplara “Türkçe öğren!” dedi. İçinde harita da var.' },
    { id: '5-ah', e: '📗', t: 'Atebetü’l-Hakayık', p: 8,
      s: ['Atebetü’l-Hakayık’ı **Edib Ahmed Yüknekî** yazdı.',
          'Eserin **12. yüzyılda** yazıldığı tahmin edilir.',
          'Eser **manzum bir öğüt kitabıdır**. Yani şiirle öğüt verir.',
          'Eser **Muhammed Dâd İspehsâlâr Bey**’e sunuldu. O, Türk ve Acem meliki, yani hükümdarıydı.'],
      q: 'Atebetü’l-Hakayık’ın yazarı kimdir?', a: 'Edib Ahmed Yüknekî',
      h: 'Atebe = eşik, Hakayık = hakikatler: “Hakikatlerin eşiği”, yani öğüt. Edib = edebiyatçı Ahmed.' }
  ],
  timeline: [
    [-9000, 'MÖ 9000', 'Altay dönemi (Ana Altayca)'],
    [-4000, 'MÖ 4000', 'En Eski Türkçe dönemi'],
    [500, '5. yüzyıl', 'Eski Türkçe başlar (I. Köktürk, metinler kayıp)'],
    [720, '8. yüzyıl', 'Orhun Abideleri taşa kazındı (II. Köktürk)'],
    [850, '8-9. yüzyıl', 'Uygur dönemi'],
    [1000, '10. yüzyıl', 'Karahanlıca dönemi başlar'],
    [1070, '11. yüzyıl', 'Kutadgu Bilig: Türkçe bilim dili'],
    [1150, '12. yüzyıl', 'Atebetü’l-Hakayık'],
  ],
  pairs: [
    ['Yusuf Has Hâcib', 'Kutadgu Bilig'], ['Kâşgarlı Mahmud', 'Dîvânü Lûgati’t-Türk'], ['Edib Ahmed Yüknekî', 'Atebetü’l-Hakayık'],
    ['Osman Nedim Tuna', 'Sümerce-Türkçe 168 kelime'], ['Köktürk alfabesi', '38 harf'], ['Uygur alfabesi', '18 harf, Soğd kökenli'],
    ['Hakaniye Türkçesi', 'Karahanlıca'], ['Kün Togdı', 'Adalet'], ['Ögdülmiş', 'Akıl'], ['Ay Toldı', 'Kut, baht'],
  ],
};

export const rows = `
5|4|Dönemler|Türk dilinin geçmişi hangi iki başlık altında incelenir?|Yazılı kaynaklarla takip edemediğimiz ve edebildiğimiz dönem|Eski ve yeni dönem|Doğu ve Batı dönemi|Sözlü ve şiir dönemi|Ünite iki başlık verir: yazıyla takip edilemeyen ve edilebilen dönem.
5|4|Karanlık dönem|Türk dilinin karanlık dönemi hangisidir?|Yazılı kaynaklarla takip edemediğimiz dönem|Orhun Abideleri dönemi|Karahanlıca dönemi|Osmanlı Türkçesi dönemi|Yazılı eser kalmadığı için bu döneme karanlık dönem denir.
5|4|Karanlık dönem|Karanlık dönem kaç alt dönemden oluşur?|Üç|İki|Dört|Beş|Altay, En Eski Türkçe ve İlk Türkçe dönemleri.
5|4|Karanlık dönem|Yazılı kaynak bulunmaması araştırmacıları neye yöneltmiştir?|Varsayımlar ve ihtimaller üzerinden yorum yapmaya|İlk yazılı tanıklığa bakmadan kesin tarihler belirlemeye|Sözlü gelenekleri ve dil verilerini tümüyle elemeden tek kaynağa bağlanmaya|Yalnızca daha sonraki imlâ kurallarını eski döneme uygulamaya|Yazılı kaynak olmadığı için yorumlar varsayıma dayanır.|Diller arası karşılaştırma yapmadan yazılı mirasın aynı kaldığını varsaymaya
5|4|Altay dönemi|Altay dönemi yaklaşık hangi tarihe yerleştirilir?|MÖ 9000|MÖ 4000|MÖ 2000|MS 500|Altay dönemi yaklaşık MÖ 9000’e yerleştirilir.
5|4|Altay dönemi|Altay döneminin diğer adı nedir?|Ana Altayca|Ana Bulgarca|Hakaniye Türkçesi|Han dili|Altay dönemi Ana Altayca olarak da adlandırılır.
5|4|Altay dönemi|Altay döneminde ortak olduğu varsayılan diller arasında hangisi yoktur?|Arapça|Moğolca|Korece|Japonca|Türk, Moğol, Mançu-Tunguz, Kore ve Japon dilleri ortak varsayılır.
5|4|En Eski Türkçe|En Eski Türkçe dönemi yaklaşık hangi tarihe yerleştirilir?|MÖ 4000|MÖ 9000|MS 8. yüzyıl|MS 13. yüzyıl|En Eski Türkçe yaklaşık MÖ 4000’dir.
5|4|En Eski Türkçe|En Eski Türkçe döneminde ana kaynaktan ilk ayrılan diller hangileridir?|Japonca ve Korece|Türkçe ve Moğolca|Mançuca ve Tunguzca|Fince ve Macarca|Önce Japonca ve Korece ayrılmış, diğerleri onları izlemiştir.
5|4|En Eski Türkçe|Türkçenin Altay dil birliğinden koptuğu ve müstakil bir dil hâline geldiği dönem hangisidir?|En Eski Türkçe dönemi|Altay dönemi|Uygur dönemi|Orta Türkçe dönemi|En Eski Türkçe döneminde Türkçe bağımsız bir dil olmuştur.
5|4|Sümerce|Sümerler hangi tarihler arasında Mezopotamya’da yaşamıştır?|MÖ 4000-2000|MÖ 9000-4000|MS 500-800|MÖ 2000-1500|Sümerler MÖ 4000-2000 arasında yaşamıştır.
5|4|Sümerce|Türkiye’de Sümerce-Türkçe benzerliğiyle ilgili en önemli çalışma kime aittir?|Osman Nedim Tuna|Muharrem Ergin|Ahmet Bican Ercilasun|Doğan Aksan|En önemli çalışma Osman Nedim Tuna’ya aittir.
5|4|Sümerce|Osman Nedim Tuna, Sümerce ile Türkçe arasında kaç ortak kelime tespit etmiştir?|168|38|18|14|Tuna 168 ortak kelime ve 3 benzer ikileme bulmuştur.
5|4|Sümerce|Tuna’nın Sümerce-Türkçe karşılaştırmasında kaç benzer ikileme vardır?|3|168|18|4|Tuna 3 benzer ikileme tespit etmiştir.
5|4|Sümerce|Sümerce “dingir” kelimesinin Eski Türkçe karşılığı hangisidir?|Tengri|Ben|Kuş eb|Kap kaçak|Tabloda dingir - Tengri eşleşmesi verilir.
5|5|Sümerce|Sümerce ile Türkçe arasındaki ses ve anlam benzerlikleri neyi gösterir?|İki dilin konuşurlarının bir şekilde karşılaştığını|İki dilin aynı dil olduğunu|Türkçenin Sümerceden doğduğunu|Benzerliğin tesadüf olduğunu|Benzerlikler iki toplumun MÖ 4000-2000 arasında karşılaştığını düşündürür.
5|5|İlk Türkçe|Hun, Avar, Bulgar, Sabir ve Hazar topluluklarının ortaya çıktığı dönem hangisidir?|İlk Türkçe Devri (Ana Bulgarca ve Ana Türkçe)|Altay dönemi|Uygur dönemi|Karahanlıca dönemi|Bu topluluklar İlk Türkçe devrinde ortaya çıkmıştır.
5|5|İlk Türkçe|İlk Türkçe devrine ait dil malzemeleri nelerden ibarettir?|Şahıs ve yer adları ile bazı araç-gereç adlarından|Uzun destanlardan|Sözlüklerden|Taş yazıtlardan|Bu devrin malzemesi şahıs, yer ve araç-gereç adlarıdır.
5|5|İlk Türkçe|İlk Türkçe devri neden Çin kaynaklarıyla izlenebilir?|Çincenin en eski yazılı kaynağı Türkçeninkinden daha eski olduğu için|Türkler Çince yazdığı için|Çinliler Türk olduğu için|Türkçe kaynaklar yakıldığı için|Çince kaynaklar daha eskiye dayandığı için Hunca kelimeler orada izlenir.
5|5|Yazılı dönem|Türk dilinin ilk yazılı eserleri hangi yüzyıla aittir?|8. yüzyıl|5. yüzyıl|11. yüzyıl|13. yüzyıl|İlk yazılı eserler 8. yüzyıla tarihlendirilir.
5|5|Yazılı dönem|Türk dili ilk yazılı eserlerinden hangi yüzyıla kadar tek bir yazı dili olarak devam etmiştir?|13. yüzyıl|8. yüzyıl|15. yüzyıl|20. yüzyıl|13. yüzyıla kadar Türk yazı dili tektir.
5|5|Lehçe|“Bir dilin tarihsel, bölgesel ve siyasal sebeplerden dolayı ses, yapı ve söz dizimi özellikleriyle ayrılan kolu” neyin tanımıdır?|Lehçe (diyalekt)|Ağız|Ana dil|Yazı dili|GTS’ye göre bu, lehçenin tanımıdır.
5|5|Lehçe|“Belli yerleşim bölgelerine özgü, yazı dili hâline gelmemiş dil” neyin tanımıdır?|Ağız|Lehçe|Yazı dili|Ana dili|GTS’ye göre bu, ağzın tanımıdır.
5|5|Eski Türkçe|Eski Türkçe dönemi hangi yüzyılları kapsar?|5-12. yüzyıllar|8-9. yüzyıllar|13-15. yüzyıllar|15-20. yüzyıllar|Eski Türkçe 5-12. yüzyıllar arasıdır.
5|5|Eski Türkçe|Elde metin olmayan dönem hangi yüzyılları kapsar?|5-8. yüzyıllar|8-9. yüzyıllar|10-13. yüzyıllar|1-5. yüzyıllar|Elde metin olmayan dönem 5-8. yüzyıllardır.
5|5|Eski Türkçe|Elde metin olmayan dönem hangi devletin zamanında yazılan metinlere işaret eder?|I. Köktürk Kağanlığı|II. Köktürk Kağanlığı|Uygur Kağanlığı|Karahanlı Devleti|Bu dönem I. Köktürk devrinde yazılan, bugüne ulaşmayan metinlerdir.
5|5|Eski Türkçe|Günümüze ulaşmayan I. Köktürk metinlerinin varlığını hangi kaynaklar bildirir?|Çin kaynakları|Arap kaynakları|Bizans kaynakları|Uygur kaynakları|Çin kaynakları bu eserlerden bahseder.
5|6|Köktürk|Türkçenin elimize ulaşan en eski yazılı kaynakları hangi dönemde yazılmıştır?|II. Köktürk Kağanlığı (Kutluk devleti)|I. Köktürk Kağanlığı|Uygur dönemi|Karahanlı dönemi|En eski yazılı kaynaklar II. Köktürk döneminde taşlara kazınmıştır.
5|6|Köktürk|Orhun Abideleri olarak anılan yazıtlar hangileridir?|Tonyukuk, Köl Tigin ve Bilge Kağan|Çoyr, Ongin ve Hangiday|İhe-Nur, İhe-Aşete ve Hoytu Tamir|Kutadgu Bilig, Divan ve Atebe|Orhun Abideleri: Tonyukuk, Köl Tigin, Bilge Kağan.
5|6|Köktürk|Aşağıdakilerden hangisi II. Köktürk dönemine ait yazıtlardan biri değildir?|Kutadgu Bilig|Ongin|Çoyr|Hoytu Tamir|Kutadgu Bilig Karahanlı dönemi eseridir, yazıt değildir.
5|6|Köktürk|Köktürk alfabesi kaç harften oluşur?|38|18|29|31|Köktürk alfabesi 38 harflidir.
5|6|Köktürk|Köktürk alfabesindeki 38 harfin dağılımı nasıldır?|4 ünlü, 31 ünsüz, 3 çift ünsüz|8 ünlü, 30 ünsüz|4 ünlü, 34 ünsüz|10 ünlü, 25 ünsüz, 3 çift ünsüz|4 ünlü, 31 ünsüz ve 3 çift ünsüz vardır.
5|6|Köktürk|Aynı kelimenin “Kül Tigin” ve “Köl Tigin” gibi farklı okunmasının sebebi nedir?|Köktürk alfabesinde bütün ünlülerin gösterilmemesi|Yazıtların kırık olması|Arap alfabesi kullanılması|Kelimelerin Çince olması|Ünlüler gösterilmediği için farklı okunuşlar ortaya çıkar.
5|6|Köktürk|Köktürk yazıları hangi yönde yazılır?|Sağdan sola|Soldan sağa|Yukarıdan aşağıya|Aşağıdan yukarıya|Köktürk yazıları sağdan sola yazılır.
5|7|Uygur|Uygur dönemi hangi yüzyılları kapsar?|8-9. yüzyıllar|5-8. yüzyıllar|10-13. yüzyıllar|13-15. yüzyıllar|Uygur dönemi 8-9. yüzyıllardır.
5|7|Uygur|Uygur döneminden kalan eserlerin büyük kısmı ne tür metinlerdir?|Dinî metinler|Siyasetnameler|Sözlükler|Kanunnameler|Eserlerin çok büyük kısmı Maniheizm ve Budizm etkili dinî metinlerdir.
5|7|Uygur|Uygur alfabesi kaç harften oluşur?|18|38|28|8|Soğd kökenli Uygur alfabesi 18 harflidir.
5|7|Uygur|Uygur alfabesi hangi kökenlidir?|Soğd|Arap|Çin|Latin|Uygur alfabesi Soğd menşelidir.
5|7|Karahanlı|Karahanlıca dönemi hangi yüzyılları kapsar?|10-13. yüzyıllar|8-9. yüzyıllar|5-8. yüzyıllar|15-20. yüzyıllar|Karahanlıca dönemi 10-13. yüzyıllardır.
5|7|Karahanlı|Karahanlıca döneminde kullanılan Türkçeye hangi ad verilir?|Hakaniye Türkçesi ya da Han dili|Ana Altayca|Çağatayca|Eski Anadolu Türkçesi|Bu Türkçeye Hakaniye Türkçesi veya Han dili denir.
5|7|Karahanlı|Karahanlıca döneminde hangi alfabe kullanılmıştır?|Arap alfabesi|Köktürk alfabesi|Latin alfabesi|Kiril alfabesi|Bu dönemde sağdan sola yazılan Arap alfabesi kullanılmıştır.
5|7|Kutadgu Bilig|Türk-İslam edebiyatının bilinen ilk büyük eseri hangisidir?|Kutadgu Bilig|Dîvânü Lûgati’t-Türk|Atebetü’l-Hakayık|Dede Korkut Hikâyeleri|Kutadgu Bilig Türk-İslam edebiyatının ilk büyük eseridir.
5|7|Kutadgu Bilig|“Kutadgu Bilig” adı günümüz Türkçesine nasıl çevrilebilir?|Mutluluk veren bilgi|Hakikatlerin eşiği|Türk dilinin sözlüğü|Doğru yolun kitabı|Kutadgu Bilig, mutluluk veren bilgi demektir.
5|7|Kutadgu Bilig|Kutadgu Bilig’in türü nedir?|Manzum bir siyasetname|Mensur bir sözlük|Manzum bir öğüt kitabı|Destansı halk hikâyesi|Kutadgu Bilig manzum bir siyasetnamedir.
5|7|Kutadgu Bilig|Kutadgu Bilig’de adaleti temsil eden karakter hangisidir?|Kün Togdı|Ay Toldı|Ögdülmiş|Odgurmış|Kün Togdı adaleti, Ay Toldı kutu, Ögdülmiş aklı, Odgurmış akıbeti temsil eder.
5|7|Kutadgu Bilig|Kutadgu Bilig’de aklı ve idraki temsil eden karakter hangisidir?|Ögdülmiş|Odgurmış|Kün Togdı|Ay Toldı|Ögdülmiş akıl ve idraktir.
5|7|Kutadgu Bilig|Kutadgu Bilig hangi açıdan önemlidir?|11. yüzyılda Türkçenin bilim dili olarak kullanıldığını ispatlaması|Türkçenin ilk sözlüğü olması|Taşa yazılmış ilk eser olması|Latin harfleriyle yazılması|Eser 11. yüzyılda Türkçenin bilim dili olduğunu gösterir.
5|7|Dîvânü Lûgati’t-Türk|Türkçenin bilinen ilk sözlüğü hangisidir?|Dîvânü Lûgati’t-Türk|Kutadgu Bilig|Atebetü’l-Hakayık|Kısasu’l-Enbiya|Dîvânü Lûgati’t-Türk ilk Türkçe sözlüktür.
5|8|Dîvânü Lûgati’t-Türk|Dîvânü Lûgati’t-Türk kime sunulmuştur?|Abbasî halifesi Ebü’l-Kasım Abdullah’a|Muhammed Dâd İspehsâlâr Bey’e|Bilge Kağan’a|Hüseyin Baykara’ya|Eser Abbasî halifesi Ebü’l-Kasım Abdullah’a sunulmuştur.
5|8|Dîvânü Lûgati’t-Türk|Dîvânü Lûgati’t-Türk hangi amaçla yazılmıştır?|Araplara Türkçe öğretmek|Türklere Arapça öğretmek|Hükümdara öğüt vermek|Dinî bilgi vermek|Kâşgarlı Mahmud eseri Araplara Türkçe öğretmek için yazmıştır.
5|8|Dîvânü Lûgati’t-Türk|Dîvânü Lûgati’t-Türk’te aşağıdakilerden hangisi yer almaz?|Orhun yazıtlarının tam metni|Şiirler|Gramer kuralları|Türk dünyası haritası|Eserde şiirler, gramer kuralları ve harita vardır.
5|8|Atebetü’l-Hakayık|Atebetü’l-Hakayık’ın yazarı kimdir?|Edib Ahmed Yüknekî|Yusuf Has Hâcib|Kâşgarlı Mahmud|Ahmed Fakih|Atebetü’l-Hakayık’ı Edib Ahmed Yüknekî yazmıştır.
5|8|Atebetü’l-Hakayık|Atebetü’l-Hakayık nasıl bir eserdir?|Manzum bir öğüt kitabı|Manzum bir siyasetname|İlk Türkçe sözlük|Destansı hikâye|Atebetü’l-Hakayık manzum bir öğüt kitabıdır.
5|8|Atebetü’l-Hakayık|Atebetü’l-Hakayık’ın yazıldığı tahmin edilen yüzyıl hangisidir?|12. yüzyıl|8. yüzyıl|10. yüzyıl|15. yüzyıl|Eserin 12. yüzyılda yazıldığı tahmin edilir.
`;
