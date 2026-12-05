// Ünite 12 · Yazım Kuralları I. Kaynak: turk-dili/pdf/tdi101_unite12.pdf ("p" = PDF sayfası).

export const unit = {
  n: 12,
  title: 'Yazım Kuralları I',
  short: 'de/da, ki, büyük harf',
  color: '#C2683B',
  e: '✏️',
  cards: [
    { id: '12-neden', e: '📏', t: 'Yazım kuralları neden var?', p: 4,
      s: ['Aynı dili konuşanlar **sözde ve yazıda birlik** içinde olmalıdır.',
          'Yazıda bu birliği sağlayan kurallara **yazım kuralları** denir.',
          'Tereddüt edince **sözlüğe bakmak** doğru davranıştır: en iyi kaynak **TDK’nin çevrimiçi sözlüğü** (sozluk.gov.tr).',
          'Asıl tehlike, **tereddüt etmeden** yaptığımız hatalardır (örnek: **müstakbel** kelimesinin kullanımı).'],
      q: 'Yazıda birliği sağlayan kurallara ne ad verilir?', a: 'Yazım kuralları',
      h: 'En tehlikeli hata = “eminim” dediğin hata. Şüphe → sözlük.' },
    { id: '12-hal', e: '📍', t: 'Bulunma eki +DA: bitişik', p: 4,
      s: ['Bulunma hâli eki **+da, +de, +ta, +te** biçimlerindedir.',
          '“**Nerede?**”, “**Kimde?**” sorularına cevap verir.',
          'Kelimeye **bitişik** yazılır; özel isimlerden sonra **kesme işaretiyle** bitişir.',
          '✔ Kalemin **bende** kalmış. ✔ Kalemin **Ayşe’de** kalmış.',
          '“Yurtta sulh, cihan **da** sulh.” → ilki ✔, ikincisi ✘ (doğrusu **cihanda**).'],
      x: ['✅ Kitabım ev**de** kaldı. (Nerede? → evde)',
          '✅ Toplantı Ankara’**da**. (özel isim → kesme + bitişik)',
          '❌ Kitabım ev de kaldı.'],
      q: 'Bulunma hâli eki kelimeye nasıl yazılır?', a: 'Bitişik (özel isimlerde kesme işaretiyle)',
      h: '“Nerede?” cevabı → ek → BİTİŞİK. Ek dört şekilli: da/de/ta/te.' },
    { id: '12-baglac', e: '🔗', t: 'Bağlaç da/de: ayrı', p: 4,
      s: ['Bağlaç olan **da, de** yalnızca **iki şekillidir**: “**t**”li biçimi (**ta/te**) **yoktur**.',
          '“Nerede?”, “Kimde?” sorularına **cevap vermez**.',
          '**Hiçbir zaman** kelimeye bitişik yazılmaz.',
          '✘ Bende seninle geleceğim. (doğrusu: **Ben de**) · ✘ Ayşe’de geldi. (doğrusu: **Ayşe de**)',
          '✔ Yalvarsan **da** söylemez. · “Gidip **de** dönmemek, gelip **te** bulmamak” → ilki ✔, “te” ✘ (doğrusu **de**).'],
      x: ['✅ Ben **de** geleceğim. (“ben dahi” → ayrı)',
          '❌ Ben**de** geleceğim.',
          'Püf: “de”yi çıkar, cümle bozulmuyorsa bağlaçtır → ayrı yaz.'],
      q: 'Bağlaç olan “de” için hangisi doğrudur?', a: 'Her zaman ayrı yazılır ve “te” biçimi yoktur',
      h: 'Test: “de”yi sil. Cümle bozulmuyorsa bağlaç → AYRI. “Ben de geldim” → “Ben geldim” ✔.' },
    { id: '12-ki', e: '🪝', t: 'Bağlaç ki ve aitlik eki +ki', p: 4,
      s: ['**Bağlaç olan ki ayrı yazılır**: “Yeter **ki** sen yanımda ol.” · “Öyle çok özledim **ki**.”',
          'Kalıplaşıp **bitişik** yazılanlar: **belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki**.',
          '**Aitlik eki +ki bitişik yazılır**: karşısındaki, benimki, evdeki, çarşıdaki.',
          'Aitlik eki bir yere ya da kişiye **ait olmayı** bildirir.'],
      x: ['✅ Duydum **ki** geri dönmüşsün. (bağlaç → ayrı)',
          '✅ Masa**daki** kalemi ver. (aitlik → bitişik)',
          '✅ **Sanki**, **çünkü**, **belki** → kalıplaşmış, bitişik'],
      q: '“Belki, çünkü, sanki” kelimelerindeki “ki” neden bitişik yazılır?', a: 'Kalıplaştıkları için',
      h: 'Bitişik 7 ki → “Bel-Çün-Hâl-Mad-Meğ-Oy-San” → “Belki Çünkü Hâlbuki Mademki Meğerki Oysaki Sanki.” Gerisi ayrı.' },
    { id: '12-cumle', e: '🔠', t: 'Büyük harf: cümle başı ve ara söz', p: 5,
      s: ['**Cümle büyük harfle başlar.**',
          'Cümle içindeki **ara söz** (iki çizgi arası) büyük harfle **başlamaz**: Eskiden -daha sen doğmadan- çok sigara içerdi.',
          '**İki noktadan sonra** cümle ya da özel ad gelmiyorsa büyük harf **kullanılmaz**: “…: kıyafetler, bulaşıklar…”',
          'Cümle **rakamla** başlıyorsa, sonraki kelime özel ad değilse **küçük** başlar: “2019 yılında…”',
          'Şiir **dizeleri** büyük harfle başlar (ama bazı şairler ekolleri gereği uymaz).'],
      x: ['✅ Eskiden -daha sen doğmadan- çok sigara içerdi.',
          '✅ Pazardan şunları aldım: elma, armut, ayva. (iki noktadan sonra küçük)'],
      q: 'İki noktadan sonra ne zaman büyük harf kullanılmaz?', a: 'Ardından bir cümle ya da özel ad gelmiyorsa',
      h: 'İki nokta = kapı. Arkasından tam cümle girerse büyük, liste girerse küçük.' },
    { id: '12-kisi', e: '👤', t: 'Kişi adları, unvanlar, akrabalık', p: 5,
      s: ['Kişi **ad ve soyadları**, **takma adlar**, **unvanlar, lakaplar, rütbeler** büyük harfle başlar: Yunus Emre, Kaymakam Erol Bey, Dr. Cem Budak, Mimar Sinan, Deli Petro.',
          '**Akrabalık** bildiren ve **lakap olmayan** isimler büyük harfle **başlamaz**: Gülfer **teyzeme**, Hasan **abim**.',
          'Makam/unvan sözü **özel adın yerine** kullanılıyorsa büyük başlar: “Yarın **Vali** okulumuza teşrif edecek.”',
          'Saygı sözünden sonra gelen unvan büyük başlar: **Sayın Rektör, Sayın Başkan**.',
          '**Hayvanlara verilen özel adlar** büyük harfle başlar: **Boncuk**.'],
      x: ['✅ **Ayşe Hanım**, **Dr. Cem Budak**, **Mimar Sinan**',
          '✅ Gülfer **teyzem** geldi. (akrabalık → küçük)',
          '✅ **Sayın Rektör**, hoş geldiniz.'],
      q: '“Gülfer teyzeme gideceğim.” cümlesinde “teyze” neden küçük harfle başlar?', a: 'Akrabalık bildirip lakap olmadığı için',
      h: 'Teyze, abi, amca = küçük (lakap değilse). Ama “Telli Baba”, “Nene Hatun” = lakap → büyük.' },
    { id: '12-millet', e: '🌐', t: 'Millet, dil, devlet, din', p: 6,
      s: ['**Millet, boy, oymak** adları: Türk, İngiliz, Oğuz, Özbek, Karakeçili.',
          '**Dil ve lehçe** adları: Türkçe, Almanca, Köktürkçe.',
          '**Devlet** adları: Türkiye, Azerbaycan, İngiltere.',
          '**Din ve mezhep** adları ile mensupları: Müslümanlık, Müslüman, Hristiyan, Budizm, Hanefî.',
          'Din ve mitoloji özel adları: **Tanrı, Allah, İlah, Zeus, Kibele**. Ama özel ad değilse küçük: “Eski Yunan **tanrıları**”, “müzik dünyasının **ilahı**”.'],
      x: ['✅ **Türk**, **Türkçe**, **Türkiye**, **Müslüman**',
          '✅ Eski Yunan **tanrıları** (özel ad değil → küçük)'],
      q: '“Eski Yunan tanrıları” ifadesinde “tanrı” neden küçük harfle yazılır?', a: 'Özel ad olarak kullanılmadığı için',
      h: 'Hepsi büyük: Millet, Dil, Devlet, Din → “MDDD = Mutlaka Dört D büyük.” Tanrı tek ve özelse büyük.' },
    { id: '12-gok', e: '🌍', t: 'Gezegen, yön, yer adları', p: 6,
      s: ['**Gezegen ve yıldız** adları büyük: Dünya, Merkür, Halley. Özel ad değilse küçük: “**dünyadan** bir beklentisi kalmamıştı”.',
          '**Doğu, batı**: düşünce/hayat tarzı bildiriyorsa büyük (**Batı medeniyeti, Doğu mistisizmi**); **yön** bildiriyorsa küçük (Samsun’un **doğusu**).',
          '**Yer adları** (kıta, bölge, il, ilçe, köy, semt) büyük: Asya, Güneydoğu Anadolu, Ürgüp.',
          'Yer adından sonra gelen **tür adı** (deniz, nehir, dağ, boğaz) büyük: **Ağrı Dağı, Çanakkale Boğazı, Ege Denizi**.',
          'Özel ada dâhil olmayan **il, ilçe, köy** sözleri küçük: **Samsun ili, Takazlı köyü**.'],
      x: ['✅ **Batı** medeniyeti (düşünce) · Samsun’un **doğusu** (yön)',
          '✅ **Ağrı Dağı**, **Ege Denizi** · Samsun **ili** (küçük)'],
      q: '“Samsun’un doğusu” ifadesinde “doğu” neden küçük harfle yazılır?', a: 'Yön bildirdiği için',
      h: 'Yön = küçük (doğusu). Kültür = büyük (Doğu mistisizmi). Dağ/Deniz = büyük; il/köy = küçük.' },
    { id: '12-yapi', e: '🏛️', t: 'Cadde, yapı, kurum, kanun', p: 7,
      s: ['**Mahalle, meydan, bulvar, cadde, sokak** sözleri büyük: Gül **Sokağı**, Yunus Emre **Mahallesi**.',
          '**Yapı adlarının** (saray, köşk, han, kale, köprü, kule, anıt) bütün kelimeleri büyük: **Topkapı Sarayı, Galata Köprüsü**.',
          'Kısaltmalı söyleyişte yer adının ilk harfi büyük: **Hisar’dan, Boğaz’dan, Köşk’e**.',
          '**Kurum ve kuruluş** adlarının her kelimesi büyük: **Türk Dil Kurumu**, Talim ve Terbiye Kurulu Başkanlığı.',
          '**Kanun, tüzük, yönetmelik** adlarının her kelimesi büyük: **Medeni Kanun**. Asılları kastedilince “**Kurum**” gibi tek başına da büyük.'],
      x: ['✅ **Gül Sokağı**, **Topkapı Sarayı**, **Türk Dil Kurumu**',
          '✅ **Boğaz**’dan geçtik. (kısaltılmış yer adı → büyük)'],
      q: 'Kurum ve kuruluş adlarında hangi kelimeler büyük harfle başlar?', a: 'Her bir kelimesi',
      h: 'Adres, Yapı, Kurum, Kanun: hepsinde “her kelime büyük”. Tek istisna: il/ilçe/köy küçük.' },
    { id: '12-eser', e: '📰', t: 'Eser, gazete, bayram, toplantı', p: 7,
      s: ['**Kitap, dergi, gazete, sanat eseri** adlarının her kelimesi büyük: **Puslu Kıtalar Atlası, Kaplumbağa Terbiyecisi**.',
          'Özel ada dâhil olmayan “gazete, dergi, heykel” sözleri küçük: Milliyet **gazetesi**, Varlık **dergisi**.',
          '**Bayram, anma ve kutlama günleri** büyük: **Cumhuriyet Bayramı, Anneler Günü**.',
          '**Kurultay, bilgi şöleni, çalıştay** adlarının her kelimesi büyük: Türk Dili Araştırmaları **Çalıştayı**.',
          '**Tarihî olay, çağ, dönem** adları büyük: **Kurtuluş Savaşı, Orta Çağ, Tanzimat Dönemi**.'],
      x: ['✅ **Cumhuriyet Bayramı** · **Kurtuluş Savaşı**',
          '✅ Milliyet **gazetesi** (gazete sözü küçük)'],
      q: '“Milliyet gazetesi” ifadesinde “gazete” neden küçük harfle yazılır?', a: 'Özel ada dâhil olmadığı için',
      h: 'Adın parçasıysa büyük (Hürriyet), değilse küçük (gazetesi). Bayram, çağ, şölen: büyük.' },
    { id: '12-tureme', e: '🌱', t: 'Türemiş kelimeler, para, birleşikler', p: 8,
      s: ['Özel adlardan **türetilen** kelimeler büyük: **Türklük, Avrupalı, Samsunlu**.',
          'Özel ad **yeni bir anlam** kazanmışsa küçük: **hicaz** (makam), **allahlık** (saf kimse), **donkişotluk**.',
          '**Para birimleri** küçük: lira, avro, dolar, kuruş.',
          'Özel adlar yerine kullanılan **“o” zamiri** büyük yazılmaz.',
          'Yer, millet, kişi adıyla kurulan birleşiklerde **yalnız özel ad** büyük: **Antep fıstığı, Van kedisi, İngiliz anahtarı**.'],
      x: ['✅ **Samsunlu**, **Avrupalı** (özel addan türedi → büyük)',
          '✅ 50 **lira** (para birimi → küçük) · **Van kedisi** (yalnız özel ad büyük)'],
      q: '“Antep fıstığı” ifadesinde hangi kelime büyük harfle başlar?', a: 'Yalnızca özel ad olan “Antep”',
      h: 'Van kedisi: Van büyük, kedi küçük. Para = küçük (lira, dolar).' },
    { id: '12-tarih', e: '📅', t: 'Ay ve gün adları, tabela, başlık', p: 8,
      s: ['**Belirli bir tarih** bildiren ay ve gün adları büyük: **29 Mayıs 1453 Salı** günü, 25 **Haziran**’da.',
          'Belirli tarih **bildirmeyen** ay ve gün adları küçük: Okullar **haziranda** bitiyor.',
          '**Tabela ve levha** yazılarındaki kelimeler büyük: **Giriş, Çıkış, Vezne, 3. Kat**.',
          'Kitap ve makalelerde **ana başlıktaki kelimelerin tamamı**, alt başlıkta ise **yalnız ilk harfleri** büyük yazılır.',
          'Resim, tablo altındaki açıklamalar büyük harfle başlar; **cümle değilse** sonuna **nokta konmaz**.'],
      x: ['✅ **29 Ekim 1923** Pazartesi günü (belirli tarih → büyük)',
          '✅ Okullar **haziranda** kapanır. (belirli değil → küçük)'],
      q: '“Okullar haziranda bitiyor.” cümlesinde “haziran” neden küçük yazılır?', a: 'Belirli bir tarih bildirmediği için',
      h: 'Gün + ay + yıl varsa büyük (19 Temmuz). Sadece ay ise küçük (temmuzda).' },
  ],
  timeline: [],
  pairs: [
    ['Bende (kalemin)', 'Bulunma eki: bitişik'], ['Ben de', 'Bağlaç: ayrı'], ['Belki, çünkü, sanki', 'Kalıplaşmış ki: bitişik'],
    ['Evdeki', 'Aitlik eki: bitişik'], ['Gülfer teyze', 'Akrabalık: küçük'], ['Batı medeniyeti', 'Düşünce: büyük'],
    ['Samsun’un doğusu', 'Yön: küçük'], ['Antep fıstığı', 'Yalnız özel ad büyük'], ['haziranda', 'Belirsiz tarih: küçük'],
    ['lira, dolar', 'Para birimi: küçük'],
  ],
};

export const rows = `
12|4|Yazım kuralları|Aynı dili konuşanların yazıda birliğini sağlayan kurallara ne denir?|Yazım kuralları|Ses uyumları|Noktalama işaretleri|Ses olayları|Yazıda birliği sağlayan kurallar yazım kurallarıdır.
12|4|Yazım kuralları|Yazımda tereddüt yaşandığında ünite en iyi kaynak olarak neyi önerir?|Türk Dil Kurumunun çevrimiçi sözlüğünü|Sosyal medyayı|Rastgele bir web sitesini|Eski gazeteleri|TDK’nin çevrimiçi sözlüğü en iyi kaynaktır.
12|4|Yazım kuralları|Ünitede yazımdaki asıl tehlike olarak ne gösterilir?|Tereddüt etmeksizin yaptığımız hatalar|Sözlüğe bakmak|Yavaş yazmak|Kısa cümle kurmak|Asıl tehlike emin olduğumuz için hiç sorgulamadığımız hatalardır.
12|4|de/da|Bulunma hâli eki hangi biçimlerde bulunur?|+da, +de, +ta, +te|Yalnızca da, de|Yalnızca ta, te|+dan, +den|Bulunma hâli eki dört biçimlidir: da, de, ta, te.
12|4|de/da|Bulunma hâli eki hangi sorulara cevap verir?|Nerede? Kimde?|Nereye? Kime?|Nereden? Kimden?|Ne zaman? Nasıl?|Bulunma eki yükleme sorulan nerede ve kimde sorularına cevaptır.
12|4|de/da|Bulunma hâli eki özel isimlerden sonra nasıl yazılır?|Kesme işaretiyle kelimeye bitişik|Ayrı yazılır|Kesme işaretiyle ayrı yazılır|Tırnak içinde yazılır|Örnek: Kalemin Ayşe’de kalmış.
12|4|de/da|Aşağıdaki cümlelerin hangisinde “de” yazımı doğrudur?|Yalvarsan da söylemez.|Bende seninle geleceğim.|Ayşe’de geldi.|Gelip te bulmamak var.|Bağlaç da ayrı yazılır ve t’li biçimi yoktur.
12|4|de/da|“Bende seninle geleceğim.” cümlesindeki yanlış nedir?|Bağlaç olan “de” ayrı yazılmalıydı: Ben de|Bulunma eki ayrı yazılmalıydı|“Seninle” yanlış yazılmıştır|Cümlede yanlış yoktur|Bu de nerede sorusuna cevap vermez; bağlaçtır, ayrı yazılır.
12|4|de/da|“Ayşe’de geldi.” cümlesinin doğru yazımı hangisidir?|Ayşe de geldi.|Ayşede geldi.|Ayşe’ de geldi.|Ayşe te geldi.|Buradaki de bağlaçtır; ayrı ve kesmesiz yazılır.
12|4|de/da|“Yurtta sulh, cihan da sulh.” cümlesindeki yanlış hangisidir?|“cihan da” bitişik yazılmalıydı: cihanda|“Yurtta” ayrı yazılmalıydı|Virgül kullanılmamalıydı|Yanlış yoktur|“Nerede?” sorusuna cevap veren bulunma ekidir; bitişik yazılır.
12|4|de/da|Bağlaç olan da/de için hangisi yanlıştır?|“ta, te” biçimleri de vardır|Kelimeye bitişik yazılmaz|Nerede sorusuna cevap vermez|İki şekillidir|Bağlaç olan da/de yalnızca iki şekillidir; t’li biçimi yoktur.
12|4|ki|Bağlaç olan “ki” nasıl yazılır?|Ayrı yazılır|Her zaman bitişik yazılır|Kesme işaretiyle yazılır|Tırnak içinde yazılır|Bağlaç ki ayrı yazılır; yalnız birkaç kalıplaşmış örnek bitişiktir.
12|4|ki|Aşağıdakilerden hangisinde “ki” kalıplaşarak bitişik yazılır?|Mademki|Yeter ki|Öyle güzel ki|Dedi ki|belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki bitişik yazılır.
12|5|ki|“Karşısındaki, benimki, evdeki” kelimelerindeki “ki” nedir?|Aitlik eki; bitişik yazılır|Bağlaç; ayrı yazılır|Soru eki|Bulunma eki|Aitlik eki +ki bitişik yazılır.
12|5|Büyük harf|Cümle içindeki ara sözler (iki çizgi arasındaki açıklamalar) için hangisi doğrudur?|Büyük harfle başlamaz|Her zaman büyük harfle başlar|Tırnak içinde yazılır|Kesme işaretiyle ayrılır|Ara söz cümleleri büyük harfle başlamaz.
12|5|Büyük harf|“Her yer karmakarışıktı: kıyafetler, bulaşıklar, oyuncaklar…” cümlesinde iki noktadan sonra neden küçük harf kullanılmıştır?|İki noktadan sonra cümle ya da özel ad gelmediği için|Cümle rakamla başladığı için|Ara söz olduğu için|Şiir olduğu için|İki noktadan sonra cümle veya özel ad gelmiyorsa büyük harf kullanılmaz.
12|5|Büyük harf|“2019 yılında pandemi başladı.” cümlesinde “yılında” neden küçük harfle başlar?|Cümle rakamla başlıyor ve sonraki kelime özel ad değil|Kelime yabancı olduğu için|Yanlış yazılmıştır|Ara söz olduğu için|Rakamla başlayan cümlede özel ad olmayan sonraki kelime küçük başlar.
12|5|Büyük harf|Şiir dizelerinin yazımıyla ilgili ünitede ne söylenir?|TDK’ye göre büyük harfle başlar ama bazı şairler ekolleri gereği uymaz|Her zaman küçük harfle başlar|Her kelimesi büyük yazılır|Dize başında rakam kullanılır|Kural büyük harftir; son dönemde ekollere bağlı istisnalar görülür.
12|5|Büyük harf|Aşağıdakilerden hangisinde büyük harf kullanımı yanlıştır?|Gülfer Teyzeme gideceğim.|Kaymakam Erol Bey geldi.|Dr. Cem Budak muayene etti.|Mimar Sinan büyük bir ustadır.|Akrabalık bildiren ve lakap olmayan isimler büyük harfle başlamaz.
12|5|Büyük harf|“Yarın Vali okulumuza teşrif edecek.” cümlesinde “Vali” neden büyük harfle başlar?|Makam sözü özel adın yerine kullanıldığı için|Cümle başında olduğu için|Akrabalık bildirdiği için|Para birimi olduğu için|Makam/unvan sözü özel ad yerine kullanılırsa büyük başlar.
12|5|Büyük harf|“Bugün eve geldiğimde Boncuk sobanın arkasında uyuyordu.” cümlesinde “Boncuk” neden büyük harfle başlar?|Hayvana verilmiş özel ad olduğu için|Cümle başında olduğu için|Yer adı olduğu için|Unvan olduğu için|Hayvanlara verilen özel adlar büyük harfle başlar.
12|6|Büyük harf|Aşağıdakilerden hangisinin büyük harfle başlaması gerekmez?|Para birimi adları|Dil adları|Millet adları|Devlet adları|Dil, millet ve devlet adları büyük; para birimleri küçük harfle başlar.
12|6|Büyük harf|“Amerika’da kaçakçılığın allahları vardır.” cümlesinde “allah” neden küçük harfle yazılmıştır?|Özel ad olarak kullanılmadığı için|Yanlış yazıldığı için|Ara söz olduğu için|Cümle rakamla başladığı için|Tanrı, Allah, İlah özel ad olarak kullanılmıyorsa küçük yazılır.
12|6|Büyük harf|“Artık dünyadan bir beklentisi kalmamıştı.” cümlesinde “dünya” neden küçük harfle yazılmıştır?|Gezegen adı olarak kullanılmadığı için|Cümle başında olmadığı için|Yer adı olduğu için|Hatalı yazıldığı için|Dünya, güneş, ay özel ad olarak kullanılmadıklarında küçük yazılır.
12|6|Büyük harf|Hangi durumda “doğu” kelimesi büyük harfle başlar?|Düşünce, hayat tarzı bildirdiğinde (Doğu mistisizmi)|Yön bildirdiğinde|Her zaman|Hiçbir zaman|Düşünce ve hayat tarzı bildiren Doğu/Batı büyük yazılır.
12|6|Büyük harf|Aşağıdakilerin hangisinde yazım yanlışı vardır?|Ağrı dağı|Çanakkale Boğazı|Ege Denizi|Tuna Nehri|Yer adından sonraki tür bildiren deniz, dağ, boğaz gibi kelimeler büyük başlar: Ağrı Dağı.
12|7|Büyük harf|“Samsun ili, Taflan beldesi, Takazlı köyü” örneklerinde “ili, beldesi, köyü” neden küçük yazılmıştır?|Özel ada dâhil olmayıp tamlama kurdukları için|Yer adı olmadıkları için|Yanlış yazıldıkları için|Yön bildirdikleri için|Özel ada dâhil olmayan il, belde, köy sözleri küçük başlar.
12|7|Büyük harf|Aşağıdakilerden hangisinin yazımı doğrudur?|Gül Sokağı|Gül sokağı|gül Sokağı|Gül-sokağı|Mahalle, cadde, sokak gibi kelimeler büyük harfle başlar.
12|7|Büyük harf|“Hisar’dan, Boğaz’dan, Köşk’e” örnekleri hangi kurala aittir?|Kısaltmalı söyleyişte yer adının ilk harfi büyük yazılır|Para birimleri küçük yazılır|Akrabalık adları küçük yazılır|Yön adları küçük yazılır|Yer bildiren özel isimlerde kısaltmalı söyleyişte ilk harf büyüktür.
12|7|Büyük harf|Kurum ve kuruluş adlarının yazımında kural nedir?|Her bir kelimesi büyük harfle başlar|Yalnız ilk kelimesi büyük başlar|Hepsi küçük yazılır|Yalnız son kelimesi büyük başlar|Örnek: Türkiye Büyük Millet Meclisi, Türk Dil Kurumu.
12|7|Büyük harf|“Türk Dil Kurumu çalışmalarını sürdürüyor. Sözlük, Kurumun toplantısında açıldı.” Burada “Kurum” neden büyük yazılmıştır?|Asıl kurum kastedildiği için|Cümle başı olduğu için|Yer adı olduğu için|Unvan olduğu için|Kurum, bakanlık gibi sözler asılları kastedildiğinde büyük başlar.
12|7|Büyük harf|“Milliyet gazetesi, Varlık dergisi, Davut heykeli” örneklerinde ikinci kelimeler neden küçük yazılır?|Özel ada dâhil olmadıkları için|Yabancı oldukları için|Ara söz oldukları için|Para birimi oldukları için|Özel ada dâhil olmayan gazete, dergi, heykel sözleri küçük başlar.
12|7|Büyük harf|Aşağıdakilerden hangisi büyük harfle başlamalıdır?|Anneler Günü|lira|haziranda|teyzem|Anma ve kutlama günlerinin adları büyük harfle başlar.
12|8|Büyük harf|“Türklük, Avrupalı, Samsunlu” kelimeleri neden büyük harfle başlar?|Özel adlardan türetildikleri için|Cümle başında oldukları için|Unvan oldukları için|Para birimi oldukları için|Özel adlardan türetilen kelimeler büyük başlar.
12|8|Büyük harf|“Hicaz, allahlık, donkişotluk” kelimeleri neden küçük harfle yazılır?|Özel ad kendi anlamı dışında yeni bir anlam kazandığı için|Yabancı oldukları için|Para birimi oldukları için|Akrabalık bildirdikleri için|Yeni anlam kazanan özel adlar küçük başlar.
12|8|Büyük harf|“Antep fıstığı, Van kedisi, İngiliz anahtarı” örneklerinde hangi kural vardır?|Yalnızca özel ad büyük harfle başlar|Her kelime büyük harfle başlar|Hiçbir kelime büyük başlamaz|Yalnızca ikinci kelime büyük başlar|Yer, millet, kişi adıyla kurulan birleşiklerde yalnız özel ad büyük başlar.
12|8|Büyük harf|Aşağıdakilerin hangisinde ay adı doğru yazılmıştır?|Lale Festivali 25 Haziran’da başlayacak.|Okullar Haziranda bitiyor.|Fatih Temmuzda evlenecek.|19 temmuz 1981’de doğdu.|Belirli tarih bildiren ay adları büyük, belirli tarih bildirmeyenler küçük başlar.
12|8|Büyük harf|Tabela ve levhalardaki yazılar için kural nedir?|Kelimeler büyük harfle başlar|Kelimeler küçük harfle yazılır|Yalnız ilk kelime büyük başlar|Kesme işareti kullanılmaz|Giriş, Çıkış, Vezne, 3. Kat gibi tabela yazıları büyük başlar.
12|8|Büyük harf|Kitap ve makalelerde alt başlıkların yazımı nasıldır?|Yalnızca ilk harfleri büyük yazılır|Bütün kelimeleri büyük harfle başlar|Hepsi küçük yazılır|Tırnak içinde yazılır|Ana başlıktaki kelimelerin tamamı, alt başlıkta yalnız ilk harfler büyüktür.
12|8|Büyük harf|Resim ve tablo altındaki açıklayıcı yazı cümle niteliğinde değilse ne yapılır?|Sonuna nokta konmaz|Sonuna ünlem konur|Küçük harfle başlar|Tırnak içine alınır|Cümle niteliğinde olmayan açıklayıcı yazının sonuna nokta konulmaz.
`;
