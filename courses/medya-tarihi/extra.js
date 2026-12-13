// Ayrıntı katmanı: ünitelerin ince detaylarını kapatan ek kartlar ve ek sorular.
// Kaynak yine mediaTarihi/MI107_unite1-7.pdf. Soru satırı biçimi content/details.js ile aynıdır:
// ünite | PDF sayfası | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama
// Not: Soru kimlikleri sıra numarasından üretilir; yeni soruları hep SONA ekle.

export const extraCards = {};
const rows = [];
const add = text => rows.push(...text.trim().split('\n').map(r => r.trim()).filter(Boolean));

// ---------------------------------------------------------------- Ünite 1
extraCards[1] = [
  { id: '1-x-tarih', e: '🔭', t: 'Medya tarihi neyi inceler?', p: 3,
    s: ['Medya tarihi **çok geniş** bir alandır. Araştırmanın **bütün alanlarıyla** kesişir.',
        'Toplumların **kendileri ve başkaları** hakkındaki düşüncelerini inceler.',
        'Düşünce biçimlerini ve basının **devletle bağlarını** inceler.',
        'Ekonomiyi de inceler. Çünkü basın aynı zamanda bir **şirkettir**.',
        'Meslek davranışlarını, haberin dolaşım hızını ve **tekniklerin değişimini** de inceler.',
        'Bu görüş **Jeanneney**’e aittir.'],
    q: 'Jeanneney’e göre medya tarihi neden çok geniş bir alandır?', a: 'Araştırmanın bütün alanlarıyla kesişir; düşünceden ekonomiye, teknikten mesleğe pek çok konuyu kapsar',
    h: 'Jeanneney: medya tarihi her alana dokunur: düşünce, devlet, para, teknik, meslek.' },
  { id: '1-x-ikon', e: '⛪', t: 'Kilisede imge', p: 4,
    s: ['Hristiyanlar için resim hem **bilgi verir** hem de **ikna eder**.',
        '**Basileios** MS 330-379 yılları arasında yaşadı. Şöyle dedi:',
        'Hatip sözle ne yapıyorsa **ressam da resimle** din için onu yapmalı.',
        'Bir resmi ya da heykeli **öpmek**, bağlılık göstergesiydi. Bu davranış bugün Katolik ve Ortodokslarda hâlâ görülür.',
        'Bizans’ta kutsal yeri cemaatten **ikonostas** ayırırdı. İkonostas, resimlerle süslü bir bölmedir.',
        '**Katolik kilisesinde** böyle bir ayrım yoktu.'],
    q: 'Basileios ressamlardan ne bekliyordu?', a: 'Hatiplerin sözle yaptığını resimle din için yapmalarını',
    h: 'Basileios: Hatip = söz, Ressam = resim.' },
  { id: '1-x-ag', e: '🧭', t: 'Bilgi açlığı büyüyor', p: 4,
    s: ['**Guy Achard**’a göre Roma’da zamanla **sözün** yerini yazı aldı.',
        'Erken dönemde **papalar** öne çıktı. Batı’yı tanımak istediler. **Gezen keşişleri** vardı.',
        'Sonra **İtalya’daki tüccarlar** öne çıktı. Haberi rakiplerinden önce almak istediler.',
        '13. yüzyıldan sonra **Büyük Keşifler** ve **Rönesans** bilgi isteğini artırdı.',
        'Bu açlık hem ekonomik hem kültüreldi.',
        'Sonunda **Aydınlar Avrupası** doğdu. Onun en ünlü temsilcisi **Erasmus**’tur.'],
    q: '“Aydınlar Avrupası”nın en ünlü temsilcisi kimdir?', a: 'Erasmus',
    h: 'Erasmus = Aydınlar Avrupası.' },
  { id: '1-x-avvisi', e: '🗞️', t: 'Avvisi’den sonra', p: 5,
    s: ['Avvisi örneğini başka kentler de izledi.',
        'Bu kentler **Anvers**, **Frankfurt** ve Lyon’dur.',
        'Haberler **uç uca** eklenirdi.',
        'Yazıcılar onları **100, 200, 300 nüsha**, yani kopya olarak çoğaltırdı.',
        'Bu el yazmaları **15. yüzyılın sonundan** itibaren yayıldı.'],
    q: 'Avvisi örneğini izleyen üç kent hangileridir?', a: 'Anvers, Frankfurt ve Lyon',
    h: 'Avvisi’nin üç takipçisi: A-F-L → Anvers, Frankfurt, Lyon: “Avrupa Fırından Lavaş”.' },
  { id: '1-x-tablet', e: '🪨', t: 'Sümer tabletleri', p: 6,
    s: ['Dil incelemelerine göre Sümer dili **Ural-Altay** dil grubundandır. Türkçe de bu gruptadır.',
        'Yazı **çetele ve liste** tutmak için doğdu. Yani yazı **matematiğin** bir sonucudur.',
        'En eski kil tabletlerde **sözleşme**, alım-satım ve toprak devri yazar.',
        'Vatandaş ürününü **mabede** verirdi. Memurlar her kişi için bir işaret ve malın resmini çizerdi.',
        'Sonra karışıklık çıktı. Bu yüzden işaretleri ve resimleri **şifre gibi bir sisteme** dönüştürdüler.'],
    q: 'En eski Sümer tabletleri çoğunlukla ne içerir?', a: 'Sözleşme, alım-satım ve toprak devri kayıtları',
    h: 'Sümer tableti = tapu ve fatura: sözleşme, alım-satım, toprak devri.' },
  { id: '1-x-yazi', e: '✍️', t: 'Yazının gücü', p: 5,
    s: ['Yazıdan önce bilgi kuşaktan kuşağa **sözle** aktarılırdı.',
        'Yazının **koruyucu bir özelliği** vardır.',
        'Aynı bilgi tekrar tekrar üretilmez. Eski bilginin **üzerine yenisi** eklenir.',
        'Yer değiştiren kavimler de önemliydi. Onlar kültürün ve medeniyetin **itici gücü** oldu.'],
    q: 'Yazının koruyucu özelliği ne sağlar?', a: 'Eski bilgi, beceri ve tecrübelerin üzerine yenilerinin eklenmesini',
    h: 'Yazı = merdiven: eski bilginin üstüne yeni basamak.' },
];
add(`
1|3|Medyanın tanımı|Notta medya tanımı hangi yazarlara dayandırılır?|Barbier ve Lavenir|Briggs ve Burke|Crowley ve Heyer|Erasmus ve Seneca|Medyanın üç işlevli tanımı Barbier ve Lavenir'den (2001) alınmıştır.
1|3|Medyanın tanımı|Telefondan önce toplumsallığın ve siyasi eylemin örgütlendiği öncelikli medya hangisidir?|Sözlü ilişki|Telgraf|Gazete|Posta güvercini|Notta sözlü ilişki, telefonun icadından önce de öncelikli medya olarak anılır.
1|3|Medya tarihi|Jeanneney'e göre medya tarihi neden çok geniş bir alandır?|Araştırmanın bütün alanlarıyla kesişir|Öncelikle yayıncılık tekniği ve mühendislikle ilgilenir|Kuruluş tarihleri ile tiraj bilgilerini esas alır|Konusunu yalnızca modern basın kurumlarıyla sınırlar|Medya tarihi düşünceden ekonomiye, meslekten tekniğe pek çok alanı kapsar.|Dönemleri kitle araçlarının ortaya çıkışına göre kesin ayırır
1|3|Bizans|Bizans İmparatoru ateş ve fener hattını hangi devletle olan sınırına kurdurdu?|Abbasiler|Persler|İnkalar|Venedik|9. yüzyılda Bizans, Abbasi sınırından gelecek uyarıyı başkente hızla ulaştırmak istedi.
1|3|Bizans|Hava kapalı değilse Bizans'ın sınır uyarısı başkente ne kadar sürede ulaşırdı?|Yaklaşık bir saatte|On günde|Bir haftada|Bir ayda|Ateş ve fener hattı uyarıyı bir saat içinde başkente taşıyordu.
1|4|İmgeler|Basileios'a göre ressamlar din için ne yapmalıydı?|Hatiplerin sözle yaptığını resimle yapmalı|Kutsal konuları yalnız metinleri çoğaltarak aktarmalı|Sözlü din anlatımını saray kayıtlarına geçirmeli|Dinî görselleri yalnız mühürlerde ve süslemede kullanmalı|Basileios (MS 330-379) resmi, hitabet gibi bir ikna aracı olarak görür.|Resim yerine yazılı vaaz nüshaları dağıtmalı
1|4|İmgeler|Bir resmi ya da heykeli öpmek neyi ifade etmenin yaygın yoluydu?|Bağlılığı|Öfkeyi|Satın almayı|Vedalaşmayı|Not, imgelerin dokunma duyusuna seslenen yönünü bu örnekle anlatır.
1|4|İmgeler|Bizans kiliselerinde kutsal yeri cemaatin bulunduğu kısımdan ne ayırırdı?|İkonostas|Agora|Forum|Avlu|Bizans ikonları ikonostaslarda sergilenirdi. Katolik kilisesinde böyle bir ayrım yoktu.
1|4|İmgeler|İran'da 14. yüzyıldan itibaren resimli el yazmalarında ne görülmeye başladı?|İnsan, kuş ve hayvan figürleri|Yalnız haritalar|Basılı harfler|Fotoğraflar|Dinsel sanattaki yasağa rağmen el yazmalarında insan figürleri bolca yer aldı.
1|4|Maraton|Maraton koşucusu Atina'ya hangi zaferin haberini taşıdı?|Yunanlıların Perslere karşı zaferi|Roma'nın Kartaca zaferi|Haçlıların Kudüs zaferi|İspanyolların İnka zaferi|MÖ 490'da Yunanlılar Perslere karşı kazandı. Haberci 42,195 km koştu.
1|4|İnkalar|İnka koşucuları saatte ortalama kaç km hızla ilerlerdi?|10 km|25 km|80 km|2 km|Koşucular konaktan konağa saatte ortalama 10 km hızla gidiyordu.
1|4|İnkalar|İnka yolunda 2400 km kaç günde aşılırdı?|10 günde|2 günde|30 günde|90 günde|Mesaj ağızdan ağza koşucularla aktarılır ve 10 günde imparatorluğu boydan boya geçerdi.
1|4|Ulaşım|Hecin devesi çölde günde yaklaşık kaç km gidebilir?|80 km|10 km|25 km|400 km|Notta at saatte yaklaşık 25 km, hecin devesi günde 80 km olarak verilir.
1|4|Ulaşım|At bir koşucuya göre ne kadar hızlıdır?|Yaklaşık iki kat|Yarı hızda|On kat|Aynı hızda|At, koşucudan iki kat hızlı koşabilir ve saatte 25 km'ye çıkabilir.
1|4|Roma|Guy Achard'a göre Roma'da iletişim nasıl değişti?|Sözün egemenliğinden yazınınkine geçildi|Yazıdan söze geri dönüldü|Haberleşme tamamen durdu|Güvercinler yasaklandı|Krallıktan imparatorluğa giden süreçte özel yazışmalar binleri aştı.
1|4|Papalar|Papalar haber ağında neden erken bir rol oynadı?|Batı'yı bilmek istediler ve gezen keşişleri vardı|Matbaaları vardı|Telgraf hatları kurdular|Gazete çıkarıyorlardı|Papalar bilgi istedi; Hristiyan dünyasını gezen keşişler de bilgi taşıdı.
1|5|Bilgilenme|13. yüzyıldan itibaren evrensel bilgilenmeyi ne teşvik etti?|Büyük Keşifler ve Rönesans|Sanayi Devrimi|Radyo yayınları|Tanzimat Fermanı|Haber açlığı hem ekonomik hem kültürel olarak iki yönlüydü.
1|5|Bilgilenme|"Aydınlar Avrupası"nın en ünlü temsilcisi kimdir?|Erasmus|Leibniz|Seneca|Giotto|Not, bu bilgi açlığının sonucunda Erasmus'un temsil ettiği Aydınlar Avrupası'nın doğduğunu söyler.
1|5|El yazması haberler|Venedik'teki avvisi örneğini izleyen kentlerden biri hangisidir?|Anvers|Quito|Bağdat|Cuzco|Anvers, Frankfurt ve Lyon da avvisi örneğini izledi.
1|5|Roma|Seneca'ya göre en zengin Romalılar neden köle bulundururdu?|Fiyat listelerini ve söylentileri toplamak için|Gazete basmak için|Güvercin yetiştirmek için|Tapınak yapmak için|Bu bilgiler kârlı işler yapmalarını ve siyasette doğru tavır almalarını sağlıyordu.
1|5|Yazı|Yazının koruyucu özelliği neyi sağlar?|Eski bilginin üzerine yenisinin eklenmesini|Aynı bilginin tekrar tekrar üretilmesini|Bilginin unutulmasını|Sözlü kültürün güçlenmesini|Yazı, aynı bilgi ve tecrübenin yeniden üretilmesini önler.
1|5|Sümerler|Filolojik incelemelere göre Sümer dili hangi dil grubuna mensuptur?|Ural-Altay|Hint-Avrupa|Sami|Çin-Tibet|Sümer tabletleri üzerindeki incelemeler dilin Türkçe gibi Ural-Altay grubundan olduğunu gösterir.
1|6|Sümerler|En eski Sümer kil tabletleri çoğunlukla ne içerir?|Sözleşme, alım-satım ve toprak devri|Şiir ve destan|Dua ve ilahi|Harita ve gök cetveli|Tabletler dünyevi ve faydacı bir anlayışı yansıtır.
1|6|Sümerler|Sümerlerde vatandaşlar ürünlerini nereye teslim ederdi?|Mabede|Agoraya|Sarayın kütüphanesine|Limana|Mabet memurları ürünleri toplar ve ailelerin ihtiyacına göre paylaştırırdı.
1|6|Yayılma|Notta en eski Çin yazısı örneği yaklaşık hangi tarihe konur?|MÖ 1200|MÖ 3100|MÖ 600|MÖ 2500|Mısır 3100, İndüs 2500, Girit 1900, Çin 1200, Orta Amerika 600.
1|6|Yayılma|Basım fikrinin Çin'den Avrupa'ya ulaşması yaklaşık ne kadar sürdü?|600-700 yıl|10 yıl|50 yıl|3000 yıl|Kâğıt fikrinin ulaşması ise bundan da uzun sürdü.
1|6|Matbaa öncesi|Matbaadan önceki iki yüzyılda gelişen görsel sanat hangisidir?|Portre sanatı|Fotoğrafçılık|Sinema|Minyatür baskı|Dante ve Giotto bu dönemin örnek sanatçılarıdır.
1|7|Uyarlama|Atatürk Latin harflerinde "ü" sesini nasıl elde etti?|"u" harfinin üzerine nokta koydurarak|Yeni bir harf çizdirerek|Arap harfini koruyarak|"y" harfini kullanarak|Yazı yeni bir dile geçerken orijinalde olmayan sesler için değişiklik yapılır.
`);

// ---------------------------------------------------------------- Ünite 2
extraCards[2] = [
  { id: '2-x-cin', e: '🧻', t: 'Çin’in kâğıt mirası', p: 3,
    s: ['Kâğıt yapımı Çin’den **tamamen gelişmiş bir sanat** olarak çıktı.',
        'Çin’de ilk yüzyıllarda paçavra, kenevir ve **selülozdan** kâğıt yapıldı.',
        'Renkli kâğıt ve ambalaj kâğıdı da vardı. Hatta **bebek bezi** ve tuvalet kâğıdı bile yapıldı.',
        '19. yüzyılda Çin Batı’ya iki kâğıt tanıttı: **Çin kâğıdı** ve **ezilmiş kâğıt**.',
        'Çin kâğıdına India paper, ezilmiş kâğıda **papier mâché** denir.',
        'Araplar 13. yüzyılda İspanyollara ve İtalyanlara teknik öğretti. Bu teknik, 8. yüzyılda öğrendiklerinin **neredeyse aynısıydı**.'],
    q: '19. yüzyılda Çin’in Batı’ya tanıttığı iki kâğıt türü hangisidir?', a: 'Çin kâğıdı (India paper) ve ezilmiş kâğıt (papier mâché)',
    h: 'India paper aslında Çin’in. Papier mâché = ezilmiş kâğıt.' },
  { id: '2-x-dil', e: '🖌️', t: 'Fırça dili değiştirdi', p: 3,
    s: ['Yazı fırçası gelince yazı malzemesi değişti. Bu değişim **dilde iki iz** bıraktı.',
        'Birinci iz: “Bölüm” anlamındaki kelime artık **“tomar”** anlamında kullanıldı.',
        'İkinci iz: **“Bambu ve tahta”** sözü **“bambu ipek”** oldu.',
        '**Han** döneminde gerçek ipeğe yazıldı. **Çin Seddindeki** bir kulede ipek mektuplar kâğıtla birlikte bulundu.',
        '**Lao Kan**’a göre Bergman’ın bulduğu **78 tahta el yazmasının** çoğu Yung-yüan dönemine aittir.',
        'Bu dönem MS 89-105 yılları arasıdır.'],
    q: 'Yazı fırçasından sonra “bambu ve tahta” sözü neye dönüştü?', a: '“Bambu ipek”e',
    h: 'Fırça geldi: tahta gitti, ipek geldi.' },
  { id: '2-x-sablon', e: '🪡', t: 'Şablon ve toz serpme', p: 4,
    s: ['**Budist manastırları** şablon baskıyı çok sevdi.',
        'Önce resim **fırçayla** çizilirdi. Sonra ana hatlar **iğne delikleriyle** çıkarılırdı.',
        'Deliklerin üstüne **toz serpilirdi**.',
        'Bulunan şablonlarda büyük **Buda başları** vardır.',
        'Şablon resimler kâğıtta, ipekte ve sıvalı duvarlarda bulundu.',
        'Bu yöntem bugünkü **el işi desen aktarmaya** benzer.'],
    q: 'Şablon baskıda ana hatlar nasıl çıkarılırdı?', a: 'İğne delikleriyle; sonra üzerine toz serpilirdi',
    h: 'Şablon: iğne deliği + toz serp = desen çıkar.' },
  { id: '2-x-kalip', e: '🀄', t: 'Kalıp baskı ve kavram-yazı', p: 5,
    s: ['Ksilografi Çin’de **9. ve 10. yüzyılda** kâğıda uygulandı.',
        'Bu teknik daha önce **kumaşa** baskıda kullanılmıştı. Mısır’da 4. yüzyılda, Avrupa’da 12-13. yüzyılda kullanıldı.',
        'Çin ve Japonya’da **7. yüzyıldan** beri **kalıp baskı** vardı. Bir oyma kalıp tek bir sayfa basardı.',
        'Bu yöntem **binlerce kavram-yazı** kullanan kültürlere uygundu. 20-30 harfli alfabelere uygun değildi.',
        'Bu yüzden Çin’in 11. yüzyıldaki devingen harfi büyük bir sonuç doğurmadı.',
        '**Henri-Jean Martin**’e göre Korelilerin makinesi Gutenberg’inkine şüphe uyandıracak kadar benzer.'],
    q: 'Kalıp baskı neden Çin için uygundu?', a: 'Çince binlerce kavram-yazı (ideogram) kullanır; 20-30 harfli bir alfabe değildir',
    h: 'Çok işaret = kalıp. Az harf = devingen harf.' },
  { id: '2-x-bosserti', e: '🎓', t: 'Bosserti ve Uygur tarihi', p: 5,
    s: ['Pi-Şeng bilgisini **Prof. Helmut Bosserti** verir.',
        'Bosserti bir bildiri sundu. Adı **Tabı Sanatının Keşfi** idi. Tabı, yani baskı demektir.',
        'Bu bildiri **II. Türk Tarih Kongresi**’nde sunuldu.',
        'Uygur buluntuları Kan-Su’daki **Tun-huang** mağarasındadır. 20. yüzyılın başında bulundular.',
        'Uygur metinleri **868’den önceye** gitmez. O sırada Çin’de baskı zaten gelişmişti.',
        '14. yüzyılda **Hollanda**’da da klişe baskının güzel örnekleri yapıldı.'],
    q: 'Pi-Şeng’in metal harflerini anlatan “Tabı Sanatının Keşfi” bildirisi kime aittir?', a: 'Prof. Helmut Bosserti (II. Türk Tarih Kongresi)',
    h: 'Bosserti, II. Türk Tarih Kongresi’nde Uygur baskısını anlattı.' },
  { id: '2-x-gutilk', e: '🔤', t: 'Gutenberg’in ilk adımları', p: 6,
    s: ['Gutenberg **Strasburg**’da öğrenciler için kısa bir **Latince dilbilgisi** kitabı bastı.',
        'Bunu kalıp tekniğiyle yaptı. Ama bu teknik **zahmetli ve pahalıydı**. Bu yüzden daha kolay bir yol aradı.',
        'İlk kitabını **1444-1447** arasında bastığı sanılır.',
        'Bu işe **30 yıl** emek verdi. Ama bundan **fazla bir şey kazanamadı**.',
        '**1456**’dan sonra matbaa, kitap çoğaltmanın **zorunlu aracı** oldu.',
        '1454-55 Indulgence’leri **İstanbul’un alınmasından** sonra Türklere karşı **savaş çağrısı** yapıyordu.'],
    q: '1454-1455 Indulgence’lerinin içeriği neydi?', a: 'İstanbul’un alınması üzerine Türklere karşı savaş çağrısı',
    h: 'Gutenberg’in ilk işleri arasında İstanbul’un fethine karşı savaş çağrısı var.' },
  { id: '2-x-kentler', e: '🗺️', t: 'Matbaa kentten kente', p: 7,
    s: ['Matbaa şu sırayla geldi: **Basel** 1466, **Roma** 1467, Paris ve Pilsen 1468, Venedik 1469.',
        'Leuven, Valensiya, Krakov ve Buda’ya **1473**’te geldi.',
        'Westminster’e **1476**’da, Prag’a **1477**’de geldi.',
        'Kitap sayısı hesaplanırken her baskıda ortalama **500 kopya** basıldığı varsayılır.',
        'Avrupa’nın nüfusu o sırada **100 milyondu**.'],
    q: 'Baskı makinesi Venedik’e hangi yıldan önce gelmişti?', a: '1469',
    h: 'Basel 66, Roma 67, Paris 68, Venedik 69: sırayla bir yıl.' },
  { id: '2-x-dogu', e: '🎎', t: 'Doğu’da baskının yeni yüzü', p: 7,
    s: ['Batı’dan **silindir baskı makineleri** **Şanghay**’a geldi. Bu yüzden matbaa kapitalizmi değişti.',
        'Çin kitabı **bir buçuk kuşakta** blok baskıdan **tipo baskıya** geçti.',
        '18. yüzyılda Japonya’da **reklam posterleri** basıldı. Aktörlerin, çay evlerinin ve **sake** markalarının posterleri vardı.',
        'Rusya’ya ilk makineyi 1564’te **Polonya’da okumuş bir Beyaz Rus** getirdi.',
        '**Büyük Petro** 1686-1725 yılları arasında hüküm sürdü.',
        'Petro 1711’de Petersburg’da, **1719**’da Senato’da, 1721’de Deniz Harp Okulunda matbaa kurdu.'],
    q: 'Büyük Petro’nun matbaa yerleri neyi gösteriyordu?', a: 'Rusları eğitimle modern bilime, teknolojiye ve özellikle askerî teknolojiye alıştırmak istediğini',
    h: 'Petro: Ruslar matbaayla askerî teknolojiyi öğrensin.' },
];
add(`
2|3|Yazı malzemeleri|Notta kâğıttan önce yazı için kullanılan malzemelerden biri hangisidir?|Balmumu levha|Plastik|Cam elyafı|Alüminyum|Balmumu levha, yaprak, bronz, ipek, kil tablet, taş, kemik, deri ve papirüs sayılır.
2|3|Kâğıdın yayılışı|Kâğıt İspanya'ya hangi yüzyılda girdi?|11. yüzyıl|8. yüzyıl|14. yüzyıl|17. yüzyıl|Mağribiler yoluyla 11. yüzyılda İspanya'ya, 12. yüzyılda Sicilya üzerinden İtalya'ya girdi.
2|3|Kâğıdın yayılışı|Kâğıt İtalya'ya hangi yoldan girdi?|Sicilya üzerinden|Rusya üzerinden|İngiltere üzerinden|Japonya üzerinden|Kâğıt 12. yüzyılda Sicilya üzerinden İtalya'ya geldi ve 14. yüzyılda tüm Avrupa'ya yayıldı.
2|3|Papirüs|Papirüs ilk kez yaklaşık hangi tarihte kullanılmaya başlandı?|MÖ 3300'ler|MS 105|MÖ 490|MS 868|Papirüs Eski Mısır'da MÖ 3300'lerde ortaya çıktı.
2|3|Papirüs|Papirüs hangi yüzyıla kadar en kullanışlı yazı malzemesi oldu?|MS 11. yüzyıl|MÖ 5. yüzyıl|MS 18. yüzyıl|MS 1. yüzyıl|Papirüs Akdeniz'e yayıldı ve MS 11. yüzyıla kadar öne çıktı.
2|3|Kâğıt|19. yüzyılda Çin'in Batı'ya tanıttığı kâğıt türlerinden biri hangisidir?|Ezilmiş kâğıt (papier mâché)|Parşömen|Papirüs|Kil tablet|Çin, India paper ve papier mâché'yi 19. yüzyılda Batı'ya tanıttı.
2|3|Yazı fırçası|Tüy yazı fırçası kimin döneminde icat edildi?|General Meng T'ien|Ts'ai Lun|Mo Ti|I-ching|Fırça MÖ 3. yüzyılda General Meng T'ien döneminde icat edildi.
2|3|Yazı fırçası|Yazı fırçasından sonra "bölüm" anlamındaki sözcük hangi anlamda kullanıldı?|Tomar|Kitap kabı|Mühür|Kalem|Dildeki bu değişim yazı malzemesinin dönüştüğünü gösterir.
2|3|Bambu ve ipek|Kitaplarını el arabasında taşıyan filozof kimdir?|Mo Ti|Konfüçyüs|Lao Kan|Pi-Şeng|Bambu çok ağır olduğu için Mo Ti kitaplarını el arabasında taşıyordu.
2|3|Kâğıdın icadı|Bergman'ın bulduğu kâğıdı yorumlayan Lao Kan, tahta el yazmalarını hangi döneme tarihler?|Yung-yüan dönemi (MS 89-105)|T'ang dönemi|Ming Huang dönemi|Han'ın son dönemi|Lao Kan, 78 tahta el yazmasının çoğunu Yung-yüan döneminin 5-7. yıllarına tarihler.
2|3|Kâğıdın icadı|Folke Bergman en eski kâğıdı hangi yıl ve nerede buldu?|1931, Türkistan|1871, Mısır|1455, Mainz|1564, Moskova|İsveçli arkeolog Bergman bu buluntuyla MS 105 kabulünü sorgulattı.
2|4|T'ang hanedanı|T'ai Tsung döneminde başkentteki kütüphanede yaklaşık kaç tomar vardı?|54.000|500|13 milyon|2.000|T'ai Tsung (627-649) döneminde 54.000 tomarlık bir kütüphane kuruldu.
2|4|T'ang hanedanı|Hanlin Akademisi kimin döneminde kuruldu?|Ming Huang|T'ai Tsung|Büyük Petro|Meng T'ien|Ming Huang (712-756) dönemi Çin'in altın çağının zirvesidir.
2|4|Blok baskı|Blok baskıya dair belirtilen en eski tarih hangisidir?|770, Japonya|868, Çin|1041, Çin|1455, Mainz|En eski basılı kitap ise 868'de Çin'dedir.
2|4|Şablon baskı|Budist manastırlarında şablonlarda ana hatlar nasıl çıkarılırdı?|İğne delikleriyle|Kurşun dökerek|Ateşle yakarak|Mühür bastırarak|Fırçayla çizilen Buda kafalarının hatları iğneyle delinir, üzerine toz serpilirdi.
2|4|Ovmalı kopya|Taştan çıkarılan ovmalı kopyalar esas olarak kimlerin basımcılığa attığı adımdı?|Konfüçyüsçülerin|Uygurların|Mağriplilerin|Alman matbaacıların|Tun-huang buluntuları Budistlerin de bu aracı kullandığını gösterir.
2|5|Ksilografi|Ksilografi tekniği kumaş üzerine ilk olarak nerede kullanılmıştı?|4. yüzyılda Mısır'da|11. yüzyılda Kore'de|19. yüzyılda Şanghay'da|15. yüzyılda Mainz'da|Teknik kâğıttan önce kumaş baskısında kullanıldı: Mısır'da 4., Avrupa'da 12-13. yüzyılda.
2|5|Pi-Şeng|Pi-Şeng'in metal harflerini anlatan bildiriyi kim sundu?|Helmut Bosserti|Henri-Jean Martin|Benedict Anderson|Folke Bergman|Bosserti bu bilgiyi II. Türk Tarih Kongresi'ndeki "Tabı Sanatının Keşfi" bildirisinde verir.
2|5|Uygurlar|Uygurların tekniği Çinlilerden aldığını gösteren ipucu hangisidir?|Sayfa numaralarının Çince olması|Kâğıdı icat etmeleri|Latin harfi kullanmaları|Metal harf dökmeleri|Uygur metinleri el yazmasıdır ve tarihleri 868'den önceye gitmez.
2|5|Koreliler|Korelilerin devingen tip makinesini "Gutenberg'inkine kuşku uyandıracak kadar benzer" bulan kimdir?|Henri-Jean Martin|Helmut Bosserti|Guy Achard|Lao Kan|Koreliler bu makineyi 15. yüzyıl başında buldu.
2|6|Gutenberg|Papa IV. Sixtus'un doktoruna göre Gutenberg ve Fust Mainz'da günde kaç sayfa basıyordu?|300|30|3000|42|Bu not, Gutenberg'in adının öne çıkmasını sağlayan kanıtlardan biridir.
2|6|Gutenberg|Sorbon'daki İncil notunda Gutenberg hangi Latince adla geçer?|Bonemontanus|Coster|Schöffer|Fust|Profesör, Latince geleneğine uyarak Gutenberg adını Bonemontanus yaptı.
2|6|Gutenberg|Gutenberg Strasburg'da kalıp tekniğiyle ne bastı?|Latince bir dilbilgisi kitabı|42 satırlı İncil|Bir gazete|Bir harita|Kısa Latince dilbilgisi, ilk ve ortaokul öğrencileri içindi.
2|6|Gutenberg|1454-1455 yıllarında basılan Indulgence'ler ne içeriyordu?|Türklere karşı savaş çağrısı|Bir sözlük|Ticaret fiyatları|Yeni bir alfabe|İstanbul'un alınması üzerine basılan bu belgeler matbaanın ilk ürünlerindendir.
2|6|Gutenberg|Gutenberg'in matbaasını kaybetmesine ne yol açtı?|Fust ve Schöffer'in alacak davalarını kazanması|Bir yangın|Papa'nın yasağı|Kâğıt bulamaması|Gutenberg 1468'deki ölümüne kadar matbaasız kaldı.
2|6|Gutenberg|1500'lere kadar basılan kitap sayısı notta kaç olarak verilir?|40.000|400|4 milyon|4.000|Mainzli ustalar yeni teknolojiyi bütün Avrupa'ya yaydı.
2|7|Matbaanın yayılması|1500 yılına kadar en çok baskı yeri hangi ülkedeydi?|İtalya (80)|Almanya (52)|Fransa (43)|İngiltere|250'den fazla yerin 80'i İtalya'da, 52'si Almanya'da, 43'ü Fransa'daydı.
2|7|Matbaanın yayılması|1500'de 181 matbaa atölyesi bulunan şehir hangisidir?|Paris|Venedik|Mainz|Prag|Venedik ise yaklaşık 2 milyon kitapla öne çıkıyordu.
2|7|Matbaanın yayılması|Baskı makinesi Westminster'a hangi yıldan önce gelmişti?|1476|1466|1500|1711|Basel 1466, Roma 1467, Paris 1468, Venedik 1469, Westminster 1476, Prag 1477.
2|7|Matbaa kapitalizmi|Çin kitap üretimi hangi gelişmeyle blok baskıdan tipo baskıya geçti?|Silindir baskı makinelerinin Şanghay'a girmesiyle|Kâğıdın icadıyla|Pi-Şeng'in harfleriyle|Radyonun gelişiyle|Bu geçiş bir buçuk nesil içinde gerçekleşti.
2|7|Rusya|Büyük Petro Petersburg'da ilk matbaayı hangi yıl kurdu?|1711|1564|1719|1468|Bunu 1719 Senato Matbaaları ve 1721 Deniz Harp Okulu Matbaası izledi.
`);

// ---------------------------------------------------------------- Ünite 3
extraCards[3] = [
  { id: '3-x-musevi', e: '🕎', t: 'Musevi matbaalarının izi', p: 3,
    s: ['Avrupa’da **engizisyon** Yahudilere baskı yaptı. Engizisyon, yani kilisenin sert mahkemesidir.',
        'Bu yüzden Yahudiler 1492’den sonra kalabalık gruplar hâlinde Osmanlı’ya geldi.',
        'İstanbul dışında **Selanik**, Edirne ve İzmir’de de matbaa kurdular.',
        'Bastıkları kitapların çoğu bugün **British Museum** ve **Bibliothèque Nationale**’dedir.',
        'Kitapların çoğu dini kitaptı. Ama tarih, gramer ve sosyoloji kitapları da vardı.'],
    q: 'Musevilerin bastığı kitapların çoğu bugün nerededir?', a: 'British Museum ve Bibliothèque Nationale’de',
    h: 'Musevi matbaa izleri: British Museum ve Bibliothèque Nationale (Londra-Paris).' },
  { id: '3-x-ermeni', e: '⛪', t: 'Ermeni, Rum ve Cizvit ayrıntıları', p: 3,
    s: ['Abgar matbaayı patrik **Sebasti Mikâel**’in yardımıyla kurdu.',
        'Ermeniler **Chteémaran Bidani Kideliatz** dergisini ve **Archalouis Araradian** gazetesini çıkardı.',
        'Ermeni kitapları çoğunlukla dinîydi. Tarih, coğrafya ve astroloji kitapları da vardı. **Siyasete karışınca** çoğu kapatıldı.',
        'Metaksas’ın ilk basılan eseri **Museviler aleyhine bir risale** idi.',
        'Rumlar matbaayı **19. yüzyılda** yeniden canlandırdı.',
        '**Cizvitler** ilk Türk matbaasından 25 yıl önce başladı. Sık kapatılsalar da **yüzyıl boyunca** sürdüler.'],
    q: 'Rum matbaasında basılan ilk eser hangisidir?', a: 'Metaksas’ın “Museviler aleyhine bir risale” adlı yapıtı',
    h: 'Metaksas’ın risalesi Musevilere karşıydı: Rum matbaası tartışma çıkardı.' },
  { id: '3-x-gerekce', e: '📋', t: 'Müteferrika’nın öteki gerekçeleri', p: 4,
    s: ['Başka kayıp örnekleri de verdi. **İsrailoğulları** kutsal kitaplarını saklamadı. Hristiyanlar **Endülüs**’te kitap yaktı.',
        'Kitap basılırsa yazar **para kazanır**. İslam dünyasında da tanınır.',
        'Osmanlı, **cihat** hizmetine kitap basmayı da ekleyebilir.',
        'Doğru basılan kitaplar öteki İslam ülkelerine satılır. Böylece **gelir** getirir.',
        'Müteferrika izin almak için **1726**’da Damat İbrahim Paşa’ya **dilekçe** verdi.'],
    q: 'Müteferrika’ya göre kitap basmak yazara ne kazandırır?', a: 'Maddi yarar ve İslam dünyasında tanınma',
    h: 'Müteferrika’nın gizli gerekçeleri: para kazanmak + İslam dünyasında ün.' },
  { id: '3-x-kitap', e: '📈', t: 'Kitap patlaması', p: 5,
    s: ['1500’e kadar yaklaşık 50 yılda **300 kentte** **1700’den fazla** matbaa kuruldu.',
        '20. yüzyılın başında kitap sayısı **5 milyondu**. Sadece 1982-1986 arasında **3.935.500** kitap basıldı.',
        '**Berlin Kraliyet Kütüphanesi** 1786’da **80.000** kitaba ulaştı.',
        'Kitaplar çeşitlendi: Minyatür kitaplar, büyük boy kitaplar, ipek ciltliler, karton kapaklılar ve nadir baskılar çıktı.',
        'Yayında ilk sıralarda **ABD**, Rusya, Japonya, İngiltere, Almanya ve Fransa vardır.',
        'E-kitap çıktı. Ama basılı kitap hâlâ sürüyor.'],
    q: '1500 yılına kadar Avrupa’da kaç kentte kaç matbaa vardı?', a: '300 kentte 1700’den fazla matbaa',
    h: '300 kent, 1700 matbaa: “3 ve 17”.' },
  { id: '3-x-once', e: '✉️', t: 'Basımevinden önce bizde', p: 6,
    s: ['**Mektup** sadece **alıcısına** haber verir. Herkese ulaşmaz.',
        '**El yazması kitap** yavaş üretilir ve çok **pahalıdır**. Sadece çok zenginlerde bulunur.',
        'Basımevi ise binlerce kopyayı **ucuza** herkese ulaştırır.',
        'Böylece **sade vatandaş** ve **burjuva** sınıfı ortaya çıkar.',
        'Avrupa’yı 5-14. yüzyıllar arasındaki **Orta Çağ**’dan basımevi kurtardı.',
        'Osmanlı düzeni ise halkı bilinçlendirmeye gerek duymuyordu. Azınlıklar da **hiç gazete** çıkarmadı.'],
    q: 'Basımevinden önce mektubun haber taşımadaki sınırı neydi?', a: 'Sadece alıcısını haberdar ederdi, isteyen herkese ulaşmazdı',
    h: 'Matbaadan önce haber mektupla: sadece alıcı duyardı.' },
  { id: '3-x-sonra', e: '⏳', t: 'Bir yüzyıl daha beklemek', p: 7,
    s: ['Bazı Avrupalı tarihçiler Müteferrika’nın girişimine **İslam dünyasının Rönesansının başlangıcı** der.',
        'Patrona Halil isyanı **sadrazamı öldürttü** ve **padişahı tahttan indirdi**.',
        'Ama basımevine **dokunmadı**.',
        'Müteferrika reformcu kitabını **yeni sultana** sundu.',
        'Ama **okuyan kişi azdı**. Haber yayıncılığı da başlamadı.',
        'Bu yüzden basılı ürünlerin yayılması için **bir yüzyıl daha** beklendi.'],
    q: 'Matbaa kurulduktan sonra basılı ürünler neden bir yüzyıl daha yaygınlaşmadı?', a: 'Okur kitlesi sınırlıydı ve haber yayıncılığına girilemedi',
    h: 'Matbaa geldi ama okur az. Bu yüzden gazete için bir yüzyıl daha beklendi.' },
];
add(`
3|3|Musevi matbaaları|Museviler İstanbul dışında hangi şehirde de matbaa kurdu?|Selanik|Paris|Mainz|Viyana|Museviler İstanbul'dan başka Selanik, Edirne ve İzmir'de de matbaa kurdu.
3|3|Musevi matbaaları|Musevilerin bastığı kitapların çoğu bugün nerede bulunur?|British Museum ve Bibliothèque Nationale|Topkapı Sarayı|Hofbibliothek|Sorbon Üniversitesi|Bu kitapların çoğu din konuludur; tarih, gramer ve sosyoloji kitapları da vardır.
3|3|Musevi matbaaları|Musevileri 1492'den itibaren Osmanlı'ya göçe zorlayan neydi?|Avrupa'daki baskı ve engizisyon|Bir salgın hastalık|Matbaa yasağı|Kâğıt kıtlığı|Engizisyonun katliama dönüşmesiyle Yahudiler kitleler hâlinde geldi.
3|3|Ermeni matbaaları|Abgar matbaayı kimin yardımıyla kurdu?|Patrik Sebasti Mikâel|Nikodemos Metaksas|İbrahim Müteferrika|Said Mehmed Efendi|İlk Ermeni matbaacısı Abgar, İstanbul'daki matbaayı 1565'te patriğin yardımıyla kurdu.
3|3|Ermeni matbaaları|Kalan Ermeni matbaaları hangi olayla ortadan kalktı?|1728 yangını|Patrona Halil isyanı|Karlofça Antlaşması|Engizisyon|Siyasete karışan Ermeni matbaalarının çoğu kapatıldı, kalanlar 1728 yangınında yok oldu.
3|3|Ermeni matbaaları|Archalouis Araradian ne tür bir yayındır?|Günlük gazete|Sözlük|Tıp kitabı|Gramer kitabı|Ermeni matbaaları kitapların dışında gazete ve dergi de bastı.
3|3|Rum matbaaları|Metaksas'ın matbaasında ilk basılan eser hangisidir?|Museviler aleyhine bir risale|Tarih-i Peçevi|Vesiletü't-Tıbaa|42 Satırlı İncil|Rum matbaası 1627'de Londra'dan alınan aletlerle kuruldu.
3|3|Cizvitler|Cizvitler yayıncılığa hangi yıl başladı?|1703|1493|1627|1729|Cizvitler ilk Türk matbaasından 25 yıl önce başladı; matbaaları dinî propaganda yüzünden sık kapatıldı.
3|3|Yurt dışında basılanlar|İbn Sina'nın el-Kanun fi't-Tıb adlı eseri hangi yıl basıldı?|1593|1728|1494|1680|1728'den önce Türkçe ve Arapça kitaplar Türkiye dışında basılıyordu.
3|4|Lale Devri|Lale Devri'nin padişahı kimdir?|III. Ahmed|III. Murat|II. Mahmud|Abdülaziz|III. Ahmed ve sadrazamı Nevşehirli Damat İbrahim Paşa dönemi 1718-1730'dur.
3|4|Lale Devri|Osmanlı'nın Batı'yı tanımak istemesi hangi antlaşmadan sonra belirginleşti?|Karlofça (1699)|Paris (1856)|Berlin (1878)|Lozan (1923)|Karlofça yenilgisinden sonra kayıtsızlık yerini tanıma ve bilme isteğine bıraktı.
3|4|Müteferrika|Müteferrika'nın risalesine göre Cengiz Han kitapları nereye attırdı?|Ceyhun'a|Dicle'ye|Marmara'ya|Nil'e|Hülagü ise kitapları Dicle'ye attırmıştı.
3|4|Müteferrika|Müteferrika matbaanın yararlarını kaç madde hâlinde sıraladı?|On|Üç|Kırk iki|Yüz|Vesiletü't-Tıbaa'da matbaanın yararları on madde hâlinde sayılır.
3|5|Müteferrika|Müteferrika'ya göre kitap basılması yazara ne sağlar?|Maddi yarar ve İslam dünyasında tanınma|Vergiden muafiyet|Saray görevi|Askerlikten muafiyet|Kitapların çok kişi tarafından alınması yazara da yarar getirir.
3|5|Müteferrika|Müteferrika'ya göre Avrupa'da basılan Türkçe, Arapça ve Farsça kitapların sorunu neydi?|Hatalarla dolu olmaları|Çok ucuz olmaları|Resimli olmaları|Kısa olmaları|Osmanlı'da doğruları basılıp diğer İslam ülkelerine satılabilirdi.
3|5|Fetva|Fetvaya göre hangi kitaplar matbaada basılamazdı?|Tefsir, hadis, fıkıh ve kelam|Lügat ve mantık|Hikmet ve hey'et|Tarih ve coğrafya|İzin yalnızca bilimsel eserler içindi.
3|5|Matbaanın sonuçları|1500'e kadar Avrupa'da kaç kentte faaliyet gösteren matbaa vardı?|300 kentte 1700'den fazla|30 kentte 70|3 kentte 10|3000 kentte 17|Bu, basımcılığın kısa sürede yeni bir iş kolu olarak benimsendiğini gösterir.
3|5|Matbaanın sonuçları|Matbaadan önce bütün dünyada yaklaşık kaç el yazması kitap olduğu tahmin edilir?|30.000|3.000|300.000|3 milyon|Bu kitaplar manastır, kilise ve özel koleksiyonlarda zor ulaşılır durumdaydı.
3|5|Matbaanın sonuçları|1500'e kadar kaç orijinal kitap kaç kopya basıldı?|40.000 kitap, 15 milyon kopya|4.000 kitap, 1 milyon kopya|400 kitap, 15.000 kopya|40 kitap, 1.500 kopya|Kitap sayısındaki artış yazılı birikimin hızla yayılmasını sağladı.
3|5|Kütüphaneler|Berlin Kraliyet Kütüphanesi'nde 1786'da kaç kitap vardı?|80.000|10.000|5 milyon|181|Kitap sayısı arttıkça kütüphane koleksiyonları da genişledi.
3|6|Kitap yayımı|Notta kitap yayımında ilk sıralarda sayılan ülkelerden biri hangisidir?|Japonya|Türkiye|Mısır|Peru|ABD, Rusya, Japonya, İngiltere, Almanya ve Fransa ilk sıralardadır.
3|6|Gecikme|Avrupa'da ilk günlük yayın hangi yıl çıktı?|1660|1450|1820|1728|Avrupa'da 1450'lerde haber yaprakları, 17. yüzyıl başında süreli yayın, 1660'ta günlük yayın çıktı.
3|6|Gecikme|Koloğlu'na göre bizde hangi dönem hiç yaşanmadı?|Haber Yaprağı dönemi|El yazması dönemi|Mektup dönemi|Hattatlık dönemi|Bizde ilk gazeteler 1820'lerde çıktı; yaklaşık 400 yıllık gecikme vardır.
3|6|Gecikme|Notta Avrupa'yı Orta Çağ'dan kurtaran öğelerin başında ne gelir?|Basımevi ve ürünleri|Posta güvercinleri|Hattatlar|Ateş kuleleri|Basımevi Rönesans'ı ve Reform'u başarıya ulaştıran öğelerin başındadır.
3|6|Gecikme|Koloğlu'na göre 1610'da basımevi kuran topluluk hangisidir?|Maruni Araplar|Cizvitler|Uygurlar|Mağripliler|Museviler, Ermeniler, Maruni Araplar ve Rumlar basımevi kurdu; hiçbiri engellenmedi.
3|6|Gecikme|1594 III. Murat fermanı hangi kitabın başına konmuştu?|Euklides'in Roma'da basılan kitabı|Tarih-i Peçevi|el-Kanun fi't-Tıb|Usul el-hikem|Ferman Avrupa'dan gelen Türkçe, Arapça, Farsça kitapların alım satımını serbest bıraktı.
3|6|Gecikme|17. yüzyılda İngiltere'den gönderilen Kuran baskılarına ne oldu?|Marmara Denizi'ne döküldü|Saraya hediye edildi|Satışa çıkarıldı|Kütüphaneye kondu|Yasak, din uzmanlarının onayından geçmemiş dinî kitaplar içindi.
3|7|Hattatlar|Hattatlar işsiz kalacaklarını hangi törenle duyurdu?|Divit ve kalemin sembolik cenaze töreniyle|Bir yürüyüşle|Matbaayı yakarak|Padişaha dilekçeyle|Gecikmenin asıl nedeni ekonomikti.
3|7|Müteferrika|Bazı Avrupalı tarihçiler Müteferrika girişimini nasıl niteler?|İslam dünyasının Rönesansının başlangıcı|Osmanlı'nın çöküşü|Lale Devri'nin sonu|Bir din reformu|Matbaa ilk ürününü 1729'da verdi.
3|7|Gecikme|Basılı ürünlerin yaygınlaşması için neden bir yüzyıl daha beklendi?|Okur kitlesi sınırlıydı ve haber yayıncılığına girilemedi|Matbaa yasaklandı|Kâğıt bulunamadı|Hattatlar matbaayı yaktı|Avrupa'da basımevinin yayılmasında baş rolü haber yayıncılığı oynamıştı.
`);

// ---------------------------------------------------------------- Ünite 4
extraCards[4] = [
  { id: '4-x-tiraj', e: '📊', t: 'Rakamlarla Batı’da okuma', p: 3,
    s: ['Londra’da günlük gazete satışı 1711’de ortalama 6500 idi. **1753**’te **20 bine** çıktı.',
        '**1736-1836** arasında **1,8 milyon** çeşit kitap basıldı. Toplam kopya 2-2,5 milyar idi.',
        '**Cobbett**’in siyasi kitabı **200 bin** sattı.',
        'Çok satacak kitapların ilk baskısı **on binden** başlardı. Bugün Türkiye’de bu sayıya ulaşılamıyor.',
        'Batı’da seçkinler **kitapla** yetişti. Gazeteyi ise **kamuoyu oluşturmak** için kullandılar.',
        'Doğu’da ise kültür hâlâ **söylentiye** dayanıyordu.'],
    q: 'Londra’da gazete tirajı 1711’den 1753’e nasıl değişti?', a: 'Günde ortalama 6500’den 20 bine çıktı',
    h: 'Günlük satış 6500’den 20 bine: üç katı.' },
  { id: '4-x-avrupa', e: '🗺️', t: 'Gazete şehir şehir', p: 4,
    s: ['Bazı şehirler kendi gazetesini çıkardı: **Floransa** 1636’da, **Roma** 1640’ta, Madrid 1661’de.',
        'Gazete yönetenlerin işlerini halka anlatır. Halkı **bilgilendirir** ve yönlendirir.',
        'Halkın **istek ve tepkilerini** de yönetime ulaştırır.',
        'Sömürge dönemindeki Amerikan gazeteleri sıradandı. Çünkü **sıkı gözetim** vardı. Koloniler arasında dolaşım da zordu.',
        '**Thomas Paine** İngiliz kökenlidir. **Cumhuriyeti**, siyahların özgürlüğünü ve kadın haklarını savundu.',
        'Fransa Amerikan modelini izledi. **1776**’da **Courrier de l’Europe** çıktı. Bazı gazetelerin satışı 15.000’e çıktı.'],
    q: 'Thomas Paine Pennsylvania Magazine’de neleri savundu?', a: 'Cumhuriyeti, siyahların özgürlüğünü ve kadın haklarının artırılmasını',
    h: 'Devrimci gazeteler: cumhuriyet, kölelerin özgürlüğü, kadın hakları.' },
  { id: '4-x-istfr', e: '🇫🇷', t: 'İstanbul’da Fransızca gazeteler', p: 5,
    s: ['Fransız Devrimi sırasında Fransız elçiliği İstanbul’da bir yayın çıkardı.',
        'Bu yayının adı **Bulletin des Nouvelles** idi. **1795**’te çıktı. Adı Haberler Bülteni demektir.',
        'Sonra **Gazette Française de Constantinople** çıktı.',
        '**Napolyon** **1798**’de Mısır’ı işgal etti. Orada da gazeteler yayınlattı.',
        'Osmanlı bunlardan **örnek almadı**. Sadece Tercüme Bürosu kurdu.',
        'Bulak Matbaası ilk ürünlerini **1822**’de verdi.'],
    q: 'İstanbul’da Fransız elçiliğinin 1795’te çıkardığı yayın hangisidir?', a: 'Bulletin des Nouvelles (Haberler Bülteni)',
    h: 'İstanbul’daki ilk Fransızca yayın: Bulletin des Nouvelles = Haberler Bülteni.' },
  { id: '4-x-misriye', e: '🐪', t: 'Vakayi-i Mısriye’nin içi', p: 6,
    s: ['Mehmet Ali Paşa Arap gazetelerini Türkçeye çevirtirdi. Bu çevirileri **Curnal Divanı** incelerdi.',
        'Haberler **Curnal el Hidivi** adlı bültende toplanırdı. Bülten yüz kopya basılıp yöneticilere dağıtılırdı.',
        'Bülten yetmedi. Bu yüzden 1828’de haftalık **Vakayi-i Mısriye** çıktı.',
        'Amacı **tarım** ve endüstrideki gelişmeleri izlemekti.',
        'Kaynakları Fransız ve İtalyan gazeteleri ile **Girit**’ti. İstanbul haberi yok denecek kadar azdı.',
        'Avrupa ve emperyalizm **eleştirilmedi**. İslam’ın üstünlüğü anlatıldı ama öteki dinlere saldırılmadı.'],
    q: 'Vakayi-i Mısriye’den önce haberler hangi bültende toplanırdı?', a: 'Curnal el Hidivi (Curnal Divanı’nın bülteni)',
    h: 'Vakayi-i Mısriye’nin atası Curnal el Hidivi: Hidiv’in bülteni.' },
  { id: '4-x-takvim', e: '📅', t: 'Takvim-i Vakayi ayrıntıları', p: 6,
    s: ['Fermana göre gazeteyi **Esat Efendi** yönetti. Sarım Efendi ve Sait Bey de görev aldı.',
        'Gazete neden çıktı? Yurt dışında basın **200 yıllıktı**. **İzmir**’deki Fransızca gazeteler de ses getirmişti.',
        'Gazetenin boyu 40 cm’ye 27 cm idi. Yıllık abonelik **120 kuruştu**.',
        'Gazete devlet dairelerine, subaylara, eşrafa ve elçiliklere gönderildi.',
        'İç haberler, askeri işler, dış haberler, bilimler ve **ticaret** bölümleri vardı.',
        'Yılda en çok **31 sayı** çıktı.'],
    x: ['Gazetede din adamı atamaları ve **fiyatlar** da yazardı.',
        'Kapanma ve açılma tarihleri: **1879**’da 12 yıllığına kapandı. 1891’de döndü.',
        '1892’de yine kapandı. **27 Temmuz 1908**’de yeniden çıktı.'],
    q: 'Takvim-i Vakayi’nin yıllık abonelik ücreti neydi?', a: '120 kuruş',
    h: 'Takvim: 1831, 5000 nüsha, 120 kuruş.' },
  { id: '4-x-churchill', e: '🎯', t: 'Churchill’in öyküsü', p: 7,
    s: ['Churchill bir **tüccardı**. Aynı zamanda **Morning Herald**’ın İstanbul muhabiriydi.',
        '1836’da **Kadıköy**’de avlanırken bir çocuğu yaraladı. **Üsküdar**’da tutuklandı.',
        'İngiliz elçiliği işe karıştı. Bu yüzden Dışişleri bakanı **Akif Paşa** görevden alındı.',
        'Churchill’e **pırlantalı nişan**, zeytinyağı ihracı izni ve **gazete izni** verildi.',
        'Gazete satmadı. İlk 3 sayı **bedava** dağıtıldı. Devlet ayda **2500 kuruş** yardım etti.',
        'Sonra oğlu **Alfred** **Ruzname-i Ceride-i Havadis**’i çıkardı.'],
    q: 'Ceride-i Havadis başta satmayınca devlet ne yaptı?', a: 'Ayda 2500 kuruş yardım yaptı',
    h: 'Churchill’e devlet ayda 2500 kuruş verdi: Ceride-i Havadis.' },
  { id: '4-x-tercuman', e: '🖨️', t: 'Tercüman ve Tasvir ayrıntıları', p: 7,
    s: ['Tercüman-ı Ahval önce **haftada iki** gün çıktı. 1861’den sonra üç, sonra dört-beş gün çıktı.',
        'Elle çalışan **düz bir makineyle** basıldı. Yazıları **hocalar** dizerdi. Dağıtım örgütü yoktu.',
        '**Mayıs 1861**’de iki hafta kapatıldı. **Şapolyo**’ya göre sebep Ziya Paşa’nın eğitimi eleştiren yazısıydı.',
        'Son sayısı **11 Mart 1866**’da çıktı. Bu 792. sayıydı.',
        'Tasvir-i Efkâr haftada iki gün çıktı. **Havadis-i Dahiliyye** ve **Havadis-i Hariciyye** başlıkları vardı.',
        '**Namık Kemal** 25 yaşında başyazı yazdı. Gazete **1867**’de yasaklandı. Toplam 835 sayı çıktı.'],
    q: 'Şapolyo’ya göre Tercüman-ı Ahval 1861’de neden kapatıldı?', a: 'Ziya Paşa’nın millî eğitimi eleştiren yazıları yüzünden',
    h: 'Ziya Paşa’nın eğitim eleştirisi gazeteyi kapattırdı.' },
];
add(`
4|3|Beşik kitaplar|"İncunabulum" sözcüğü Latincede ne anlama gelir?|Beşik|Kitap|Matbaa|Harf|1500'e kadar basılan kitaplara bu yüzden beşik kitap denir.
4|3|Batı ve Osmanlı|Müteferrika Matbaası 1729-1742 arasında toplam kaç nüsha bastı?|12.000|1,4 milyar|5.000|40.000|17 eser, 23 cilt hâlinde toplam 12.000 nüsha basıldı.
4|3|Batı ve Osmanlı|İlk Türk basımevine kadar geçen 300 yılda Batı'da kaç nüsha kitap basılmıştı?|1,4 milyar|12.000|15 milyon|30.000|1,5 milyon kitaptan 1,4 milyar nüsha basıldı.
4|3|Batı ve Osmanlı|"İstanbul'da bir yılda yazılanlar, Paris'te bir günde yazılanlardan azdır" yargısı kime aittir?|Voltaire|Rabelais|Koloğlu|Şinasi|Voltaire bu yargıyı 12. Charles'in Tarihi kitabında söyler.
4|3|Batı ve Osmanlı|Londra'da günlük gazete tirajı 1753'te kaça ulaştı?|20 bin|6500|3000|1,1 milyon|1711'de ortalama 6500 olan tiraj 1753'te 20 bine çıktı.
4|3|Batı ve Osmanlı|1820'de İngiltere'de 1,1 milyon basılarak rekor kıran kitapçığın konusu neydi?|Bir katilin itirafları|Bir aşk romanı|Bir İncil çevirisi|Bir sözlük|Cobbett'in daha ciddi siyasi kitabı ise 200 bin sattı.
4|3|Batı ve Osmanlı|Notta Osmanlı Devleti'ndeki okuryazarlık oranı ne kadar verilir?|Yüzde 5 kadar|Yüzde 50'nin üstü|Yüzde 25|Yüzde 90|Batı'da okuryazarlık yüzde ellinin üstüne çıkmıştı.
4|4|Gazete|Osmanlılar gazeteye ne derdi?|Ceride|Journal|Gazetta|Canard|Fransızlar Journal, Anglosaksonlar Newspaper der.
4|4|Gazete|Bilinen ilk Canard hangi yıla aittir?|1529|1473|1605|1665|Canard'lar gerçek ya da uydurma her haberi verip düş gücüne hitap ederdi.
4|4|Süreli basın|Gerçek anlamda ilk süreli yayın sayılan Nieuwe Tijdinghen hangi şehirde çıktı?|Anvers|Londra|Paris|Venedik|1605 Mayıs'ından itibaren Anvers'te çıktı.
4|4|Süreli basın|Paris'te ilk haftalık gazete kimin öncülüğünde çıktı?|Theophraste Renaudot|Colbert|Donneau de Visé|Benjamin Franklin|Paris'te ilk haftalık gazete 1631'de çıktı.
4|4|Süreli basın|Londra'da ilk haftalık yayın hangi yıl çıktı?|1622|1605|1702|1814|Paris 1631, Floransa 1636, Roma 1640, Madrid 1661'de gazetelerini çıkardı.
4|4|Kültür gazeteleri|Philosophical Transactions'ı hangi kuruluş yayımladı?|Londra Kraliyet Derneği|Fransız Akademisi|Sorbon Üniversitesi|Venedik Senatosu|1666'da kurulan dergi, Journal des Savants'a benzer bir rol üstlendi.
4|4|Kültür gazeteleri|Le Mercure Galant'ın kurucusu kimdir?|Donneau de Visé|Colbert|Renaudot|Rabelais|1672'de kurulan gazete hem siyasi hem edebi eğilimliydi ve uydurma haber de verirdi.
4|4|İngiltere|Tatler'ı 1711'de izleyen ve 3000 tiraja ulaşan yayın hangisidir?|Spectator|Times|Daily Courant|Morning Herald|Spectator'ın 3000 tirajı o dönem için inanılmaz bir rakamdı.
4|4|Amerika|Sömürge dönemi Amerikan gazetelerinin okur kitlesi neden dardı?|Sıkı gözetim ve koloniler arası dolaşım zorluğu|Kâğıt yasağı|Okuma yazma bilen olmaması|Gazetelerin Fransızca olması|Bu yüzden koloni gazeteleri son derece sıradandı.
4|5|Amerika|1775'te Amerikan kolonilerinde kaç düzenli gazete vardı?|34|3|340|1.700|Bağımsızlık savaşıyla birlikte pek çok yeni gazete çıktı.
4|5|Amerika|Thomas Paine Pennsylvania Magazine'i hangi yıl çıkardı?|1774|1728|1789|1846|Paine cumhuriyeti, siyahların özgürlüğünü ve kadın haklarını savundu.
4|5|Fransa|1789'da Paris'te kaç günlük gazete çıkıyordu?|23|140|3|190|Aynı yıl süreli yayınların sayısı 140-190 arasındaydı.
4|5|Baskı teknikleri|ABD'de gazeteler ilk kez hangi yıl rotatif baskıyla basıldı?|1846|1814|1776|1903|Times ise 1814'te buharlı baskıyı kullanan ilk gazete olmuştu.
4|5|Osmanlı'da basın|Napolyon Mısır'ı işgal ettiği sırada ne yaptı?|Gazeteler yayınlattı|Matbaaları kapattı|Takvim-i Vakayi'yi çıkardı|Tercüme Bürosu kurdu|1798'deki bu gazetelerle Osmanlı yalnızca siyasi düzeyde ilgilendi.
4|6|Vakayi-i Mısriye|Vakayi-i Mısriye'de haberlerin kaynağı genellikle neydi?|Fransız ve İtalyan gazeteleri|İstanbul'daki saray|Arap şairler|Rus ajansları|Girit kaynaklı haberlerin de ağırlığı vardı; İstanbul kaynaklı haber çok azdı.
4|6|Vakayi-i Mısriye|Vakayi-i Mısriye'nin Avrupa'ya bakışı nasıldı?|Avrupa ve emperyalizm eleştirilmedi|Avrupa sert biçimde eleştirildi|Avrupa'dan hiç söz edilmedi|Yalnız Avrupa savaşları yazıldı|Gazete öteki dinlere karşı da saldırgan bir tutum almadı.
4|6|Takvim-i Vakayi|Padişahın fermanına göre Takvim-i Vakayi işine kim nezaret edecekti?|Esat Efendi|Akif Paşa|Agah Efendi|Recaizade Ekrem|Sarım Efendi ile Sait Bey de bu işe memur edildi.
4|6|Takvim-i Vakayi|Takvim-i Vakayi'nin yıllık abone ücreti neydi?|120 kuruş|2500 kuruş|5000 kuruş|40 kuruş|İlk sayı 5000 adet basıldı ve devlet örgütüne dağıtıldı.
4|6|Takvim-i Vakayi|Takvim-i Vakayi yılda en çok kaç sayı çıkabildi?|31|52|5000|105|Haftalık olması gerekirken yılda 15-20, en çok 31 sayı çıktı.
4|6|Takvim-i Vakayi|Takvim-i Vakayi 1879'da neden kapatıldı?|Bir dizgi yanlışı yüzünden|Padişaha hakaret yüzünden|Kâğıt bitince|Savaş çıkınca|Gazete bu yüzden 12 yıl yayınlanmadı.
4|7|Ceride-i Havadis|Churchill olayından sonra hangi bakan azledildi?|Dışişleri Bakanı Akif Paşa|Sadrazam Damat İbrahim Paşa|Esat Efendi|Ziya Paşa|Churchill'e ayrıca pırlantalı nişan, zeytinyağı ihracı fermanı ve gazete izni verildi.
4|7|Ceride-i Havadis|Ceride-i Havadis başta satmayınca ilk kaç sayısı bedava dağıtıldı?|3|10|1|100|Sonra devlet Churchill'e ayda 2500 kuruş yardım yaptı.
4|7|Tercüman-ı Ahval|Bazı kaynaklar gazeteciliği neden Tercüman-ı Ahval ile başlatır?|İlk özel Türk girişimi gazetesi olduğu için|İlk Türkçe gazete olduğu için|İlk günlük gazete olduğu için|Devlet gazetesi olduğu için|Takvim-i Vakayi devletin, Ceride-i Havadis bir İngilizin gazetesiydi.
4|8|Tercüman-ı Ahval|Tercüman-ı Ahval'in elde bulunan son sayısı hangi tarihlidir?|11 Mart 1866|21 Ekim 1860|27 Haziran 1862|4 Kasım 1922|Gazete beş buçuk yıl dayanabildi; son sayı 792. sayıdır.
4|8|Tasvir-i Efkâr|Namık Kemal'in gazeteciliği hangi yazı dizisi yüzünden yasaklandı?|Şark Meselesi|Şair Evlenmesi|Vesiletü't-Tıbaa|Usul el-hikem|1867'deki bu yazılardan sonra Namık Kemal Avrupa'ya kaçtı.
4|8|Tasvir-i Efkâr|Tasvir-i Efkâr toplam kaç sayı yayınlandı?|835|792|31|5000|Gazete haftada iki gün çıkıyordu.
`);

// ---------------------------------------------------------------- Ünite 5
extraCards[5] = [
  { id: '5-x-muhbir', e: '📮', t: 'Muhbir’in kapanışı', p: 3,
    s: ['Muhbir **1867**’de bir **emirname**, yani resmi emirle yasaklandı.',
        'Sebebi şuydu: Hükümet aleyhine yazmayı **alışkanlık** edinmişti.',
        'Bir ay sonra yeniden çıktı. Ama toplam sadece **55 sayı** çıkabildi.',
        'Ali Suavi Londra’yı **doğru söylemenin yasak olmadığı** bir ülke diye anlattı.',
        '**1871**’de Paris kuşatıldı. Ali Suavi **Paris Komünü**’nü yaşadı ama ona katılmadı.',
        'Son yazısı **19 Mayıs 1878**’de çıktı. Ertesi gün darbe girişiminde öldü.'],
    q: 'Muhbir toplam kaç sayı çıkabildi?', a: '55 sayı',
    h: 'Muhbir 55 sayı yaşadı: “5-5, beşer beşer bitti”.' },
  { id: '5-x-basiret', e: '💰', t: 'Basiret’in para izi', p: 3,
    s: ['Ali Bey **1867**’de izin istedi. Ama **Girit** karışıklığı yüzünden izin verilmedi.',
        'İki yıl sonra izin aldı. Ayrıca **300 altın** yardım aldı.',
        'Gazete önce **Vezir Hanı**’nda, sonra **Asmaaltı**’ndaki Papazyan basımevinde basıldı. Fiyatı 40 paraydı.',
        'Almanları tutma kararı **Mustafa Celalettin Paşa**’nın isteğiyle alındı.',
        'Ali Bey Berlin’e gitti. Alman Elçiliği **10 bin frank**, Sadrazam Ali Paşa **500 altın** verdi. Berlin’de 29 gün kaldı.',
        'Hüsnü Paşa’nın zulmünü yazınca **4 ay hapis** yattı. 1878’de **Kudüs**’e sürüldü.'],
    x: ['1878’de **Taşkışla**’da 5,5 ay tutuklu kaldı. Sonra Kudüs’e sürüldü.',
        'Sebebi gazetesinde **Ali Suavi**’nin yazılarını basmasıydı.'],
    q: 'Basiretçi Ali Efendi 1878’de neden tutuklanıp sürüldü?', a: 'Gazetesinde Ali Suavi’nin yazılarını bastığı için',
    h: 'Basiret, Ali Suavi’yi bastığı için ceza aldı.' },
  { id: '5-x-ibret', e: '⚖️', t: 'İbret’in zor yılları', p: 4,
    s: ['İbret 1870’te bir ay kapatıldı. Sarrafyan adını **İbretname-yi Alem** yaptı ve onu haftalık **mizah** gazetesine çevirdi.',
        'Ahmet Mithat’la **13 Haziran 1872**’de yeniden **günlük** çıktı. Reşat ve Nuri Beyler de katıldı.',
        '**9 Temmuz 1872**’de **4 ay** kapatıldı. 1873 başında yine 1 ay kapatıldı.',
        'Namık Kemal şöyle sordu: Yargılanmadan sürülmek, susturulmak, aç bırakılmak **sadece gazetecilere mi özgü** bir beladır?',
        'İbret, İstanbul basınına **olgun ve kaliteli** bir hava getirdi.'],
    q: 'İbret 1872’de ilk kez ne kadar süreyle kapatıldı?', a: '4 ay (9 Temmuz 1872)',
    h: 'İbret 4 ay kapatıldı (9 Temmuz 1872): “İbret olsun diye 4 ay”.' },
  { id: '5-x-adlar', e: '🔄', t: 'Ad değiştiren gazeteler', p: 4,
    s: ['**Ayine-i Vatan** sık sık ad değiştirdi. Önce **Vatan**, 1867’de Ruzname-i Ayine-i Vatan, en son İstanbul oldu.',
        '**Muhibb-i Vatan** da ad değiştirdi. Memalik-i Mahrusa, Türkistan, Hülasat ül Efkâr ve en son **Efkâr** oldu.',
        '**Terakki**’yi 1868’de Ali Raşit ve Filip Efendiler çıkardı.',
        '**Hadika**’nın sahibi **Aşir Efendi** idi. Namık Kemal, Ahmet Mithat, Ebüzziya ve Şemsettin Sami burada yazdı.',
        '**Medeniyet**’i 1874’te Eğribozlu Mehmet Arif çıkardı. Çaylak Tevfik ve Lehli Hayrettin Karski burada yazdı.',
        '**Sadakat** 1875’te çıktı. Namık Kemal burada yazdı. **Vakit** ise kadınlara özel bir sayı çıkardı.'],
    q: 'Ayine-i Vatan en son hangi adı aldı?', a: 'İstanbul',
    h: 'Ayine-i Vatan ad değiştire değiştire sonunda şehrin adını aldı: İstanbul.' },
  { id: '5-x-vilayet', e: '🏙️', t: 'Vilayet gazeteleri listesi', p: 5,
    s: ['**Futa Paşa** 1860’ta Beyrut’taki **Hadikat al-Ahbar**’ı resmi sözcü yaptı.',
        '**Trablusgarp** gazetesi Türkçe ve Arapçaydı. Envar-ı Şarkiyye ise **8 sancaklı** Erzurum’da çıktı.',
        'Türkçe-Arapça gazeteler: **Suriye** 1865’te Şam’da, Gadis el Fırat 1867’de ve **Fırat** 1869’da Halep’te çıktı.',
        'Türkçe-Rumca gazeteler: **Girit** 1867’de, **Edirne** 1868’de çıktı.',
        'Konya, Selanik ve Trabzon gazeteleri de 1869’da Türkçe-Rumca çıktı.',
        '**Hüdavendigar** 1869’da Bursa’da Türkçe-Ermenice çıktı. **Lübnan** 1867’de Arapça-Fransızca çıktı.'],
    q: 'Lübnan gazetesi hangi dillerde çıktı?', a: 'Arapça ve Fransızca',
    h: 'Arap şehirleri Arapça; Rum nüfuslu şehirler Rumca.' },
  { id: '5-x-fransizca', e: '🗞️', t: 'Fransızca gazetelerin biçimi', p: 6,
    s: ['**Bulletin des Nouvelles** ayda iki kez çıkardı. 6-8 sayfaydı. Sadece Fransa ve Avrupa haberleri verirdi.',
        'Elçi **Verninac**’ın yerine **Aubert-Dubayet** geldi. O, 1796’da aylık ve 4 sayfalık Gazette Française’i çıkardı.',
        'Bu gazetede hiç **yerli haber** yoktu.',
        '1798’de elçilik memurları **Yedikule zindanına** atıldı. Baskı makinelerine **Hazine** el koydu.',
        '**Le Spectateur Oriental** haftalık ve 4 sayfaydı. 1824’te kapatıldı, 6 ay sonra döndü. **1827** sonunda kesin kapandı.',
        '**Le Smyrnéen**’i **Charles Tricon** çıkardı. Sonra tüccar Roux satın aldı. Gazete 11 Eylül 1824’te kapandı.'],
    q: 'Gazette Française de Constantinople’ı çıkaran elçi kimdir?', a: 'Aubert-Dubayet',
    h: 'Fransızca gazetenin öncüsü Aubert-Dubayet (Fransız elçisi).' },
];
add(`
5|3|Muhbir|Muhbir 1867'de nasıl yasaklandı?|Bir emirnameyle|Mahkeme kararıyla|Padişah fermanıyla|Şeyhülislam fetvasıyla|Emirname, gazetenin hükümet aleyhine yazmayı alışkanlık hâline getirdiğini söylüyordu.
5|3|Muhbir|Muhbir toplam kaç sayı çıkabildi?|55|132|835|5|Ali Suavi Avrupa'ya kaçınca Muhbir de kapandı.
5|3|Ali Suavi|Ali Suavi Muhbir'i yeniden hangi şehirde çıkardı?|Londra|Lyon|Kudüs|Berlin|Ali Suavi Londra'yı doğru söylemenin yasak olmadığı bir memleket olarak anlattı.
5|3|Ali Suavi|Ali Suavi 1871 Paris Komünü karşısında nasıl davrandı?|Komün'ü yaşadı ama katılmadı|Komün'ün liderliğini yaptı|Paris'i terk etti|Komün'e karşı savaştı|Jön Türklerden farklı olarak Komün'e katılmadı.
5|3|Basiret|Basiretçi Ali Bey'in 1867'deki izin başvurusu neden reddedildi?|Girit'teki karışıklık yüzünden|Parası olmadığı için|Okuma yazma bilmediği için|Yabancı olduğu için|İki yıl sonra izin aldı ve kendisine 300 altın yardım yapıldı.
5|3|Basiret|Basiret'in fiyatı neydi?|40 para|120 kuruş|2500 kuruş|300 altın|Gazete küçük boyda, 4 sayfaydı ve haftada beş gün çıkıyordu.
5|3|Basiret|Basiret'in Almanları tutma kararı kimin isteğiyle alındı?|Mustafa Celalettin Paşa|Bismarck|Sadrazam Ali Paşa|Hüsnü Paşa|Karar gazetede yapılan bir toplantıda alındı.
5|3|Basiret|Basiretçi Ali Efendi Berlin'de kaç gün kaldı?|29|5|55|132|Bismarck ona 1000 mark ve bir baskı makinesi verdi.
5|3|Basiret|Basiretçi Ali Efendi 1878'de tutuklandıktan sonra nereye sürüldü?|Kudüs|Magosa|Londra|Paris|Ali Suavi'nin yazılarını bastığı için Taşkışla'da beş buçuk ay tutuklu kaldı.
5|4|İbret|İbret'in kurucusu ve sahibi kimdir?|Aleksan Sarrafyan Efendi|Ahmet Mithat Efendi|Namık Kemal|Filip Efendi|Ahmet Mithat 1872'de gazeteyi kiraladı.
5|4|İbret|Sarrafyan, İbret'i haftalık mizah gazetesine çevirirken hangi adı verdi?|İbretname-yi Alem|Letaif-i Asar|Hakayik ül Vakayi|Hülasat ül Efkâr|Bu değişiklik de gazetenin durumunu düzeltmedi.
5|4|İbret|İbret 1872'de ilk kez ne kadar süreyle kapatıldı?|4 ay|1 hafta|12 yıl|2 gün|İbret 9 Temmuz 1872'de 4 ay kapatıldı.
5|4|Ayine-i Vatan|Ayine-i Vatan en son hangi adı aldı?|İstanbul|Efkâr|Bedir|Sabah|Gazete önce Vatan, sonra Ruzname-i Ayine-i Vatan, en son İstanbul adını aldı.
5|4|Terakki|Terakki'yi 1868'de kimler çıkardı?|Ali Raşit ve Filip Efendiler|Şinasi ve Agah Efendi|Namık Kemal ve Ziya Paşa|Ahmet Mithat ve Ebüzziya|Terakki'nin kadın eki ilk kadın gazetesi, mizah eki ilk mizah gazetesidir.
5|5|Hadika|Hadika'nın sahibi kimdir?|Aşir Efendi|Mihran Efendi|Teodor Kasab|Papadopulos|Namık Kemal, Ahmet Mithat, Ebüzziya Tevfik ve Şemsettin Sami bu gazetede çalıştı.
5|5|Vilayet gazeteleri|Hadikat al-Ahbar'ı yerel yönetimin resmî sözcüsü yapan kimdir?|Futa Paşa|Mithat Paşa|Mehmet Ali Paşa|Damat İbrahim Paşa|Böylece Türkçe-Arapça ilk vilayet gazetesi ortaya çıktı.
5|6|Vilayet gazeteleri|Lübnan gazetesi hangi dillerde çıktı?|Arapça-Fransızca|Türkçe-Rumca|Türkçe-Ermenice|Türkçe-Arapça|Lübnan gazetesi 1867'de Laleli, Lübnan'da çıktı.
5|6|Vilayet gazeteleri|1869'da Türkçe-Rumca çıkan vilayet gazetelerinden biri hangisidir?|Trabzon gazetesi|Zevra|Fırat gazetesi|Hüdavendigar|Konya, Selanik ve Trabzon gazeteleri 1869'da Türkçe-Rumca çıktı.
5|6|Bulletin des Nouvelles|Bulletin des Nouvelles ne sıklıkla ve kaç sayfa yayınlanırdı?|Ayda iki gün, 6-8 sayfa|Her gün, 4 sayfa|Haftada bir, 40 sayfa|Yılda bir, 100 sayfa|Gazete yalnız Fransa ve Avrupa haberleri veriyordu.
5|6|Gazette Française|Gazette Française de Constantinople'ı çıkaran Fransız büyükelçisi kimdir?|Aubert-Dubayet|Verninac|Alexandre Blacque|Charles Tricon|Verninac geri çağrılınca 1796'da Aubert-Dubayet geldi.
5|6|Gazette Française|1798'de Fransız elçilik memurlarına ne oldu?|Yedikule zindanında gözaltına alındılar|Ödüllendirildiler|Mısır'a gönderildiler|Gazete yönetimine geçtiler|Fransızlar Mısır'a çıkınca elçilik kapatıldı ve baskı makinelerine Hazine el koydu.
5|7|Le Spectateur Oriental|Le Spectateur Oriental kesin olarak ne zaman kapandı?|1827'nin son günü|24 Mart 1821|1831|11 Eylül 1824|Fransız konsolosluğu, Osmanlı politikasını savunduğu için gazeteyi kapatmaya çalıştı.
5|7|Le Smyrnéen|Le Smyrnéen'i sonradan satın alan kimdir?|Roux adlı bir Fransız tüccar|Alexandre Blacque|II. Mahmut|William Churchill|Gazete ancak 11 sayı çıktı ve 11 Eylül 1824'te kapandı.
`);

// ---------------------------------------------------------------- Ünite 6
extraCards[6] = [
  { id: '6-x-1931', e: '📜', t: '1931 kanununun öteki maddeleri', p: 3,
    s: ['Bildirim sistemi 7 yıl sürdü. **27 Haziran 1938**’de yine **ruhsata** dönüldü.',
        'Vatan, Milli Mücadele, Cumhuriyet ve **Devrim düşmanlığından** ceza alan kişi gazete çıkaramazdı.',
        'Gazetede çalışan herkesin adı **hükümete bildirilirdi**. Muhabir, yazar, fotoğrafçı, ressam ve idare memuru bunlardandı.',
        'Amaç herkesi **kontrol** etmekti.',
        'Padişahlık, hilafetçilik, **komünistlik** ve anarşistlik propagandası yasaktı.',
        'Yurt dışına çıkarılan **eski hanedanın** yazıları basılamazdı. Kapatılan gazetenin sorumluları başka adla gazete çıkaramazdı.'],
    q: '1931 kanunu gazete çalışanları için ne istedi?', a: 'Muhabir, yazar, fotoğrafçı, ressam ve idare memurlarının adlarının hükümete bildirilmesini',
    h: '1931 kanunu: kim çalışıyorsa adı hükümete bildirilir.' },
  { id: '6-x-kadro', e: '👥', t: 'Gazetelerin kadroları', p: 4,
    s: ['Cumhuriyet’in kurucuları **onar bin lira** koydu. Sonra sermaye artırıldı. Buna katılamayan **Sertel** ayrıldı.',
        '**Akşam**’ın başında **Necmettin Sadak** vardı. Yazı işleri müdürü Enis Tahsin Til idi.',
        '**Tan** önce **Ali Naci Karacan** yönetiminde çıktı. Burhan Felek, Eşref Şefik ve Fikret Adil yazdı.',
        'Yalman’a göre Tan’ın ona geçmesini **Atatürk** istedi.',
        'Atatürk tarafsız eleştiri yapacak **müstakil**, yani bağımsız bir gazete istiyordu.',
        '**Ulus**’u **Falih Rıfkı Atay** yönetti. Nurullah Ataç ve Yaşar Nabi gibi güçlü yazarları vardı.'],
    q: 'Zekeriya Sertel Cumhuriyet’ten neden ayrıldı?', a: 'Gazetenin sermaye artışına katılamadığı için',
    h: 'Sermaye artışına katılamayan ortak gazeteden çıkar.' },
  { id: '6-x-adzinciri', e: '🔗', t: 'Ad zincirleri ve kurucular', p: 5,
    s: ['**Zaman**’ı 1934’te **Velid Ebuzziya** çıkardı. Yerini Etem İzzet Benice’nin Açık Söz’ü aldı. O da 1937’de Son Telgraf oldu.',
        '**Vakit**’i 1917’de Ahmet Emin Yalman ve **Asım Us** kurdu. 1934’te Kurun oldu, sonra yine Vakit oldu.',
        'Atatürk’ün Vakit yazılarını **Niyazi Ahmet Banoğlu** anlattı. Kitabının adı **Atatürk Başmuharrir**’dir.',
        '**Yeni Sabah**’ı 1938’de **İlhami Safa** kurdu. Ortağı Saraçoğlu, başyazarı Hüseyin Cahit Yalçın idi.',
        '**Çığır** dergisini Hıfzı Oğuz Bekata ve Samet Ağaoğlu çıkardı.',
        '**Yeni Adam**’ı Baltacıoğlu çıkardı. **Uyanış** ise eski Servet-i Fünun dergisiydi.'],
    q: 'Zaman gazetesinin yerini hangi gazete aldı ve o sonra hangi adı aldı?', a: 'Açık Söz; 1937’de Son Telgraf oldu',
    h: 'Açık Söz, 1937’de Son Telgraf oldu: ad zinciri.' },
  { id: '6-x-savas', e: '🪖', t: 'Savaş yıllarından sahneler', p: 6,
    s: ['**19 Eylül 1939**’da yeni bir kural geldi. Türkiye’den söz eden **radyo haberleri** izinsiz yayınlanamazdı.',
        '**10 Haziran 1940**’ta İtalya savaş ilan etti. Bunun üzerine **sansasyonel başlık**, başmakale, ikinci baskı ve ilave yasaklandı.',
        '**1941**’de Hatay’daki bir soygun haberi bile yazılamadı.',
        '**Kasım 1940**’ta İstanbul bölgesinde **sıkıyönetim** ilan edildi.',
        'Kapatma kararlarına ne **Meclis** ne de **Danıştay** karışabilirdi.',
        '**Şubat 1940**’ta Fransızlar Türk gazetecileri **Maginot cephesine** çağırdı.'],
    x: ['Maginot cephesine giden gazeteciler: Nadir Nadi, Falih Rıfkı, Necmettin Sadak, Hüseyin Cahit ve Zekeriya Sertel.'],
    q: 'Şubat 1940’ta Türk gazetecileri hangi cepheyi görmeye gitti?', a: 'Fransızların Maginot cephesini',
    h: 'Maginot = Fransız savunma hattı; gazeteler cepheyi yazdı.' },
  { id: '6-x-sonra', e: '🗞️', t: 'Savaş sonu ve çok partili yıllar', p: 7,
    s: ['**Yunus Nadi** 2 yıl hasta yattı. 28 Haziran 1945’te **Cenevre**’de öldü. Gazete tamamen Nadir Nadi’ye geçti.',
        '**Vatan** ilk kez 1923’te kuruldu. Yalman, Enis Tahsin Til ve Ahmet Şükrü Esmer kurdu. **1925**’te Takrir-i Sükûn ile kapatıldı.',
        'Tan 1938’de kapatılınca Yalman **Amerika**’ya gitti. 1939’da döndü.',
        '**Tan**’da **Sabahattin Ali**, Aziz Nesin ve Cevat Şakir yazdı.',
        '**Hürriyet** Ağustos 1948’de **Londra Olimpiyatlarına** ekip gönderdi.',
        'Akşam, Sadak bakan olunca **başyazısız** çıktı. Cumhuriyet ve Vatan **40-50 bin** basıyordu.'],
    x: ['Cumhuriyet’te **Doğan Nadi**’nin **Bir Dakika** adlı köşesi vardı.'],
    q: 'Yunus Nadi nerede ve ne zaman öldü?', a: '28 Haziran 1945’te Cenevre’de',
    h: 'Yunus Nadi 1945’te Cenevre’de öldü. Cumhuriyet oğlu Nadir Nadi’ye geçti. Vatan 1923’te doğdu, 1925’te kapandı.' },
];
add(`
6|3|Takrir-i Sükûn|Takrir-i Sükûn döneminde Ankara ve İstanbul'da örgütlenen muhalefet hangisidir?|Terakkiperver Cemiyeti|Demokrat Parti|İttihat ve Terakki Hükümeti|Jön Türkler Cemiyeti|Eski İttihatçılar da örgütlenmeye yönelmişti.
6|3|1931 Matbuat Kanunu|1931 kanunuyla getirilen bildirim sisteminden hangi tarihte ruhsata dönüldü?|27 Haziran 1938|4 Mart 1925|10 Kasım 1938|1 Mayıs 1948|Yedi yıl sonra çıkan bir değişiklik kanunuyla ruhsat sistemine dönüldü.
6|3|1931 Matbuat Kanunu|1931 kanununa göre kimler gazete çıkaramazdı?|Vatan ve Devrim düşmanlığından hüküm giymiş olanlar|Yüksek okul mezunları|Kadınlar|Askerler|İşgal altında düşman emellerine hizmet eden yayın yapanlar da gazete çıkaramazdı.
6|4|1931 Matbuat Kanunu|1931 kanununa göre hangi propaganda yasaktı?|Padişahlık, hilafetçilik, komünistlik ve anarşistlik|Cumhuriyetçilik|Spor haberleri|Reklam yayınları|Yurt dışına çıkarılmış eski hanedan üyelerinin yazıları da basılamazdı.
6|4|Cumhuriyet|Cumhuriyet gazetesinin kurucuları gazeteye kaçar lira koydu?|Onar bin lira|Bin lira|Yüz bin lira|Beş yüz lira|Yunus Nadi, Zekeriya Sertel ve Nebizade Hamdi onar bin lira koydu.
6|4|Akşam|Akşam gazetesinin başında kim vardı?|Necmettin Sadak|Falih Rıfkı Atay|Sedat Simavi|Yunus Nadi|Yazı işleri müdürü Enis Tahsin Til'di.
6|4|Tan|Tan gazetesi Ahmet Emin Yalman'dan önce kimin yönetimindeydi?|Ali Naci Karacan|Zekeriya Sertel|Asım Us|Necmettin Sadak|Gazete zarar edince İş Bankası ondan kurtulmak istedi.
6|5|Ulus|Ulus gazetesi kimin yönetiminde çıkıyordu?|Falih Rıfkı Atay|Yunus Nadi|Ahmet Emin Yalman|Sedat Simavi|Ulus hükümetin ve CHP'nin görüşlerini yansıtıyordu.
6|5|Vakit|Vakit gazetesini 1917'de kimler kurdu?|Ahmet Emin Yalman ve Asım Us|Yunus Nadi ve Zekeriya Sertel|Hakkı Tarık Us ve Rasim Us|Va-Nu ve Nizamettin Nazif|Vakit 1934'te Kurun adını aldı, sonra yine Vakit oldu.
6|5|Vakit|Atatürk'ün Vakit'e başyazı yazışını "Atatürk Başmuharrir" kitabında kim anlattı?|Niyazi Ahmet Banoğlu|Samet Ağaoğlu|Falih Rıfkı Atay|Nadir Nadi|Banoğlu o yıllarda gazetenin yazı işleri müdürüydü.
6|5|Yeni Sabah|Yeni Sabah'ın başyazılarını kim yazıyordu?|Hüseyin Cahit Yalçın|Peyami Safa|Nadir Nadi|Burhan Felek|Gazeteyi 1938'de İlhami Safa kurdu; Cemalettin Saraçoğlu ortak oldu.
6|6|Dergiler|Çığır dergisi hangi isimlerle ilişkilidir?|Hıfzı Oğuz Bekata ve Samet Ağaoğlu|Yaşar Nabi ve Nahid Sırrı|Yusuf Ziya Ortaç ve Orhan Seyfi|Sedat Simavi|Çığır 1932'de çıkan bir düşünce dergisidir.
6|6|Savaş yasakları|10 Haziran 1940 talimatı hangi olay vesilesiyle verildi?|İtalya'nın savaş ilanı|Atatürk'ün ölümü|Hatay'ın katılımı|Londra Olimpiyatları|Talimat sansasyonel başlığı, başmakaleyi, ikinci baskıyı ve ilaveyi yasakladı.
6|6|Savaş yasakları|19 Eylül 1939 talimatı neyi yasakladı?|Türkiye'den bahseden radyo haberlerini izinsiz yayınlamayı|Rusça yayını|Spor haberlerini|Fotoğraf basmayı|Basın Yayın Genel Müdürlüğü'nden izin almak gerekiyordu.
6|7|Savaş yılları|İstanbul bölgesinde sıkıyönetim ne zaman ilan edildi?|Kasım 1940|Mart 1925|Mayıs 1948|Eylül 1939|Hükümet savaş bitene kadar bu sınırsız yetkileri kullandı.
6|7|Cumhuriyet|Şubat 1940'ta Fransızlar Türk gazetecilerini hangi cepheyi görmeye çağırdı?|Maginot|Kırım|Çanakkale|Normandiya|Heyette Nadir Nadi, Falih Rıfkı Atay, Necmettin Sadak, Hüseyin Cahit Yalçın ve Zekeriya Sertel vardı.
6|7|Cumhuriyet|Yunus Nadi nerede öldü?|Cenevre|Ankara|Viyana|Londra|28 Haziran 1945'te öldü; yönetim tümüyle Nadir Nadi'ye geçti.
6|7|Vatan|Vatan ilk kez hangi yıl kuruldu?|1923|1940|1936|1948|Yalman, Enis Tahsin Til ve Ahmet Şükrü Esmer kurdu; 1925'te Takrir-i Sükûn ile kapatıldı.
6|8|Tan|Tan 1938'de kapatılınca Ahmet Emin Yalman nereye gitti?|Amerika'ya|Cenevre'ye|Paris'e|Moskova'ya|1939'da döndü ve Vatan'ı yeniden çıkarmak için ortaklık kurdu.
6|8|Hürriyet|Hürriyet 1948'de hangi olaya ekip gönderdi?|Londra Olimpiyatları|Paris Barış Konferansı|Kore Savaşı|Hatay seçimleri|Hürriyet olaylardan yararlanmayı bilen bir gazeteydi.
6|9|Cumhuriyet|Doğan Nadi'nin mizahi kısa eleştirileri hangi köşede çıkıyordu?|Bir Dakika|Görüşler|Havadis-i Dahiliyye|Orhan Selim|Başyazıları yine Nadir Nadi yazıyordu.
6|9|1946-1950|Cumhuriyet ve Vatan gazeteleri bu dönemde kaç baskı yapıyordu?|40-50 bin|5 bin|500 bin|1 milyon|Vatan bu yıllarda aşağı yukarı DP'nin yayın organı sayılıyordu.
6|9|Günümüz|Notta uluslararası Türk gazetesi olarak hangisi anılır?|Hürriyet Daily News|Le Moniteur Ottoman|Morning Herald|Spectator|Eski adı Turkish Daily News'tir; Today's Zaman da anılır.
`);

// ---------------------------------------------------------------- Ünite 7
extraCards[7] = [
  { id: '7-x-posta', e: '💌', t: 'Postanın ayrıntıları', p: 3,
    s: ['Pul bir **koleksiyon** eşyası oldu. Postayla birlikte yapıştırmaya hazır **zarflar** ve posta kartları yayıldı.',
        'İlk posta kartının adı **açık posta kâğıdı** idi.',
        'Sonra kartlar **resimli** oldu. Bu işte Fransa, Almanya ve İsviçre öncüydü.',
        'Bu yüzden kartlara yazılanlar **standartlaştı**. Mahremiyet sorunu azaldı.',
        'İngiliz milletvekili **Henniker Heaton**’a göre ucuz posta eşi dostu buluşturur. Tıpkı e-posta gibi.',
        'Ucuz posta **imparatorluğun bütünlüğünü** simgeledi. Yeni Zelanda bunu **Victoria’nın öldüğü yıl** başlattı.'],
    x: ['Ucuz posta ayrıca **Anglo-Sakson kardeşliğinin** simgesiydi.'],
    q: 'Posta kartlarında mahremiyet sorunu neden zamanla azaldı?', a: 'Resimli kartlar çıktı ve üzerlerine yazılanlar standartlaştı',
    h: 'Resimli kartpostal çıktı. Bu yüzden yazılar standartlaştı.' },
  { id: '7-x-chappe', e: '🏗️', t: 'Chappe hattının kuruluşu', p: 3,
    s: ['Chappe’den önce **Paul Revere** yöntemi vardı. İşaret önceden belirlenir, sonra ateş yakılırdı.',
        'Ateş işaretleri **İlyada**’da, Aiskhylos’un **Agamemnon**’unda, Thukydides ve Herodotus’ta geçer.',
        '**1790**’lara kadar haberciler ve posta yetiyordu. Ateş sadece **acil durumlar** içindi.',
        'Chappe **Yasama Meclisine** başvurdu. Ağabeyi **Ignace** bu meclisin üyesiydi.',
        'Deneme hattı **Saint-Fargeau** ile **Saint-Martin-du-Tertre** arasındaydı.',
        'Kod fikrini ona **Alexander Field** gösterdi.'],
    q: 'Chappe’nin deneme hattı hangi iki yer arasındaydı?', a: 'Saint-Fargeau ile Saint-Martin-du-Tertre arasında',
    h: 'Chappe’nin ilk hattı: iki Saint arası (Saint-Fargeau – Saint-Martin).' },
  { id: '7-x-kadro', e: '👷', t: 'Optik telgrafın kadrosu', p: 4,
    s: ['**Stationnaire**’ler ara istasyonda ikişer kişi çalışırdı. Biri gözler ve söyler, öteki kolları çevirirdi. Çoğu tecrübeli askerdi.',
        '**Directeur** son istasyonda çalışırdı. Mesajı koda, kodu da mesaja çevirirdi.',
        '**Inspecteur** hattı **denetlerdi**. Her hatta iki tane vardı.',
        '1830’larda yaklaşık **1000 stationnaire**, 20 directeur ve 34 inspecteur vardı.',
        'Bu iş **yarı askeri** bir disiplin isterdi.',
        'Bunu **Napolyon** ve Restorasyon dönemi Fransa’sında bulmak zordu.'],
    q: 'Optik telgrafta mesajı koda çeviren görevliye ne denirdi?', a: 'Directeur',
    h: 'Stationnaire = çevirir. Directeur = çözer. Inspecteur = denetler.' },
  { id: '7-x-morse', e: '⚡', t: 'Morse’un fikri ve yayılan ağ', p: 4,
    s: ['Morse bu fikri Fransa’dan dönerken düşündü. **Sully** gemisindeydi.',
        'Arkadaşı **Richard Habersham**’a şöyle dedi: Fransız telgrafı iyi ama yeterince hızlı değil.',
        '“**Yıldırım** bize daha çok yardım edebilir.”',
        'ABD’de Mississippi’nin doğusu özel hatlarla bağlandı. Sadece **Florida** dışarıda kaldı.',
        '1842’de fizikçi **François Arago** itiraz etti. Ama Fransa optik hatlarda **gece iletimi** deneylerine para verdi.',
        'Kapasite büyük bir sıçrama yaptı. Maliyet çok düştü. Böylece **gerçek zamanlı bilgi** dönemi başladı.'],
    q: 'Morse telgraf fikrini nerede düşündü?', a: 'Fransa’dan dönerken Sully gemisinde',
    h: 'Morse fikrini Sully gemisinde buldu. Gemi + Mors = deniz alfabesi.' },
  { id: '7-x-osmanli', e: '🕌', t: 'Osmanlı hatları ayrıntı', p: 5,
    s: ['İlk hatlar **Edirne-Şumnu-İstanbul** ve Edirne-Filibe-Sofya-Niş hatlarıydı.',
        'Hatları **Dâhiliye Nezaretine** bağlı Telgraf Komisyonu yönetti.',
        'İlk telgrafı **M. De La Rue** çekti. Edirne-Şumnu hattı **6 Eylül 1855**’te bitti.',
        '**Fransızlar** Varna-Rusçuk hattını kendi paralarıyla yaptı. Savaştan sonra hat Osmanlı’ya verilecekti.',
        '**İngilizler** Nisan 1854’te **Varna-Balıklava** arasına 600 km denizaltı hattı döşedi.',
        '1867’de **Rumeli Hisarı**’na telgrafhane kuruldu. Osmanlı’da yılda **5 milyondan** fazla telgraf çekilirdi.'],
    x: ['Fransızların Varna-Rusçuk hattı için izin tarihi: **27 Aralık 1854**.',
        'Rumeli Hisarı telgrafhanesi, hisarlar arasına kablo çekildikten sonra kuruldu.'],
    q: 'İngilizlerin 1854’te döşediği denizaltı hattı hangi iki yer arasındaydı?', a: 'Varna ile Balıklava arasında (600 km)',
    h: 'İlk Osmanlı hattı Varna–Balıklava, 600 km (Kırım Savaşı).' },
  { id: '7-x-sunum', e: '🎩', t: 'Saraydaki gösteri ve öncüler', p: 6,
    s: ['1821’de **Ampère** galvanometreli telgrafı açıkladı. **Schilling** saray hattını kurarken öldü. Proje yarım kaldı.',
        '**1837**’de Cooke ve Wheatstone Londra’da hat kurdu. 1839’da hat 21 km ötedeki **Slough**’a ulaştı.',
        '**Chamberlain** 1839’da Morse telgrafını getirdi. Ama tamir için bindiği **gemi battı** ve öldü.',
        'Diplomat **J. P. Brown** harfleri gösterdi. Padişah şöyle dedi: “**O zaman her dilde mesaj çeker.**”',
        'Mesaj doğru gelince padişah iki kez **maşallah** dedi. Ertesi gün 13.00’te gösteri vezirlerin önünde tekrarlandı.',
        'Smith ödülü **Morse**’a yönlendirdi.'],
    q: 'Morse telgrafını 1839’da padişaha tanıtmaya gelen girişimciye ne oldu?', a: 'Cihazı tamire götürdüğü gemi batınca öldü',
    h: 'Padişah iki kez “maşallah” dedi: telgraf her dilde çeker. Chamberlain’i gemi götürdü.' },
  { id: '7-x-telefon', e: '☎️', t: 'Telefonun öncüleri', p: 7,
    s: ['**C. G. Page** bir şey buldu: Mıknatıslanan demir **galvanik müzik** üretiyordu.',
        'Frankfurtlu öğretmen **Philip Reiss** anlaşılır konuşma ilettiğini iddia etti. **Helmholtz** ise Bell’i çok etkiledi.',
        'Bell fikri 1865’te düşündü. **1874**’te insan kulağını örnek alan **fonotografı** yaptı. Patent onun doğum gününde geldi.',
        '1876’da bazıları “Telefona ihtiyaç yok” dedi. Bell **1877**’de şirket kurdu. 3 yıl sonra şirket **National Bell** oldu.',
        'İlk telefon merkezi Londra’da **Coleman Sokağında** kuruldu.',
        '**1880**’de telefon numarası fikrini **Lowell**’li bir doktor buldu.'],
    q: 'Telefonda numaralandırma sistemini kim akıl etti?', a: 'Lowell kentinden bir doktor (1880)',
    h: 'Telefon numarası fikri: Lowell’den bir doktor, 1880.' },
];
add(`
7|3|Posta|İlk posta kartlarına ne ad veriliyordu?|Açık posta kâğıtları|Avvisi|Ceride|Kod anahtarı|Posta kartları 1869'da Avustralya'da, 1870'te Almanya ve Britanya'da dolaşıma girdi.
7|3|Posta|Resimli posta kartlarının öncü ülkelerinden biri hangisidir?|İsviçre|Avustralya|Yeni Zelanda|Japonya|Fransa, Almanya ve İsviçre öncülük etti; yazılar standartlaşınca mahremiyet sorunu azaldı.
7|3|Posta|Henniker Heaton'a göre ucuz posta neyi simgeliyordu?|İmparatorluğun bütünlüğünü ve Anglo-Sakson kardeşliğini|Fransız Devrimi'ni|Sanayinin çöküşünü|Telgrafın sonunu|Heaton ucuz postanın eş dostu da buluşturacağını savundu.
7|3|Posta|Ucuz uluslararası posta ücretini Yeni Zelanda hangi yıl başlattı?|Kraliçe Victoria'nın öldüğü yıl|Pulun icat edildiği yıl|Telefonun icat edildiği yıl|Kırım Savaşı'nın başladığı yıl|İlk olan, göçmen ülkesi ABD değil, çok sayıda Britanyalı göçmeni olan Yeni Zelanda'ydı.
7|3|Optik telgraf|Chappe'den önce mesaj gönderenler hangi yöntemi kullanıyordu?|Paul Revere yöntemi|Morse kodu|Posta güvercini|Telefon|İşaret önceden düzenlenir ve göndermek için ateşe verilirdi.
7|3|Optik telgraf|Chappe 1792'de hangi kuruma başvurdu?|Ağabeyinin üyesi olduğu Yasama Meclisi'ne|Papalığa|İngiliz Parlamentosu'na|Kraliyet Derneği'ne|Bir yıl sonra Lakanal ve Romme'nin desteğiyle deneme hattı için ödenek aldı.
7|3|Optik telgraf|Chappe'nin deneme hattı nereden nereye uzanıyordu?|Saint-Fargeau'dan Saint-Martin-du-Tertre'e|Paris'ten Lille'e|Londra'dan Slough'a|Varna'dan Balıklava'ya|Deney teknik bir başarıydı; Lakanal sayesinde siyasi olarak da başarılı oldu.
7|4|Optik telgraf|1830'larda Chappe sisteminde kaç inspecteur görev yapıyordu?|34|20|1000|92|Yaklaşık 1000 stationnaire, 20 directeur ve 34 inspecteur vardı.
7|4|Optik telgraf|Optik telgraf yazın gönderilen mesajların yüzde kaçını gününde ulaştırabiliyordu?|%64|%33|%10|%98|1840'ların başındaki araştırmaya göre kışın bu oran %33'e düşüyordu.
7|4|Morse|Morse telgraf fikrini hangi gemide düşündü?|Sully|Victoria|Maginot|Great Western|Fransa'dan dönerken arkadaşı Richard Habersham'a yıldırımın daha çok yardımcı olacağını söyledi.
7|5|Elektrikli telgraf|ABD'de özel telgraf hatlarıyla hangi bölge bağlanmıştı?|Florida dışında Mississippi'nin doğusu|Florida dâhil Mississippi’nin batısı|Yalnızca Mississippi kıyısındaki liman kentleri|New England dışında Mississippi’nin doğusu|Kongre ilgisini kaybedince telgraf ABD'de özel girişim oldu.|Florida dışında Pasifik kıyısındaki eyaletler
7|5|Elektrikli telgraf|1842'de Chappe sistemine itiraz eden Fransız fizikçi kimdir?|François Arago|Claude Chappe|Ampère|Helmholtz|İtiraza rağmen Fransız meclisi optik hatlarda gece iletimi deneylerine para verdi.
7|5|Osmanlı'da telgraf|Edirne'den İstanbul'a ilk telgrafı kim çekti?|M. De La Rue|Samuel Morse|Cyrus Hamlin|J. P. Brown|19 Ağustos 1855'teki bu telgraf Fransızcaydı.
7|5|Osmanlı'da telgraf|Edirne-Şumnu hattı hangi tarihte tamamlandı?|6 Eylül 1855|19 Ağustos 1855|27 Aralık 1854|1 Ocak 1845|İstanbul-Edirne-Şumnu hattı Osmanlı başkentini Avrupa'ya bağladı.
7|5|Osmanlı'da telgraf|İngilizler 1854'te Varna ile Balıklava arasına nasıl bir hat döşedi?|600 km'lik denizaltı hattı|Optik telgraf hattı|Demiryolu hattı|Posta güvercini hattı|Hat cephe ile karargâh arasındaki askerî ihtiyaç için kuruldu.
7|5|Osmanlı'da telgraf|Rumeli Hisarı'na telgrafhane hangi yıl kuruldu?|1867|1855|1908|1839|Hisarlar arası kablodan sonra Rumeli Hisarı'na da telgrafhane açıldı.
7|6|Telgrafın tarihi|Galvanometrelerle telgrafın nasıl yapılacağını 1821'de kim açıkladı?|Ampère|Ørsted|Morse|Bell|Ørsted 1820'de elektrik akımının manyetik alan oluşturduğunu bulmuştu.
7|6|Telgrafın tarihi|Londra'dan uzanan 1839 hattı hangi tren istasyonuna gidiyordu?|Slough|Mainz|Lille|New Haven|Slough, Londra'ya 21 km uzaklıktaydı; 1845'teki katil bu hat sayesinde yakalandı.
7|6|Abdülmecit ve Morse|Morse telgrafını 1839'da padişaha tanıtmaya gelen girişimci kimdir?|Chamberlain|Smith|Hamlin|Brown|Cihazı tamire götürdüğü gemi batınca öldü ve telgraf padişaha sunulamadı.
7|6|Abdülmecit ve Morse|Telgraf harflerini gösteren diplomata Abdülmecit ne dedi?|"O zaman her dilde mesaj çeker"|"Bu iş olmaz"|"Fransızlar bunu bilmesin"|"Hemen Edirne'ye hat kurun"|Diplomat J. P. Brown işaretlerin karşılığı olan harfleri göstermişti.
7|7|Osmanlı'da telgraf|Osmanlı telgraf ağında yılda kaç telgraf çekilirdi?|5 milyondan fazla|5 bin|50 bin|500|Osmanlı telgraf ağı dünyanın en geniş ağlarından biri oldu.
7|7|Telefon|Frankfurt'ta anlaşılır konuşma ilettiğini iddia eden öğretmen kimdir?|Philip Reiss|Elisha Gray|C. G. Page|Orton|Page'in yolunu izleyen araştırmacılar sesi güçlendirmek için diyafram kullandı.
7|7|Telefon|Bell'i çok etkileyen Alman bilim insanı kimdir?|Hermann von Helmholtz|Gauss|Weber|Steinheil|Lord Salisbury 1878'de Berlin Kongresi sırasında Helmholtz'u ziyaret etti.
7|7|Telefon|Bell 1874'te insan kulağını model alan hangi aygıtı biçimlendirdi?|Fonotograf|Karbon ahize|Rotatif|Galvanometre|Bell konuşmayı elektrik dalgalarıyla iletme fikrini 1865'te düşünmüştü.
7|7|Telefon|İlk telefon merkezi Londra'da hangi sokakta açıldı?|Coleman Sokak|Fleet Street|Baker Street|Oxford Street|İlk santral ise 1878'de New Haven'da kuruldu.
7|7|Telefon|Telefonda numaralandırma sistemini 1880'de kim akıl etti?|Lowell kentinden bir doktor|Edison|Bell|Orton|İlk telefon numarası ancak 1896'da Milwaukee'de çevrildi.
7|7|Telefon|Telefonun ilk yıllarında bazıları onu neyle bağdaştırıyordu?|Kitleye yönelik eğlenceyle|Askerî şifreyle|Posta pulu ile|Matbaa ile|Bu yüzden telefon, yayıncılığın tarih öncesinde telgraftan daha büyük rol oynamış olmalı.
`);

export const extraRows = rows.map(r => r.split('|'));
