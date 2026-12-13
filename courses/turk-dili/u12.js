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
          'Bir yazımdan emin değilsen **sözlüğe bak**. En iyi kaynak **TDK’nin çevrimiçi sözlüğüdür**: sozluk.gov.tr.',
          'Asıl tehlike, **emin olduğumuz** hatalardır.',
          'Örneğin **müstakbel** kelimesini birçok kişi yanlış kullanır.'],
      q: 'Yazıda birliği sağlayan kurallara ne ad verilir?', a: 'Yazım kuralları',
      h: 'En tehlikeli hata = “eminim” dediğin hata. Şüphe varsa, sözlük.' },
    { id: '12-hal', e: '📍', t: 'Bulunma eki +DA: bitişik', p: 4,
      s: ['Bulunma hâli ekinin dört biçimi vardır: **-da**, **-de**, -ta ve -te.',
          'Bu ek **Nerede?** ve **Kimde?** sorularına cevap verir.',
          'Bu ek kelimeye **bitişik** yazılır.',
          'Özel isimlerden sonra **kesme işaretiyle** ayrılır. Ama yine bitişik sayılır.',
          'Örneğin “Yurtta sulh, cihanda sulh.” Burada iki kelimede de bulunma eki vardır. İkisi de bitişik yazılır.'],
      x: ['✅ Kalemin **bende** kalmış.', '✅ Kalemin **Ayşe’de** kalmış.', '✅ Kitabım ev**de** kaldı. Nerede? Evde.', '✅ Toplantı Ankara’**da**. Özel isimde kesme işareti var.', '❌ Kitabım ev de kaldı.', '❌ Yurtta sulh, cihan da sulh.'],
      q: 'Bulunma hâli eki kelimeye nasıl yazılır?', a: 'Bitişik (özel isimlerde kesme işaretiyle)',
      h: '“Nerede?” cevabıysa ek, yani BİTİŞİK. Ek dört şekilli: da, de, ta, te.' },
    { id: '12-baglac', e: '🔗', t: 'Bağlaç da, de: ayrı', p: 4,
      s: ['Bağlaç olan **da** ve **de** sadece iki biçimlidir.',
          'Bağlacın **ta** ve **te** biçimi yoktur.',
          'Bağlaç, **Nerede?** ve Kimde? sorularına **cevap vermez**.',
          'Bağlaç **hiçbir zaman** kelimeye bitişik yazılmaz.',
          'Püf noktası: “de”yi cümleden çıkar. Cümle bozulmuyorsa bu bir bağlaçtır. Ayrı yaz.'],
      x: ['✅ **Ben de** seninle geleceğim.', '❌ Bende seninle geleceğim.', '✅ **Ayşe de** geldi.', '❌ Ayşe’de geldi.', '✅ Yalvarsan **da** söylemez.', '❌ Gidip de dönmemek, gelip te bulmamak.'],
      q: 'Bağlaç olan “de” için hangisi doğrudur?', a: 'Her zaman ayrı yazılır ve “te” biçimi yoktur',
      h: 'Test: “de”yi sil. Cümle bozulmuyorsa bağlaç, yani AYRI. “Ben de geldim” yerine “Ben geldim” dersen cümle yine doğru.' },
    { id: '12-ki', e: '🪝', t: 'Bağlaç ki ve aitlik eki +ki', p: 4,
      s: ['Bağlaç olan **ki** **ayrı** yazılır.',
          'Ama bazı kelimeler **kalıplaştı**. Bunlar **bitişik** yazılır.',
          'Bu kelimeler şunlardır: belki, çünkü, hâlbuki, mademki, meğerki, oysaki ve sanki.',
          'Aitlik eki olan **+ki** ise **bitişik** yazılır.',
          'Aitlik eki, bir yere ya da kişiye **ait olmayı** gösterir. Örneğin karşısındaki, benimki, evdeki, çarşıdaki.'],
      x: ['✅ Yeter **ki** sen yanımda ol. Bağlaçtır, ayrı yazılır.', '✅ Öyle çok özledim **ki**.', '✅ Masa**daki** kalemi ver. Aitlik ekidir, bitişik yazılır.', '✅ **Sanki**, **çünkü**, **belki**: kalıplaşmıştır, bitişik yazılır.'],
      q: '“Belki, çünkü, sanki” kelimelerindeki “ki” neden bitişik yazılır?', a: 'Kalıplaştıkları için',
      h: 'Bitişik 7 ki: “Bel-Çün-Hâl-Mad-Meğ-Oy-San”, yani “Belki Çünkü Hâlbuki Mademki Meğerki Oysaki Sanki.” Gerisi ayrı.' },
    { id: '12-cumle', e: '🔠', t: 'Büyük harf: cümle başı ve ara söz', p: 5,
      s: ['**Cümle büyük harfle başlar.**',
          'Cümlenin içindeki **ara söz** büyük harfle **başlamaz**. Ara söz, iki kısa çizgi arasındaki sözdür.',
          '**İki noktadan sonra** cümle ya da özel ad gelmiyorsa büyük harf **kullanılmaz**.',
          'Cümle **rakamla** başlayabilir. O zaman sonraki kelime küçük harfle başlar. Ama özel adsa büyük başlar.',
          'Şiirde **dizeler** büyük harfle başlar. Ama bazı şairler kendi akımları yüzünden buna uymaz.'],
      x: ['✅ Eskiden -daha sen doğmadan- çok sigara içerdi.', '✅ Pazardan şunları aldım: elma, armut, ayva.', '✅ 2019 yılında mezun oldu.'],
      q: 'İki noktadan sonra ne zaman büyük harf kullanılmaz?', a: 'Ardından bir cümle ya da özel ad gelmiyorsa',
      h: 'İki nokta = kapı. Arkasından tam cümle girerse büyük, liste girerse küçük.' },
    { id: '12-kisi', e: '👤', t: 'Kişi adları, unvanlar, akrabalık', p: 5,
      s: ['Kişilerin **adları** ve **soyadları** büyük harfle başlar. Takma adlar, unvanlar, lakaplar ve rütbeler de büyük başlar.',
          '**Akrabalık** bildiren kelimeler **küçük** başlar. Ama lakapsa büyük başlar.',
          'Makam ya da unvan sözü bazen **özel adın yerine** kullanılır. O zaman büyük başlar.',
          'Saygı sözünden sonra gelen unvan da büyük başlar. Örneğin **Sayın Rektör**, Sayın Başkan.',
          '**Hayvanlara verilen özel adlar** da büyük harfle başlar. Örneğin Boncuk.'],
      x: ['✅ Yunus Emre, Kaymakam Erol Bey, **Dr. Cem Budak**, Mimar Sinan, Deli Petro', '✅ Gülfer **teyzeme** gideceğim. Hasan **abim** geldi.', '✅ Yarın **Vali** okulumuza teşrif edecek.', '✅ **Sayın Rektör**, hoş geldiniz.'],
      q: '“Gülfer teyzeme gideceğim.” cümlesinde “teyze” neden küçük harfle başlar?', a: 'Akrabalık bildirip lakap olmadığı için',
      h: 'Teyze, abi, amca = küçük (lakap değilse). Ama “Telli Baba”, “Nene Hatun” = lakap, yani büyük.' },
    { id: '12-millet', e: '🌐', t: 'Millet, dil, devlet, din', p: 6,
      s: ['**Millet**, boy ve oymak adları büyük başlar. Örneğin Türk, İngiliz, Oğuz, Özbek, Karakeçili.',
          '**Dil** ve lehçe adları büyük başlar. Örneğin Türkçe, Almanca, Köktürkçe.',
          '**Devlet** adları büyük başlar. Örneğin Türkiye, Azerbaycan, İngiltere.',
          '**Din** ve mezhep adları büyük başlar. Bunlara inananların adları da büyük başlar.',
          'Din ve mitolojideki özel adlar büyük başlar. Örneğin **Tanrı**, Allah, İlah, Zeus, Kibele.',
          'Ama bu kelimeler özel ad değilse **küçük** başlar.'],
      x: ['✅ Müslümanlık, Müslüman, Hristiyan, Budizm, Hanefî', '✅ Eski Yunan **tanrıları**. Özel ad değil, küçük yazılır.', '✅ Müzik dünyasının **ilahı**. Özel ad değil, küçük yazılır.'],
      q: '“Eski Yunan tanrıları” ifadesinde “tanrı” neden küçük harfle yazılır?', a: 'Özel ad olarak kullanılmadığı için',
      h: 'Hepsi büyük: Millet, Dil, Devlet, Din. “MDDD = Mutlaka Dört D büyük.” Tanrı tek ve özelse büyük.' },
    { id: '12-gok', e: '🌍', t: 'Gezegen, yön, yer adları', p: 6,
      s: ['**Gezegen ve yıldız** adları büyük başlar. Örneğin Dünya, Merkür, Halley. Ama özel ad değilse küçük başlar.',
          '**Doğu** ve **batı** kelimeleri düşünce ya da yaşam tarzı bildiriyorsa büyük başlar.',
          'Bu kelimeler **yön** bildiriyorsa küçük başlar.',
          '**Yer adları** büyük başlar. Kıta, bölge, il, ilçe, köy ve semt adları buna girer.',
          'Yer adından sonra gelen deniz, nehir, dağ ve boğaz gibi kelimeler de büyük başlar.',
          'Ama özel ada dahil olmayan **il**, ilçe ve **köy** kelimeleri küçük başlar.'],
      x: ['✅ Dünyadan bir beklentisi kalmamıştı. Özel ad değil, küçük.', '✅ **Batı** medeniyeti, **Doğu** mistisizmi', '✅ Samsun’un **doğusu**. Yön bildirir, küçük.', '✅ Asya, Güneydoğu Anadolu, Ürgüp', '✅ **Ağrı Dağı**, Çanakkale Boğazı, **Ege Denizi**', '✅ Samsun **ili**, Takazlı **köyü**'],
      q: '“Samsun’un doğusu” ifadesinde “doğu” neden küçük harfle yazılır?', a: 'Yön bildirdiği için',
      h: 'Yön = küçük (doğusu). Kültür = büyük (Doğu mistisizmi). Dağ ve Deniz = büyük; il ve köy = küçük.' },
    { id: '12-yapi', e: '🏛️', t: 'Cadde, yapı, kurum, kanun', p: 7,
      s: ['**Mahalle**, meydan, bulvar, cadde ve **sokak** kelimeleri büyük başlar.',
          '**Yapı adlarının** bütün kelimeleri büyük başlar. Saray, köşk, han, kale, köprü, kule ve anıt buna girer.',
          'Yer adı kısaltılarak söylenirse ilk harfi büyük yazılır.',
          '**Kurum ve kuruluş** adlarının **her kelimesi** büyük başlar.',
          '**Kanun**, tüzük ve yönetmelik adlarının her kelimesi büyük başlar. Örneğin Medeni Kanun.',
          'Bir kurumun kendisi kastediliyorsa “Kurum” kelimesi tek başına da büyük yazılır.'],
      x: ['✅ Gül **Sokağı**, Yunus Emre **Mahallesi**', '✅ **Topkapı Sarayı**, Galata Köprüsü', '✅ **Hisar**’dan, **Boğaz**’dan, **Köşk**’e', '✅ **Türk Dil Kurumu**, Talim ve Terbiye Kurulu Başkanlığı'],
      q: 'Kurum ve kuruluş adlarında hangi kelimeler büyük harfle başlar?', a: 'Her bir kelimesi',
      h: 'Adres, Yapı, Kurum, Kanun: hepsinde “her kelime büyük”. Tek istisna: il, ilçe, köy küçük.' },
    { id: '12-eser', e: '📰', t: 'Eser, gazete, bayram, toplantı', p: 7,
      s: ['**Kitap**, dergi, gazete ve sanat eseri adlarının her kelimesi büyük başlar.',
          'Ama özel ada dahil olmayan **gazete**, dergi ve heykel kelimeleri küçük başlar.',
          '**Bayramlar**, anma ve kutlama günleri büyük başlar.',
          'Kurultay, bilgi şöleni ve **çalıştay** adlarının her kelimesi büyük başlar.',
          '**Tarihî olay**, çağ ve dönem adları büyük başlar.'],
      x: ['✅ **Puslu Kıtalar Atlası**, Kaplumbağa Terbiyecisi', '✅ Milliyet **gazetesi**, Varlık **dergisi**', '✅ **Cumhuriyet Bayramı**, Anneler Günü', '✅ Türk Dili Araştırmaları **Çalıştayı**', '✅ **Kurtuluş Savaşı**, Orta Çağ, Tanzimat Dönemi'],
      q: '“Milliyet gazetesi” ifadesinde “gazete” neden küçük harfle yazılır?', a: 'Özel ada dâhil olmadığı için',
      h: 'Adın parçasıysa büyük (Hürriyet), değilse küçük (gazetesi). Bayram, çağ, şölen: büyük.' },
    { id: '12-tureme', e: '🌱', t: 'Türemiş kelimeler, para, birleşikler', p: 8,
      s: ['Özel adlardan **türeyen** kelimeler büyük başlar. Örneğin Türklük, Avrupalı, Samsunlu.',
          'Ama özel ad **yeni bir anlam** kazandıysa küçük başlar.',
          '**Para birimleri** küçük yazılır. Örneğin lira, avro, dolar, kuruş.',
          'Özel adın yerine kullanılan **o zamiri** büyük yazılmaz.',
          'Yer, millet ya da kişi adıyla kurulan birleşik kelimelerde **sadece özel ad** büyük başlar.'],
      x: ['✅ **hicaz**: bir müzik makamı. **allahlık**: saf kimse. **donkişotluk**.', '✅ 50 **lira**', '✅ **Antep** fıstığı, **Van** kedisi, **İngiliz** anahtarı'],
      q: '“Antep fıstığı” ifadesinde hangi kelime büyük harfle başlar?', a: 'Yalnızca özel ad olan “Antep”',
      h: 'Van kedisi: Van büyük, kedi küçük. Para = küçük (lira, dolar).' },
    { id: '12-tarih', e: '📅', t: 'Ay ve gün adları, tabela, başlık', p: 8,
      s: ['**Belirli bir tarih** bildiren ay ve gün adları **büyük** başlar.',
          'Belirli bir tarih **bildirmeyen** ay ve gün adları **küçük** başlar.',
          '**Tabela** ve levha yazılarındaki kelimeler büyük başlar. Örneğin Giriş, Çıkış, Vezne, 3. Kat.',
          'Kitap ve makalelerde **ana başlığın** bütün kelimeleri büyük başlar. **Alt başlıkta** ise sadece ilk harfler büyük yazılır.',
          'Resim ve tablo altındaki açıklamalar büyük harfle başlar. Açıklama cümle değilse sonuna **nokta konmaz**.'],
      x: ['✅ **29 Mayıs 1453 Salı** günü', '✅ 25 **Haziran**’da', '✅ Okullar **haziranda** bitiyor. Belirli tarih yok, küçük.'],
      q: '“Okullar haziranda bitiyor.” cümlesinde “haziran” neden küçük yazılır?', a: 'Belirli bir tarih bildirmediği için',
      h: 'Gün + ay + yıl varsa büyük (19 Temmuz). Sadece ay ise küçük (temmuzda).' }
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
12|6|Büyük harf|Hangi durumda “doğu” kelimesi büyük harfle başlar?|Düşünce, hayat tarzı bildirdiğinde (Doğu mistisizmi)|Yalın yön adı olup bir şehrin konumunu anlattığında|Bir yön zarfı olup yolculuğun yönünü bildirdiğinde|Yer bildiren bir isimden sonra sadece yön belirttiğinde|Düşünce ve hayat tarzı bildiren Doğu/Batı büyük yazılır.|Doğu-batı karşılaştırmasında yalnız pusula yönü anlattığında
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
