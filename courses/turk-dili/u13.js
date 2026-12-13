// Ünite 13 · Yazım Kuralları II. Kaynak: turk-dili/pdf/tdi101_unite13.pdf ("p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'Yazım Kuralları II',
  short: 'Ek-fiil, sayılar, birleşikler',
  color: '#3F7A4A',
  e: '🖋️',
  cards: [
    { id: '13-ekfiil', e: '🔧', t: 'Ek-fiil: idi, imiş, ise', p: 4,
      s: ['Ek-fiilin diğer adı **cevher fiilidir**.',
          'Ek-fiil, **isim soylu** kelimelerin sonuna gelir. Onları **yüklem** yapar.',
          'Ek-fiilin çekimli biçimleri **idi**, **imiş** ve ise’dir.',
          'Bu biçimler kelimeye **bitişik** de yazılabilir, **ayrı** da yazılabilir.',
          'Ünsüzle biten kelimeye bitişince **i düşer**. Ek de **büyük ünlü uyumuna** uyar.'],
      x: ['güzel **imiş**, bitişince güzel**miş**', 'kalır **ise**, bitişince kalır**sa**', 'çocuk **idi**, bitişince çocuk**tu**'],
      q: 'Ek-fiilin diğer adı nedir?', a: 'Cevher fiili',
      h: 'idi-imiş-ise: bitişince “i” kaçar. güzel+imiş = güzelmiş. “İ” utangaç, bitişince saklanır.' },
    { id: '13-ekfiil2', e: '🔗', t: 'Ünlüyle bitenlerde araya “y” girer', p: 4,
      s: ['Ek-fiil, **ünlüyle** biten kelimeye bitişebilir.',
          'O zaman araya **y** girer ve **i düşer**.',
          'Ek yine **büyük ünlü uyumuna** uyar.'],
      x: ['yabancı **imiş**, bitişince yabancı**ymış**', 'ne **ise**, bitişince ne**yse**', 'hasta **idi**, bitişince hasta**ydı**'],
      q: '“Yabancı imiş” bitişik yazıldığında ne olur?', a: 'Araya y girer, i düşer: yabancıymış',
      h: 'Ünlü + ünlü yan yana gelemez, “y” köprü kurar: yabancı-y-mış.' },
    { id: '13-iken', e: '⏸️', t: '“iken”in yazılışı', p: 4,
      s: ['**iken**, ek-fiilin zarf-fiil biçimidir. Bitişik de yazılabilir, ayrı da yazılabilir.',
          'Ünsüzden sonra bitişirse **i düşer**.',
          'Ünlüden sonra bitişirse araya **y girer**.',
          'Dikkat: İki durumda da **büyük ünlü uyumu bozulur**. Çünkü -ken hep incedir.',
          'Örnekler: geliyorken, **uyurken**, evdeyken, **okuldayken**.'],
      x: ['uyur **iken**, bitişince uyur**ken**', 'okulda **iken**, bitişince okulda**yken**. Araya y girdi. -ken hep ince kaldı.'],
      q: '“iken” bitişik yazıldığında büyük ünlü uyumuna uyar mı?', a: 'Hayır, her iki durumda da uyum ihlal edilir',
      h: 'idi, imiş, ise uyuma girer (kalırsa), ama -ken inatçıdır (okuldayken). 9. ünitedeki “YOR-Kİ-KEN” üçlüsü!' },
    { id: '13-kisaltma', e: '🔠', t: 'Büyük harfli kısaltmalar', p: 4,
      s: ['Kuruluş, ülke, kitap, dergi ve **yön** adlarının kısaltmalarında **her harf büyüktür**.',
          'Örneğin **TBMM** ve **TDK**. K, kuzey demektir. KD, kuzey doğu demektir. TD, Türk dili demektir.',
          'Bu kısaltmalara ek getirirken **son harfin okunuşuna** bakılır.',
          'TDK, “te-de-ke” diye okunur. Son hece “ke”dir. Bu yüzden **TDK’den** yazılır.',
          'THY, “te-ha-ye” diye okunur. Son hece “ye”dir. Bu yüzden **THY’ye** yazılır.'],
      x: ['✅ **TDK’ye**: te-de-**ke**ye', '✅ **THY’ye**: te-ha-**ye**ye', '❌ TDK’ya'],
      q: '“TDK” kısaltmasına ayrılma eki getirildiğinde nasıl yazılır?', a: 'TDK’den',
      h: 'Harfleri tek tek oku: Te-De-KE, yani KE’den. THY: Te-Ha-YE, yani YE’ye.' },
    { id: '13-kelimegibi', e: '🗣️', t: 'Kelime gibi okunan kısaltmalar', p: 5,
      s: ['Bazı kısaltmalar akılda kalsın diye **yeni bir kelime** gibi yapılır.',
          'Bunlarda sadece ilk harfler kullanılmaz. Başka harfler de eklenir.',
          'Örneğin **BOTAŞ**, Boru Hatları ile Petrol Taşıma A.Ş. demektir. **TÖMER**, Türkçe Öğretim Merkezi demektir.',
          'Bunlar **kelime gibi okunur**. Bu yüzden ek getirirken **kelimenin okunuşuna** bakılır.'],
      x: ['✅ **ASELSAN’da**: “aselsan” diye okunur.', '✅ **BOTAŞ’ın**'],
      q: 'BOTAŞ, ASELSAN gibi kısaltmalara ek getirilirken neye göre yazılır?', a: 'Kelime gibi okunuşuna göre',
      h: 'BOTAŞ’ı harf harf okumazsın, “botaş” dersin. Bu yüzden BOTAŞ’ın.' },
    { id: '13-olcu', e: '📐', t: 'Ölçü birimleri ve diğer kısaltmalar', p: 5,
      s: ['Ölçü birimlerinde **uluslararası** kısaltmalar kullanılır. Örneğin km, **kg**, g, m2 ve mm.',
          'Bunlara ek getirirken **kelimenin tam okunuşuna** bakılır. Örneğin kg’dan, yani kilogramdan.',
          'Diğer kısaltmalarda **özel ad**, unvan ya da rütbe varsa ilk harf **büyük** yazılır.',
          '**Cins isim** varsa ilk harf **küçük** yazılır.',
          'Sonunda **nokta** ya da üs işareti olan kısaltmalarda **kesme işareti kullanılmaz**.'],
      x: ['✅ 5 **kg’dan** fazla', '✅ Alm., İng., Av., **Prof.**, Maltepe Cad.', '✅ **haz.**: hazırlayan. **çev.**: çeviren. **fiz.**: fizik.', '✅ **No.lu**: noktadan sonra kesme yok.'],
      q: '“kg” kısaltmasına ayrılma eki nasıl getirilir?', a: 'kg’dan (kilogramdan okunuşuna göre)',
      h: 'kg’yi “ka-ge” diye değil “kilogram” diye oku, yani kg’dan. Noktalı kısaltmada kesme yok (No.lu).' },
    { id: '13-sayi', e: '🔢', t: 'Sayıların yazılışı', p: 5,
      s: ['Sayılar **rakamla** da **yazıyla** da yazılabilir. Örneğin kırk yılda bir, on üç gündür, birinci sınıf.',
          '**Saat**, para, ölçü ve istatistik bilgilerinde **rakam** kullanılır.',
          'Ama saat ve dakika metin içinde yazıyla da yazılabilir. Örneğin saat dokuzu beş geçe.',
          'Dört ve daha fazla basamaklı sayılarda bin, milyon ve milyar harfle yazılabilir. Böylece kolay okunur.',
          '**Birden fazla kelimeden oluşan sayılar ayrı yazılır.**'],
      x: ['✅ 10 metre, **120 km**', '✅ Saat **17.30’da** buluşalım.', '✅ **3 milyar 200 bin** kişi', '✅ **üç bin iki yüz**, üç yüz altmış beş'],
      q: 'Birden fazla kelimeden oluşan sayılar nasıl yazılır?', a: 'Ayrı yazılır (üç yüz altmış beş)',
      h: 'Sayılar sosyal mesafeli: “üç yüz” ayrı! Saat, para, ölçü = rakam.' },
    { id: '13-sira', e: '🥇', t: 'Sıra ve üleştirme sayıları', p: 6,
      s: ['**Sıra sayıları** rakamla ya da yazıyla gösterilir.',
          'Sıra sayısı **ek alırsa nokta kullanılmaz**.',
          '**Üleştirme sayıları** rakamla gösterilemez. **Sadece yazıyla** yazılır. Üleştirme, yani paylaştırma demektir.',
          'Bir zorunluluk yoksa **cümle rakamla başlamaz**.'],
      x: ['✅ **2.** sınıf', '✅ **ikinci** sınıf', '✅ **2’nci** sınıf', '❌ 2.’nci sınıf', '✅ Herkese **ikişer** elma. Dokuzar ve onar da böyle yazılır.'],
      q: 'Üleştirme sayıları (ikişer, onar) nasıl yazılır?', a: 'Yalnızca yazıyla, rakamla gösterilemez',
      h: '“ikişer” rakamla yazılamaz (2’şer yanlış). Sıra: 2. ya da 2’nci, ikisi birden değil.' },
    { id: '13-yabanci', e: '🌍', t: 'Yabancı adların yazılışı', p: 6,
      s: ['**Latin harfleri** kullanan dillerdeki özel adlar **özgün biçimiyle** yazılır. Örneğin Shakespeare, Rousseau, New York.',
          'Ama bazı Batı kökenli adlar dilimize **eskiden yerleşti**. Bunlar **Türkçe söylendiği gibi** yazılır.',
          'Yabancı özel adlardan türeyen **akım adları** da Türkçe söylendiği gibi yazılır.',
          '**Latin harfi kullanmayan** dillerden gelen adlar **harf aktarımıyla** yazılır. Örneğin Homeros.',
          'Bu adlardan eskiden yerleşenler ise Türkçe yazılır. Örneğin Herodot ve Sokrat.'],
      x: ['✅ **Shakespeare**: özgün yazım', '✅ **Viyana**, Venedik, Hollanda, Napolyon, Atina: yerleşmiş Türkçe', '✅ **Marksizm**, Dekartçılık, Kalvenizm: akım adları'],
      q: '“Shakespeare” neden özgün biçimiyle yazılır?', a: 'Latin harflerini kullanan bir dildeki özel ad olduğu için',
      h: 'Latin harfli: aynen (Shakespeare). Eski dost: Türkçe (Viyana). Akım: Türkçe (Marksizm).' },
    { id: '13-ayri', e: '↔️', t: 'Ayrı yazılan birleşik kelimeler 1', p: 7,
      s: ['Bazı birleşik fiiller etmek, eylemek, edilmek, olmak ve olunmak ile kurulur.',
          'Bunlarda **ses olayı yoksa** **ayrı** yazılır.',
          'Kelimeler birleşirken **anlam değişmiyorsa** da **ayrı** yazılır.',
          '**Nar çiçeği** gerçekten nar ağacının çiçeğiyse **ayrı** yazılır.',
          'Ama bir **renk** tonuysa **bitişik** yazılır: narçiçeği.'],
      x: ['✅ **dans etmek**, kabul edilmek, yakın olmak', '✅ hamam böceği, **baş ağrısı**, **kuru fasulye**', '✅ ruh bilimi, yarım küre, safra kesesi, kuru yemiş'],
      q: '“Dans etmek, kabul edilmek” neden ayrı yazılır?', a: 'Yardımcı fiille kurulup ses olayı olmadığı için',
      h: 'Ses olayı yok, ayrı (dans etmek). Ses olayı var, bitişik (affetmek: af+etmek, ff).' },
    { id: '13-ayri2', e: '🎨', t: 'Ayrı yazılan birleşik kelimeler 2', p: 7,
      s: ['Bazı birleşik kelimeler -r, -ar, -er, -maz, -mez, -an ve -en ekli sıfat-fiillerle kurulur.',
          'Bunlar sıfat tamlaması yapısındaysa **ayrı** yazılır. Örneğin **çalar saat**, tükenmez kalem.',
          'Ama **kalıplaşanlar bitişik** yazılır. Örneğin **gökdelen**, cankurtaran.',
          '**Renk** adlarıyla kurulanlar ve ton bildirenler **ayrı** yazılır.',
          '**Yer adlarıyla** kurulanlar da **ayrı** yazılır. Örneğin Kuzey Amerika, Güneydoğu Anadolu, Orta Asya.'],
      x: ['✅ yazar kasa, döner sermaye, **çalar saat**, tükenmez kalem, uçan daire', '✅ **gökdelen**, cankurtaran, dalgakıran, basınçölçer, külyutmaz, çokbilmiş', '✅ **portakal rengi**, buz mavisi, açık mavi, koyu kırmızı'],
      q: '“Çalar saat, tükenmez kalem” nasıl yazılır?', a: 'Ayrı',
      h: 'Çalar saat hâlâ saat, ayrı. Gökdelen göğü delmez, bina. Kalıplaştı, bitişik.' },
    { id: '13-bitisik', e: '🔒', t: 'Bitişik yazılan birleşik kelimeler 1', p: 7,
      s: ['Kelimeler birleşince **anlamı değişebilir**. **Yeni bir şey** anlatabilir.',
          'O zaman **bitişik** yazılır.',
          'Bazı kelimeler anlamını korur. Ama **kalıplaştığı** için yine **bitişik** yazılır.'],
      x: ['✅ **narçiçeği**: renk. **suçiçeği**: hastalık. **keçiboynuzu**: bitki.', '✅ **kedigözü**: lamba. **kargaburnu**: alet. **vezirparmağı**: tatlı.', '✅ Kalıplaşanlar: **başkent**, başbakan, başrol, onbaşı, hanımefendi', '✅ Kalıplaşanlar: birtakım, **birkaç**, herhangi, **hiçbir**'],
      q: '“Suçiçeği” neden bitişik yazılır?', a: 'Anlam değişikliğine uğrayıp bir hastalığı ifade ettiği için',
      h: 'Suçiçeği bir çiçek değil, hastalık. Anlam değişti, bitişik. Kedigözü kedi değil, lamba!' },
    { id: '13-bitisik2', e: '🧷', t: 'Bitişik yazılan birleşik kelimeler 2', p: 8,
      s: ['**Ses olayı** varsa bitişik yazılır. Örneğin **nasıl**, yani ne asıl. Ayrıca kaynata, niçin, pazartesi, affetmek.',
          '**Tasvirî fiiller** bitişik yazılır. Bunlar fiil, ünlü ve yardımcı fiille kurulur. Liste ekteki kutudadır.',
          'İkinci kelimesi kalıplaşmış **-dı** ya da -di ile kurulanlar bitişik yazılır. Örneğin **imambayıldı**, mirasyedi.',
          'Alt, üst ve üzeri **somut yer bildirmiyorsa** bitişik yazılır. Örneğin bilinçaltı, akşamüstü.',
          '**Ara yönler** bitişik yazılır. Örneğin güneydoğu, kuzeybatı.',
          'Ev, hane, name, zade ve -zede ile kurulanlar bitişik yazılır. Örneğin **yayınevi**, depremzede.'],
      x: ['✅ affetmek, hissetmek, reddetmek, kaybolmak: ses olayı var.', 'Tasvirî fiil kuruluşu: -a, -e, -ı, -i, -u, -ü ünlüsü ve bilmek, vermek, kalmak, durmak, gelmek, yazmak.', '✅ sevebilmek, **gelivermek**, **bakakalmak**, çıkagelmek, düşeyazmak: tasvirî fiil', '✅ imambayıldı, mirasyedi, papazkaçtı, albastı', '✅ bilinçaltı, gözaltı, **akşamüstü**, gerçeküstü', '✅ yayınevi, dershane, beyanname, dayızade, **depremzede**'],
      q: '“Akşamüstü, bilinçaltı” neden bitişik yazılır?', a: 'Alt/üst sözleri somut yer bildirmediği için',
      h: 'Masanın altı = ayrı (gerçek yer). Bilinçaltı = bitişik (soyut). Ara yön = güneydoğu bitişik; ama “Güneydoğu Anadolu” yer adı.' }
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
13|4|Ek-fiil|“İken” bitişik yazıldığında büyük ünlü uyumu için ne söylenir?|Her iki durumda da büyük ünlü uyumu ihlal edilir|Her iki durumda da son ünlünün kalınlık-inceliğine uyar|Ünlüyle biten kelimelerde uyumu korur; diğerinde bozabilir|Ünsüzle biten kelimelerde uyumu korur; diğerinde bozabilir|uyurken, okuldayken: -ken büyük ünlü uyumuna uymaz.|Her durumda son ünlüye göre -kan veya -ken biçimini alır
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
13|5|Sayılar|Saat ve dakikalar metin içinde nasıl yazılabilir?|Yazıyla da yazılabilir|Yalnız saat rakamla yazılır, dakika yazıyla gösterilemez|Yazıyla yalnızca saat yazılabilir, dakika rakamla verilir|Hem saat hem dakika her metinde Romen rakamıyla yazılır|Örnek: saat dokuzu beş geçe.|Dakika yazıyla yazılır ama saat ancak rakamla verilir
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
13|7|Birleşik kelime|“Nar çiçeği” ne zaman bitişik yazılır?|Bir renk tonunu ifade ettiğinde|Gerçek çiçeği bitkinin bir parçası olarak belirttiğinde|Çiçeğin açma zamanından bahsedildiğinde|Çiçeğin kokusunu anlatan bir tamlama olduğunda|Gerçek çiçekse ayrı, renk tonuysa bitişik (narçiçeği) yazılır.|Bir narın üzerindeki çiçeği işaret ettiğinde
13|7|Birleşik kelime|“Suçiçeği, keçiboynuzu, kedigözü” neden bitişik yazılır?|Anlam değişikliğine uğrayıp yeni bir şey ifade ettikleri için|Ses olayı olduğu için|Yer adı oldukları için|Sıfat-fiille kuruldukları için|Kelimeler anlam değiştirerek birleşmişse bitişik yazılır.
13|7|Birleşik kelime|“Başkent, başbakan, birkaç, hiçbir” neden bitişik yazılır?|Anlamlarını korusalar da kalıplaştıkları için|Anlamları değiştiği için|Ses olayı olduğu için|Yabancı kökenli oldukları için|Bazı kelimeler anlamını korusa da kalıplaştığı için bitişik yazılır.
13|8|Birleşik kelime|“Affetmek, hissetmek, reddetmek” neden bitişik yazılır?|Birleşirken ses olayı yaşandığı için|Anlam değişmediği için|Renk bildirdikleri için|Kalıplaşmış sıfat-fiil oldukları için|af+etmek > affetmek: ses olayı olduğu için bitişik yazılır.
13|8|Birleşik kelime|“Gelivermek, bakakalmak, düşeyazmak” hangi tür fiillerdir ve nasıl yazılır?|Tasvirî fiiller; bitişik|Birleşik fiiller; ayrı|Yardımcı fiiller; ayrı|Ek-fiiller; ayrı|Zarf-fiil ekiyle kurulan tasvirî fiiller bitişik yazılır.
13|8|Birleşik kelime|“İmambayıldı, mirasyedi, papazkaçtı” neden bitişik yazılır?|İkinci kelimesi kalıplaşmış -dı/-di geçmiş zaman ekiyle kurulduğu için|Yer adı oldukları için|Renk bildirdikleri için|Ayrı yazılmaları gerektiği için|-dı/-di ile kurulan birleşik kelimeler bitişik yazılır.
13|8|Birleşik kelime|“Bilinçaltı, akşamüstü, gerçeküstü” neden bitişik yazılır?|Alt, üst, üzeri sözleri somut olarak yer bildirmediği için|Somut yer bildirdikleri için|Renk bildirdikleri için|Kısaltma oldukları için|Somut yer bildirmeyen alt, üst, üzeri sözleriyle kurulanlar bitişik yazılır.
13|8|Birleşik kelime|Aşağıdakilerden hangisi yanlış yazılmıştır?|deprem zede|yayınevi|dershane|beyanname|ev, hane, name, zade ve -zede ile kurulanlar bitişik yazılır: depremzede.
13|8|Birleşik kelime|Ara yönleri belirten kelimeler nasıl yazılır?|Bitişik: güneydoğu, kuzeybatı|Ayrı: güney doğu|Kısa çizgiyle: güney-doğu|Büyük harfle: GüneyDoğu|Ara yönleri belirten kelimeler bitişik yazılır.
`;
