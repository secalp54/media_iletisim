// Ünite 13 · Yazım Kuralları II. Kaynak: turk-dili/pdf/tdi101_unite13.pdf ("p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'Yazım Kuralları II',
  short: 'Ek-fiil, sayılar, birleşikler',
  color: '#3F7A4A',
  e: '🖋️',
  cards: [
    { id: '13-ekfiil', e: '🔧', t: 'Ek-fiil: idi, imiş, ise', p: 4,
      s: ['Ek-fiilin diğer adı: **cevher fiili**.',
          'Görevi: **isim soylu** kelimelerin sonuna gelip onları **yüklem** yapmak.',
          'Çekimli biçimleri **idi, imiş, ise**: kelimeye **bitişik** ya da **ayrı** yazılabilir.',
          '**Ünsüzle** biten kelimeye bitişince **i düşer** ve ek **büyük ünlü uyumuna** uyar: güzel imiş → **güzelmiş**, kalır ise → **kalırsa**.'],
      x: ['güzel **imiş** → güzel**miş** · kalır **ise** → kalır**sa**',
          'çocuk **idi** → çocuk**tu**'],
      q: 'Ek-fiilin diğer adı nedir?', a: 'Cevher fiili',
      h: 'idi-imiş-ise → bitişince “i” kaçar: güzel+imiş = güzelmiş. “İ” utangaç, bitişince saklanır.' },
    { id: '13-ekfiil2', e: '🔗', t: 'Ünlüyle bitenlerde araya “y” girer', p: 4,
      s: ['**Ünlüyle** biten kelimelere bitişik yazılınca araya **y** girer, **i düşer**; ek **büyük ünlü uyumuna** uyar.',
          'yabancı imiş → **yabancıymış**',
          'ne ise → **neyse**'],
      x: ['yabancı **imiş** → yabancı**ymış**',
          'ne **ise** → ne**yse** · hasta **idi** → hasta**ydı**'],
      q: '“Yabancı imiş” bitişik yazıldığında ne olur?', a: 'Araya y girer, i düşer: yabancıymış',
      h: 'Ünlü + ünlü yan yana gelemez → “y” köprü kurar: yabancı-y-mış.' },
    { id: '13-iken', e: '⏸️', t: '“iken”in yazılışı', p: 4,
      s: ['Ek-fiilin zarf-fiil biçimi **iken** de bitişik ya da ayrı yazılabilir.',
          'Ünsüzden sonra **i düşer**: uyur iken → **uyurken**; ünlüden sonra **y girer**: evde iken → **evdeyken**.',
          'Dikkat: her iki durumda da **büyük ünlü uyumu ihlal edilir** (okulda**yken**, -ken hep ince).',
          'Örnekler: geliyorken, uyurken, evdeyken, okuldayken.'],
      x: ['uyur **iken** → uyur**ken**',
          'okulda **iken** → okulda**yken** (araya y girdi, -ken hep ince)'],
      q: '“iken” bitişik yazıldığında büyük ünlü uyumuna uyar mı?', a: 'Hayır, her iki durumda da uyum ihlal edilir',
      h: 'idi/imiş/ise uyuma girer (kalırsa), ama -ken inatçıdır (okuldayken). 9. ünitedeki “YOR-Kİ-KEN” üçlüsü!' },
    { id: '13-kisaltma', e: '🔠', t: 'Büyük harfli kısaltmalar', p: 4,
      s: ['**Kuruluş, ülke, kitap, dergi ve yön** adlarının kısaltmalarında her harf **büyük**: **TBMM, TDK, K** (kuzey), **KD** (kuzey doğu), **TD** (Türk dili).',
          'Bu kısaltmalara ek getirilirken **kısaltmanın son harfi** (okunuşu) esas alınır:',
          'TDK → “te-de-**ke**” → **TDK’den** · THY → “te-ha-**ye**” → **THY’ye**.'],
      x: ['✅ **TDK’ye** (te-de-**ke**ye)',
          '✅ **THY’ye** (te-ha-**ye**ye)',
          '❌ TDK’ya'],
      q: '“TDK” kısaltmasına ayrılma eki getirildiğinde nasıl yazılır?', a: 'TDK’den',
      h: 'Harfleri tek tek oku: Te-De-KE → KE’den. THY: Te-Ha-YE → YE’ye.' },
    { id: '13-kelimegibi', e: '🗣️', t: 'Kelime gibi okunan kısaltmalar', p: 5,
      s: ['Bazı kısaltmalarda akılda kalıcı **yeni kelime** yapmak için yalnız ilk harfler kullanılmaz; başka harfler de eklenir.',
          '**BOTAŞ** (Boru Hatları ile Petrol Taşıma A.Ş.), **TÖMER** (Türkçe Öğretim Merkezi).',
          'Bunlar **kelime gibi okunduğu** için ek getirilirken **kelimenin okunuşu** esas alınır:',
          '**BOTAŞ’ın**, **ASELSAN’da**.'],
      x: ['✅ **ASELSAN’da** (kelime gibi okunur: aselsan-da)',
          '✅ **BOTAŞ’ın**'],
      q: 'BOTAŞ, ASELSAN gibi kısaltmalara ek getirilirken neye göre yazılır?', a: 'Kelime gibi okunuşuna göre',
      h: 'BOTAŞ’ı harf harf okumazsın, “botaş” dersin → BOTAŞ’ın.' },
    { id: '13-olcu', e: '📐', t: 'Ölçü birimleri ve diğer kısaltmalar', p: 5,
      s: ['Ölçü birimlerinde **uluslararası** kısaltmalar kullanılır: **km, kg, g, m2, mm**.',
          'Küçük harfli bu kısaltmalara ek getirilirken **kelimenin asıl hâlinin okunuşu** esas alınır: **kg’dan** (kilogramdan).',
          'Diğer kısaltmalarda **özel ad, unvan, rütbe** ise ilk harf **büyük**: **Alm., İng., Av., Prof., Maltepe Cad.**',
          '**Cins isim** ise ilk harf **küçük**: **haz.** (hazırlayan), **çev.** (çeviren), **fiz.** (fizik).',
          'Sonunda **nokta** ya da **üs işareti** olan kısaltmalarda **kesme işareti kullanılmaz**: **No.lu**.'],
      x: ['✅ 5 **kg’dan** fazla (kilogramdan)',
          '✅ **Prof.** Dr. · **çev.** (çeviren)',
          '✅ **No.lu** (noktadan sonra kesme yok)'],
      q: '“kg” kısaltmasına ayrılma eki nasıl getirilir?', a: 'kg’dan (kilogramdan okunuşuna göre)',
      h: 'kg’yi “ka-ge” diye değil “kilogram” diye oku → kg’dan. Noktalı kısaltma → kesme yok (No.lu).' },
    { id: '13-sayi', e: '🔢', t: 'Sayıların yazılışı', p: 5,
      s: ['Sayılar **rakamla** da **yazıyla** da yazılabilir: kırk yılda bir, on üç gündür, birinci sınıf.',
          '**Saat, para tutarı, ölçü, istatistik** verilerinde **rakam** kullanılır: 10 metre, 120 km, saat 17.30’da.',
          'Saat ve dakika metin içinde **yazıyla** da yazılabilir: saat dokuzu beş geçe.',
          '4+ basamaklı sayılarda okunabilirlik için **bin, milyon, milyar** harfle yazılabilir: **3 milyar 200 bin** kişi.',
          '**Birden fazla kelimeden oluşan sayılar ayrı yazılır**: üç bin iki yüz, üç yüz altmış beş.'],
      x: ['✅ Saat **17.30’da** buluşalım. · **120 km** yol',
          '✅ **üç yüz altmış beş** gün (ayrı yazılır)'],
      q: 'Birden fazla kelimeden oluşan sayılar nasıl yazılır?', a: 'Ayrı yazılır (üç yüz altmış beş)',
      h: 'Sayılar sosyal mesafeli: “üç yüz” ayrı! Saat, para, ölçü = rakam.' },
    { id: '13-sira', e: '🥇', t: 'Sıra ve üleştirme sayıları', p: 6,
      s: ['**Sıra sayıları** rakamla ya da yazıyla gösterilir: **2.**, **ikinci**, **2’nci**.',
          'Sıra sayıları **ek aldığında nokta kullanılmaz**: 2’nci (✘ 2.’nci).',
          '**Üleştirme sayıları** rakamla gösterilemez, **yalnız yazıyla**: **dokuzar, ikişer, onar**.',
          'Bir zorunluluk olmadıkça **cümle rakamla başlamaz**.'],
      x: ['✅ **2.** sınıf · **ikinci** sınıf · **2’nci** sınıf',
          '❌ 2.’nci sınıf',
          '✅ Herkese **ikişer** elma (rakamla yazılmaz)'],
      q: 'Üleştirme sayıları (ikişer, onar) nasıl yazılır?', a: 'Yalnızca yazıyla, rakamla gösterilemez',
      h: '“ikişer” rakamla yazılamaz (2’şer ✘). Sıra: 2. ya da 2’nci, ikisi birden değil.' },
    { id: '13-yabanci', e: '🌍', t: 'Yabancı adların yazılışı', p: 6,
      s: ['**Latin harfli** dillerdeki özel adlar **özgün biçimiyle** yazılır: **Shakespeare, Rousseau, New York**.',
          'Dilimize **eskiden yerleşmiş** Batı kökenli adlarda **Türkçe söyleyiş** esas: **Venedik, Viyana, Hollanda, Napolyon, Atina**.',
          'Yabancı özel adlardan türetilen **akım adları** Türkçe söylenişle: **Marksizm, Dekartçılık, Kalvenizm**.',
          '**Latin harfi kullanmayan** dillerden gelen adlar **harf aktarımıyla** yazılır: **Homeros**; eskiden yerleşenler Türkçe: **Herodot, Sokrat**.'],
      x: ['✅ **Shakespeare** (özgün yazım) · **Viyana** (yerleşmiş Türkçe)',
          '✅ **Sokrat**, **Herodot** (eskiden yerleşmiş)'],
      q: '“Shakespeare” neden özgün biçimiyle yazılır?', a: 'Latin harflerini kullanan bir dildeki özel ad olduğu için',
      h: 'Latin harfli → aynen (Shakespeare). Eski dost → Türkçe (Viyana). Akım → Türkçe (Marksizm).' },
    { id: '13-ayri', e: '↔️', t: 'Ayrı yazılan birleşik kelimeler (1)', p: 7,
      s: ['**etmek, eylemek, edilmek, olmak, olunmak** ile kurulan birleşik fiiller, **ses olayı yoksa ayrı**: **dans etmek, kabul edilmek, yakın olmak**.',
          'Kelimeler birleşirken **anlam değişmiyorsa ayrı**: **hamam böceği, baş ağrısı, kuru fasulye, ruh bilimi, yarım küre, safra kesesi, kuru yemiş**.',
          '**nar çiçeği**: gerçekten nar ağacının çiçeğiyse **ayrı**; bir **renk** tonuysa **bitişik** (narçiçeği).'],
      x: ['✅ dans **etmek**, kabul **edilmek** (ayrı)',
          '✅ **baş ağrısı**, **kuru fasulye** (anlam değişmedi → ayrı)'],
      q: '“Dans etmek, kabul edilmek” neden ayrı yazılır?', a: 'Yardımcı fiille kurulup ses olayı olmadığı için',
      h: 'Ses olayı yok → ayrı (dans etmek). Ses olayı var → bitişik (affetmek: af+etmek → ff).' },
    { id: '13-ayri2', e: '🎨', t: 'Ayrı yazılan birleşik kelimeler (2)', p: 7,
      s: ['**-r/-ar/-er, -maz/-mez, -an/-en** sıfat-fiilleriyle kurulan sıfat tamlaması yapısındakiler **ayrı**: **yazar kasa, döner sermaye, çalar saat, tükenmez kalem, uçan daire**.',
          'Ama **kalıplaşmışlar bitişik**: **gökdelen, cankurtaran, dalgakıran, basınçölçer, külyutmaz, çokbilmiş**.',
          '**Renk** adıyla kurulanlar ve ton bildirenler **ayrı**: **portakal rengi, buz mavisi, açık mavi, koyu kırmızı**.',
          '**Yer adlarıyla** kurulanlar **ayrı**: **Kuzey Amerika, Güneydoğu Anadolu, Orta Asya**.'],
      x: ['✅ **çalar saat**, **tükenmez kalem** (ayrı)',
          '✅ **gökdelen**, **cankurtaran** (kalıplaşmış → bitişik)',
          '✅ **açık mavi**, **portakal rengi** (renk → ayrı)'],
      q: '“Çalar saat, tükenmez kalem” nasıl yazılır?', a: 'Ayrı',
      h: 'Çalar saat hâlâ saat → ayrı. Gökdelen göğü delmez, bina → kalıp → bitişik.' },
    { id: '13-bitisik', e: '🔒', t: 'Bitişik yazılan birleşik kelimeler (1)', p: 7,
      s: ['Kelimeler **anlam değişikliğine** uğrayıp **yeni bir şey** ifade ediyorsa **bitişik**:',
          '**narçiçeği** (renk), **suçiçeği** (hastalık), **keçiboynuzu** (bitki), **kedigözü** (lamba), **kargaburnu** (alet), **vezirparmağı** (tatlı).',
          'Anlamını korusa da **kalıplaştığı** için bitişik: **başkent, başbakan, başrol, onbaşı, hanımefendi, birtakım, birkaç, herhangi, hiçbir**.'],
      x: ['✅ **suçiçeği** (hastalık → bitişik)',
          '✅ **başkent**, **hiçbir**, **birkaç** (kalıplaşmış → bitişik)'],
      q: '“Suçiçeği” neden bitişik yazılır?', a: 'Anlam değişikliğine uğrayıp bir hastalığı ifade ettiği için',
      h: 'Suçiçeği bir çiçek değil, hastalık → anlam değişti → bitişik. Kedigözü kedi değil, lamba!' },
    { id: '13-bitisik2', e: '🧷', t: 'Bitişik yazılan birleşik kelimeler (2)', p: 8,
      s: ['**Ses olayı** varsa bitişik: **nasıl** (ne asıl), **kaynata**, **niçin**, **pazartesi**, **affetmek, hissetmek, reddetmek, kaybolmak**.',
          '**Tasvirî fiiller** (-a/-e/-ı/-i/-u/-ü + bilmek, vermek, kalmak, durmak, gelmek, yazmak) bitişik: **sevebilmek, gelivermek, bakakalmak, çıkagelmek, düşeyazmak**.',
          'İkinci kelimesi **-dı/-di** kalıplaşmış geçmiş zamanla kurulanlar: **imambayıldı, mirasyedi, papazkaçtı, albastı**.',
          '**Somut yer bildirmeyen alt, üst, üzeri**: **bilinçaltı, gözaltı, akşamüstü, gerçeküstü**. **Ara yönler**: **güneydoğu, kuzeybatı**.',
          '**ev, hane, name, zade, -zede** ile kurulanlar: **yayınevi, dershane, beyanname, dayızade, depremzede**.'],
      x: ['✅ **affetmek** (af+etmek, ses olayı → bitişik)',
          '✅ **gelivermek**, **bakakalmak** (tasvirî fiil)',
          '✅ **yayınevi**, **depremzede**, **akşamüstü**'],
      q: '“Akşamüstü, bilinçaltı” neden bitişik yazılır?', a: 'Alt/üst sözleri somut yer bildirmediği için',
      h: 'Masanın altı = ayrı (gerçek yer). Bilinçaltı = bitişik (soyut). Ara yön = güneydoğu bitişik; ama “Güneydoğu Anadolu” yer adı.' },
  ],
  timeline: [],
  pairs: [
    ['güzel imiş', 'güzelmiş'], ['yabancı imiş', 'yabancıymış'], ['TDK + den', 'TDK’den'], ['BOTAŞ + ın', 'BOTAŞ’ın'],
    ['kg + dan', 'kg’dan'], ['ikişer', 'Yalnız yazıyla'], ['Viyana', 'Eskiden yerleşmiş ad'], ['çalar saat', 'Ayrı yazılır'],
    ['gökdelen', 'Kalıplaşmış: bitişik'], ['suçiçeği', 'Anlam değişti: bitişik'], ['depremzede', '-zede: bitişik'],
  ],
};

export const rows = `
13|4|Ek-fiil|Ek-fiilin diğer adı nedir?|Cevher fiili|Yardımcı fiil|Tasvirî fiil|Birleşik fiil|Ek-fiil cevher fiili olarak da adlandırılır.
13|4|Ek-fiil|Ek-fiilin temel görevlerinden biri nedir?|İsim soylu kelimeleri yüklem yapmak|Fiillerden isim türetmek|Kelimeleri çoğul yapmak|Soru anlamı katmak|Ek-fiil isim soylu kelimelerin sonuna gelip onları yüklem yapar.
13|4|Ek-fiil|Ek-fiilin çekimli biçimleri hangileridir?|idi, imiş, ise|-dı, -mış, -sa|ile, için, gibi|de, ki, mi|Ek-fiilin çekimli biçimleri idi, imiş, ise’dir.
13|4|Ek-fiil|Ek-fiil ünsüzle biten kelimeye bitişik yazıldığında ne olur?|i ünlüsü düşer ve ek büyük ünlü uyumuna uyar|Araya y girer|Kesme işareti konur|Ek ayrı yazılmak zorundadır|Örnek: güzel imiş > güzelmiş.
13|4|Ek-fiil|“Güzel imiş” bitişik yazıldığında hangi biçimi alır?|Güzelmiş|Güzelymiş|Güzel’miş|Güzelimiş|Ünsüzden sonra i düşer: güzelmiş.
13|4|Ek-fiil|“Kalır ise” bitişik yazıldığında hangi biçimi alır?|Kalırsa|Kalırise|Kalırysa|Kalır’sa|i düşer ve ek büyük ünlü uyumuna uyar: kalırsa.
13|4|Ek-fiil|Ek-fiil ünlüyle biten kelimeye bitişik yazıldığında ne olur?|Araya y ünsüzü girer ve i ünlüsü düşer|Hiçbir değişiklik olmaz|Kelimenin son ünlüsü düşer|Kesme işareti konur|Örnek: yabancı imiş > yabancıymış.
13|4|Ek-fiil|“Ne ise” bitişik yazıldığında hangi biçimi alır?|Neyse|Nese|Neise|Ne’yse|Ünlüden sonra y girer, i düşer: neyse.
13|4|Ek-fiil|“İken” bitişik yazıldığında büyük ünlü uyumu için ne söylenir?|Her iki durumda da büyük ünlü uyumu ihlal edilir|Her zaman uyuma uyar|Yalnız ünsüzden sonra uyar|Yalnız ünlüden sonra uyar|uyurken, okuldayken: -ken büyük ünlü uyumuna uymaz.
13|4|Ek-fiil|“Evde iken” bitişik yazıldığında hangi biçimi alır?|Evdeyken|Evdeken|Evdeiken|Evde’yken|Ünlüden sonra y girer, i düşer: evdeyken.
13|4|Kısaltmalar|Kuruluş, ülke, kitap, dergi ve yön adlarının kısaltmaları nasıl yazılır?|Her bir harf büyük harfle|Her harf küçük harfle|Yalnız ilk harf büyük|Sonuna nokta konarak küçük harfle|Örnek: TBMM, TDK, K, KD.
13|4|Kısaltmalar|“KD” kısaltması neyi ifade eder?|Kuzey doğu|Kara Deniz|Kültür Dairesi|Kısa Devre|Ünitede KD kuzey doğu olarak verilir.
13|4|Kısaltmalar|Büyük harfle yapılan kısaltmalara ek getirilirken ne esas alınır?|Kısaltmanın son harfinin okunuşu|Kısaltmanın ilk harfi|Kelimenin açık hâli|Hiçbir kural yoktur|Örnek: TDK’den, THY’ye.
13|4|Kısaltmalar|Aşağıdakilerden hangisi doğru yazılmıştır?|TDK’den|TDK’dan|TDK’ten|TDKden|TDK “te-de-ke” okunur; son harf ke olduğu için TDK’den yazılır.
13|5|Kısaltmalar|BOTAŞ, TÖMER gibi kısaltmalara ek getirilirken ne esas alınır?|Kelime gibi okunuşları|Son harflerinin ayrı okunuşu|Açık hâllerinin son kelimesi|Hiçbiri|Bu kısaltmalar kelime gibi okunduğu için okunuş esas alınır: BOTAŞ’ın.
13|5|Kısaltmalar|“TÖMER” kısaltması neyi ifade eder?|Türkçe Öğretim Merkezi|Türk Öğrenci Merkezi|Türkiye Ölçme Merkezi|Türk Örgütleri Meclisi|TÖMER, Türkçe Öğretim Merkezidir.
13|5|Kısaltmalar|Ölçü birimlerinde hangi kısaltmalar kullanılır?|Uluslararası kısaltmalar|Türkçe uydurma kısaltmalar|Büyük harfli kısaltmalar|Noktalı kısaltmalar|km, kg, g, mm gibi uluslararası kısaltmalar kullanılır.
13|5|Kısaltmalar|Küçük harfle yapılan kısaltmalara (kg gibi) ek getirilirken ne esas alınır?|Kelimenin asıl hâlinin okunuşu|Kısaltmanın son harfi|Kısaltmanın ilk harfi|Ek getirilmez|Örnek: kg’dan (kilogramdan).
13|5|Kısaltmalar|“Prof., Av., Alm.” kısaltmalarında ilk harf neden büyüktür?|Kısaltılan kelime özel ad, unvan veya rütbe olduğu için|Cümle başında oldukları için|Kurum adı oldukları için|Ölçü birimi oldukları için|Özel ad, unvan veya rütbe kısaltmalarında ilk harf büyüktür.
13|5|Kısaltmalar|“haz., çev., fiz.” kısaltmalarında ilk harf neden küçüktür?|Kısaltılan kelime cins isim olduğu için|Özel ad oldukları için|Yanlış yazıldıkları için|Ölçü birimi oldukları için|Cins isim kısaltmalarında ilk harf küçüktür.
13|5|Kısaltmalar|Sonunda nokta bulunan kısaltmalara ek getirilirken ne yapılır?|Kesme işareti kullanılmaz|Kesme işareti kullanılır|Kısaltma tekrarlanır|Ek ayrı yazılır|Örnek: No.lu. Noktalı ve üs işaretli kısaltmalarda kesme kullanılmaz.
13|5|Sayılar|Hangi verilerde rakam kullanılır?|Saat, para tutarı, ölçü, istatistik|Atasözleri ve deyimler|Üleştirme sayıları|Cümle başları|Saat, para, ölçü ve istatistik verilerinde rakam kullanılır.
13|5|Sayılar|Saat ve dakikalar metin içinde nasıl yazılabilir?|Yazıyla da yazılabilir|Yalnız rakamla yazılır|Yalnız Romen rakamıyla yazılır|Hiç yazılmaz|Örnek: saat dokuzu beş geçe.
13|6|Sayılar|Dört veya daha çok basamaklı sayılar rakamla yazılırken okunabilirlik için ne yapılabilir?|Bin, milyon, milyar, trilyon harfle yazılabilir|Sayı tamamen harfle yazılmak zorundadır|Nokta kullanılmaz|Sayının sonuna kesme konur|Örnek: 3 milyar 200 bin kişi.
13|6|Sayılar|Birden fazla kelimeden oluşan sayılar nasıl yazılır?|Ayrı yazılır|Bitişik yazılır|Kesme işaretiyle yazılır|Kısa çizgiyle yazılır|Örnek: üç bin iki yüz, üç yüz altmış beş.
13|6|Sayılar|Sıra sayıları ek aldığında hangi kural uygulanır?|Nokta kullanılmaz|Nokta mutlaka kullanılır|Kesme kullanılmaz|Sayı yazıyla yazılmak zorundadır|Örnek: 2’nci; ek alan sıra sayısında nokta yoktur.
13|6|Sayılar|Aşağıdakilerden hangisi üleştirme sayısıdır ve yalnızca yazıyla gösterilir?|İkişer|İkinci|İki|2’nci|Üleştirme sayıları (dokuzar, ikişer, onar) rakamla gösterilemez.
13|6|Sayılar|Cümlenin rakamla başlamasıyla ilgili kural nedir?|Bir zorunluluk olmadıkça cümle rakamla başlamaz|Cümle her zaman rakamla başlar|Rakamla başlayan cümle soru olmalıdır|Böyle bir kural yoktur|Zorunluluk yoksa cümle rakamla başlamaz.
13|6|Yabancı adlar|Latin harflerini kullanan dillerdeki özel adlar nasıl yazılır?|Özgün biçimleriyle|Türkçe okunuşlarıyla|Harf aktarımıyla|Büyük harflerle|Örnek: Shakespeare, Rousseau, New York.
13|6|Yabancı adlar|“Venedik, Viyana, Napolyon” adları neden Türkçe söylenişleriyle yazılır?|Dilimize eskiden yerleşmiş oldukları için|Latin harfli olmadıkları için|Akım adı oldukları için|Kısaltma oldukları için|Eskiden yerleşmiş Batı kökenli adlarda Türkçe söyleyiş esastır.
13|6|Yabancı adlar|Yabancı özel adlardan türetilmiş akım adları nasıl yazılır?|Türkçe söylenişlerine göre|Özgün biçimleriyle|Büyük harflerle|Tırnak içinde|Örnek: Marksizm, Dekartçılık, Kalvenizm.
13|7|Yabancı adlar|Latin harfi kullanmayan dillerden aktarılan ve eskiden yerleşmiş adlara ünitede hangi örnek verilir?|Herodot, Sokrat|Shakespeare, Rousseau|Marksizm, Kalvenizm|Viyana, Atina|Herodotos > Herodot, Sokrates > Sokrat örnekleri verilir.
13|7|Birleşik kelime|“Dans etmek, kabul edilmek, yakın olmak” nasıl yazılır ve neden?|Ayrı; ilk kelimede ses olayı olmadığı için|Bitişik; yardımcı fiil olduğu için|Bitişik; anlam değiştiği için|Ayrı; yabancı oldukları için|Yardımcı fiillerle kurulan birleşik fiiller ses olayı yoksa ayrı yazılır.
13|7|Birleşik kelime|“Hamam böceği, baş ağrısı, kuru fasulye” neden ayrı yazılır?|Birleşirken anlamları değişmediği için|Ses olayı olduğu için|Kalıplaştıkları için|Yer adı oldukları için|Anlam değişmiyorsa birleşik kelimeler ayrı yazılır.
13|7|Birleşik kelime|Aşağıdakilerden hangisi ayrı yazılır?|Çalar saat|Gökdelen|Cankurtaran|Dalgakıran|Sıfat-fiil ekiyle kurulan sıfat tamlaması yapısındakiler ayrı; kalıplaşmışlar bitişik yazılır.
13|7|Birleşik kelime|“Gökdelen, cankurtaran, külyutmaz” neden bitişik yazılır?|Kalıplaşmış yapılar oldukları için|Ses olayı olduğu için|Renk bildirdikleri için|Yer adı oldukları için|Aynı eklerle kurulan kalıplaşmış yapılar bitişik yazılır.
13|7|Birleşik kelime|Aşağıdakilerden hangisinin yazımı doğrudur?|açık mavi|açıkmavi|portakalrengi|buzmavisi|Renk ve ton bildiren yapılar ayrı yazılır.
13|7|Birleşik kelime|“Nar çiçeği” ne zaman bitişik yazılır?|Bir renk tonunu ifade ettiğinde|Nar ağacının çiçeği kastedildiğinde|Her zaman|Hiçbir zaman|Gerçek çiçekse ayrı, renk tonuysa bitişik (narçiçeği) yazılır.
13|7|Birleşik kelime|“Suçiçeği, keçiboynuzu, kedigözü” neden bitişik yazılır?|Anlam değişikliğine uğrayıp yeni bir şey ifade ettikleri için|Ses olayı olduğu için|Yer adı oldukları için|Sıfat-fiille kuruldukları için|Kelimeler anlam değiştirerek birleşmişse bitişik yazılır.
13|7|Birleşik kelime|“Başkent, başbakan, birkaç, hiçbir” neden bitişik yazılır?|Anlamlarını korusalar da kalıplaştıkları için|Anlamları değiştiği için|Ses olayı olduğu için|Yabancı kökenli oldukları için|Bazı kelimeler anlamını korusa da kalıplaştığı için bitişik yazılır.
13|8|Birleşik kelime|“Affetmek, hissetmek, reddetmek” neden bitişik yazılır?|Birleşirken ses olayı yaşandığı için|Anlam değişmediği için|Renk bildirdikleri için|Kalıplaşmış sıfat-fiil oldukları için|af+etmek > affetmek: ses olayı olduğu için bitişik yazılır.
13|8|Birleşik kelime|“Gelivermek, bakakalmak, düşeyazmak” hangi tür fiillerdir ve nasıl yazılır?|Tasvirî fiiller; bitişik|Birleşik fiiller; ayrı|Yardımcı fiiller; ayrı|Ek-fiiller; ayrı|Zarf-fiil ekiyle kurulan tasvirî fiiller bitişik yazılır.
13|8|Birleşik kelime|“İmambayıldı, mirasyedi, papazkaçtı” neden bitişik yazılır?|İkinci kelimesi kalıplaşmış -dı/-di geçmiş zaman ekiyle kurulduğu için|Yer adı oldukları için|Renk bildirdikleri için|Ayrı yazılmaları gerektiği için|-dı/-di ile kurulan birleşik kelimeler bitişik yazılır.
13|8|Birleşik kelime|“Bilinçaltı, akşamüstü, gerçeküstü” neden bitişik yazılır?|Alt, üst, üzeri sözleri somut olarak yer bildirmediği için|Somut yer bildirdikleri için|Renk bildirdikleri için|Kısaltma oldukları için|Somut yer bildirmeyen alt, üst, üzeri sözleriyle kurulanlar bitişik yazılır.
13|8|Birleşik kelime|Aşağıdakilerden hangisi yanlış yazılmıştır?|deprem zede|yayınevi|dershane|beyanname|ev, hane, name, zade ve -zede ile kurulanlar bitişik yazılır: depremzede.
13|8|Birleşik kelime|Ara yönleri belirten kelimeler nasıl yazılır?|Bitişik: güneydoğu, kuzeybatı|Ayrı: güney doğu|Kısa çizgiyle: güney-doğu|Büyük harfle: GüneyDoğu|Ara yönleri belirten kelimeler bitişik yazılır.
`;
