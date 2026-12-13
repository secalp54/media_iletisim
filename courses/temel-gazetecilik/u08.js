// Ünite 8 · Radyo ve Televizyon Gazeteciliği. Kaynak: temel-gazetecilik/pdf/unite8.pdf ("p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Radyo ve Televizyon Gazeteciliği',
  short: 'Konuşma şeklinde haber ve haber kavramı',
  color: '#7A5C2E',
  e: '📻',
  cards: [
    { id: '8-konusma', e: '🗨️', t: 'Konuşma şeklinde haber verme', p: 3,
      s: ['**20. yüzyılda** radyo ve televizyon yazılı basında köklü değişiklikler yarattı.',
          'Bu yeni akıma **konuşma şeklinde haber verme** denir.',
          'İzleyiciye arkadaşça ve **basit bir dille** yaklaşılır.',
          'Yerleşik haber yazma kuralları **kaldırılmadı**. Radyo ve televizyona uyarlandı.'],
      q: 'Radyo ve televizyonla gelen yeni haber verme akımına ne ad verilir?', a: 'Konuşma şeklinde haber verme',
      h: 'Radyo haberi okumaz, anlatır.' },
    { id: '8-yazili', e: '📰', t: 'Yazılı basının cevabı', p: 3,
      s: ['Radyo ve televizyon **anında** haber verme olanağı sağladı.',
          'Radyonun **hızı** ve televizyonun ses ve görüntüsü yazılı basına pahalıya mal oldu.',
          'Okur haberi gazeteden önce duymuş ya da görmüş olur.',
          'Bu yüzden gazete **derinlemesine** açıklama ve yorum vermek zorundadır.'],
      q: 'Radyo ve televizyon karşısında yazılı basın ne yapmak zorundadır?', a: 'Derinlemesine açıklama ve yorum vermek',
      h: 'Hızda kaybeden gazete, derinlikte kazanır.' },
    { id: '8-radyo', e: '📻', t: 'Radyonun gelişimi', p: 3,
      s: ['Radyo yayınları birçok ülkede **1920’lerde** başladı.',
          'Az gelişmiş ülkelere radyo **1930-1940** arasında girdi.',
          '**1927** ile II. Dünya Savaşı sonu arası radyonun **altın çağıdır**.',
          'Radyo hem **propaganda** aracı oldu hem de gazetecilikte yeni deneyler sağladı.',
          '1960’lardan sonra radyo kişinin **dostu, arkadaşı** oldu.'],
      x: ['Radyonun yeni atılımları:', 'Savaş alanından haber vermek', 'Olayları yorumlamak ve özetlemek', 'Muhabir haberlerinden yararlanmak: **eye witness news**'],
      q: 'Radyonun habercilik açısından altın çağı hangi dönemdir?', a: '1927 ile II. Dünya Savaşı sonu arası',
      h: 'Televizyon henüz denemedeyken radyo sahnenin sahibiydi.' },
    { id: '8-tv', e: '📺', t: 'Televizyonun gelişimi', p: 3,
      s: ['Televizyon **1950’den** sonra dünyada yaygınlaştı.',
          'Pek çok yazara göre televizyon **1960’ların başında** olgunluğa ulaştı.',
          'Renkli yayın, radyolink ve **uydu** ile naklen yayın televizyona üstünlük sağladı.',
          'Az gelişmiş ülkelerde ise günlük haber için en önemli araç hâlâ **radyodur**.'],
      q: 'Televizyon yayınları hangi yıldan sonra dünya düzeyinde yaygınlaştı?', a: '1950’den sonra',
      h: '1950 yayıldı, 1960 olgunlaştı.' },
    { id: '8-elestiri', e: '⚠️', t: 'Televizyona yapılan eleştiriler', p: 4,
      s: ['Televizyon için “radyonun **ölüm ilanını** yazan araç” denir.',
          'Ama her iki aracın da kendine göre **yeri ve görevi** vardır.',
          'En ağır eleştiri: Televizyonun olayları **saptırdığı** ve çarpıttığıdır.',
          'Yine de televizyon günümüzün ekrana yansıyan bir **aynasıdır**.'],
      q: 'Televizyona yöneltilen en ağır eleştiri nedir?', a: 'Gerçekleri haber yaparken olayları saptırması ve çarpıtması',
      h: 'Ekran ayna olabilir, ama ayna da çarpıtabilir.' },
    { id: '8-zaman', e: '⏱️', t: 'Zaman sınırı ve zamanlama', p: 4,
      s: ['Gazetenin sorunu **yer**, radyo ve televizyonun sorunu **zamandır**.',
          'Gazete sayfa ekleyebilir. Ama günün saatleri **değişmez**.',
          'Radyoda zamanlama televizyona göre **daha kolaydır**.',
          'Televizyonda sese ek olarak **görüntünün** süresi de hesaplanır.',
          'Ses ve görüntü yayından önce **kurgulanır**.'],
      x: ['Haber metinleri zamana göre ayarlanmış kâğıtlara yazılır.', 'Spikerin elinde ses ve görüntü sürelerini gösteren metinler bulunur.'],
      q: 'Yazılı basındaki yer sorunu radyo ve televizyonda neye dönüşür?', a: 'Zaman sorununa',
      h: 'Gazete: kaç sütun? Radyo-TV: kaç saniye?' },
    { id: '8-tarih', e: '📜', t: 'Haberin tarihi', p: 4,
      s: ['**Mısır**’da **MÖ 1750’lerde** resmî bir gazete yayımlandı.',
          'Bilgilerin elle yazılıp satılmasına ilk kez **14. yüzyıl** sonunda Venedik’te rastlandı.',
          'Venedik’te bu el yazmalarına **avvisi** dendi.',
          'Hollandalılar bunlara **zeytungen** adını verdi.',
          '17. yüzyıldan itibaren Avrupa’da bilgi derlemek **süreli** bir yayına dönüştü.'],
      x: ['Elle yazılmış haber mektupları: nouvelles a la main', '19. yüzyıl ortasında uygulama uluslararası alana yayıldı.'],
      q: 'Venedik’te elle yazılan haber bültenlerine ne ad verildi?', a: 'Avvisi',
      h: 'Venedik avvisi, Hollanda zeytungen.' },
    { id: '8-olay', e: '🎬', t: 'Haber ve olay ilişkisi', p: 5,
      s: ['**Olay**, olguların belirli bir yer ve zamanda geçmesi sürecidir.',
          'Olay bir **eylem**, bir **söylem** ya da ikisi birden olabilir.',
          'Olayın haber olması için onu **gözlemleyen** biri gerekir.',
          'Gözlemleri iletmek haber üretmektir. **Yorum** eklemek haber değildir.',
          'Gazetecilikte haber, olayın **hikâyesi** ya da özetidir.'],
      q: 'Bir olayın haber olmaya aday olması için ne gerekir?', a: 'Onu gözlemleyen birinin olması',
      h: 'Gören yoksa haber de yok.' },
    { id: '8-schramm', e: '🧠', t: 'Wilbur Schramm’ın tanımı', p: 5,
      s: ['Amerikalı yazar **Wilbur Schramm** haber-olay ilişkisini tanımladı.',
          'Ona göre haber bir **olay değildir**.',
          'Haber, olay olduktan sonra **algılanabilen** bir olgudur.',
          'Haber olayın esas çerçevesi içinde **yeniden kurulmasıdır**.',
          'Gazeteci olayı **kendi algıladığı** ölçüde haber yapar.'],
      q: 'Schramm’a göre haber nedir?', a: 'Olay olduktan sonra algılanabilen ve yeniden kurulan bir olgu',
      h: 'Haber olayın kopyası değil, yeniden kurulmuş hâlidir.' },
    { id: '8-gozlem', e: '👀', t: 'Hemen görülen olaylar', p: 5,
      s: ['Gazeteci olayı çoğu zaman **olurken** izleyemez.',
          'Genellikle olay **olduktan sonra** bilgi ve görüntü toplanır.',
          'Bazı olaylara toplumun büyük kesimi **hemen tanık** olur.',
          'Diğer olaylarda gazetecinin **gözlemciliği** ve dikkati öne çıkar.'],
      x: ['Hemen tanık olunan olaylar:', 'Sel, deprem, toprak kayması', 'Büyük kazalar ve yangınlar', 'Askerî darbeler ve grevler'],
      q: 'Aşağıdakilerden hangisi toplumun hemen tanık olabileceği bir olaydır?', a: 'Deprem',
      h: 'Deprem herkesin gözü önünde, diğerleri gazetecinin gözüyle.' },
    { id: '8-news', e: '🧭', t: 'Haberin işlevi', p: 6,
      s: ['**Haber**, günlük yaşamda değişikliğe neden olan gelişmeler zinciridir.',
          '**News** kelimesinin dört yönün baş harflerinden oluştuğu bilinir.',
          'Bu yüzden haber “**her yönde** meydana gelen olaylar” olarak da tanımlanır.',
          'Haber kişileri bilgilendirir, eğitir, eğlendirir ve **eyleme** yöneltir.'],
      x: ['N: North, yani Kuzey', 'E: East, yani Doğu', 'W: West, yani Batı', 'S: South, yani Güney'],
      q: 'İngilizce news kelimesinin hangi kelimelerin baş harflerinden oluştuğu bilinir?', a: 'North, East, West, South',
      h: 'NEWS = dört yönden gelen olaylar.' },
    { id: '8-kaynak', e: '⭐', t: 'Haberlere kaynak olan gelişmeler', p: 6,
      s: ['Bireyin bulunduğu her yerde haber olabilecek **olaylar** gelişir.',
          'Kitle iletişim araçları toplumun **kahramanlarını** ve düşmanlarını belirleyebilir.',
          'Sürekli bilgi akışıyla **toplumsal değişimi** gerçekleştirebilirler.'],
      x: ['Yenilik, güncellik, olağan dışılık', 'Başarı, başarısızlık, çatışma', 'Felaket, afet, ölüm', 'Yakınlık, uzaklık ve yerellik'],
      q: 'Kitle iletişim araçları sürekli bilgi akışıyla neyi gerçekleştirebilir?', a: 'Toplumsal değişimi',
      h: 'Hayatın her köşesi bir haber kaynağı.' }
  ],
  timeline: [
    [-1750, 'MÖ 1750’ler', 'Mısır’da resmî bir gazete yayımlandı'],
    [1390, '14. yüzyıl sonu', 'Venedik’te bilgiler elle yazılıp satıldı'],
    [1490, '15. yüzyıl sonu', 'Venedik’te avvisi adlı el yazmaları çıktı'],
    [1920, '1920’ler', 'ABD ve Avrupa’da radyo haber yayınları başladı'],
    [1927, '1927', 'Radyonun altın çağı başladı'],
    [1950, '1950', 'Televizyon dünyada yaygınlaştı'],
    [1960, '1960’lar', 'Televizyon olgunluğa ulaştı, altın çağına girdi']
  ],
  pairs: [
    ['Avvisi', 'Venedik el yazmaları'], ['Zeytungen', 'Hollanda el yazmaları'], ['Wilbur Schramm', 'Haber-olay tanımı'], ['NEWS', 'Dört yön'],
    ['Eye witness news', 'Muhabir haberleri'], ['Yazılı basın', 'Yer sorunu'], ['Radyo ve TV', 'Zaman sorunu'], ['Mısır', 'MÖ 1750 resmî gazete']
  ]
};

export const rows = `
8|3|Konuşma|Radyo ve televizyonla benimsenen yeni haber akımına ne ad verilir?|Konuşma şeklinde haber verme|Sarı gazetecilik|Magazin gazeteciliği|Araştırmacı gazetecilik|Bu akım konuşma şeklinde haber vermedir.
8|3|Konuşma|Konuşma şeklinde haber vermede izleyiciye nasıl yaklaşılır?|Arkadaşça ve basit bir dille|Resmî ve ağır bir dille|Yabancı terimlerle|Sadece rakamlarla|İzleyiciye arkadaşça ve basit bir dille yaklaşılır.
8|3|Konuşma|Konuşma şeklinde haber verme yerleşik haber yazma kurallarını ne yaptı?|Radyo ve televizyona uyarladı|Tamamen kaldırdı|Yasakladı|Değiştirmeden bıraktı ve kullanmadı|Kurallar kaldırılmadı, uyarlandı.
8|3|Yazılı|Radyo ve televizyon karşısında yazılı basın ne sunmak zorundadır?|Derinlemesine açıklama ve yorum|Olayı sadece zaman sırasıyla ve kısa başlıklarla sıralama|Rakip yayınlardaki kısa haberleri aynı sırayla tekrar etme|Haberin bağlamını vermeden yalnızca görsel malzemeyi çoğaltma|Yazılı basın derinlik ve yorum sunmak zorundadır.|Yayın hızını artırmak için yorum ve nedenleri tamamen kaldırma
8|3|Radyo|Radyo yayınları pek çok ülkede hangi yıllarda başladı?|1920’lerde|1880’lerde|1950’lerde|1970’lerde|Radyo yayınları 1920’lerde başladı.
8|3|Radyo|Az gelişmiş ülkelerde radyonun topluma girişi ne zaman oldu?|1930-1940 arasında|1900-1910 arasında|1960-1970 arasında|1980’lerde|Az gelişmiş ülkelere radyo 1930-1940 arasında girdi.
8|3|Radyo|Radyonun olgunluk çağı hangi dönemdir?|1927 ile II. Dünya Savaşı sonu arası|1900-1910|1970-1990|2000 sonrası|Radyo 1927 ile savaş sonu arasında olgunluk çağını yaşadı.
8|3|Radyo|Radyonun haber vermede etkin olmasını ne sağladı?|Televizyonun henüz deneme aşamasında olması|Gazetelerin kapanması|İnternetin çıkması|Uyduların yaygınlaşması|Televizyon deneme aşamasındayken radyo öne çıktı.
8|3|Radyo|Televizyon haberciliğinin temelini oluşturan, muhabir haberlerinden yararlanma yöntemine ne denir?|Eye witness news|Breaking news|Fake news|Soft news|Bu yöntem eye witness news olarak bilinir.
8|3|Radyo|1960’lardan itibaren radyo kişi için ne oldu?|Dostu ve arkadaşı|Düşmanı|Sadece süs eşyası|Yasak bir araç|Radyo kişinin dostu ve arkadaşı oldu.
8|3|TV|Televizyon yayınları hangi yıldan sonra dünyada yaygınlaştı?|1950|1920|1980|1900|Televizyon 1950’den sonra yaygınlaştı.
8|3|TV|Pek çok yazara göre televizyon ne zaman olgunluğa ulaştı?|1960’ların başında|1930’larda|1990’larda|1920’lerde|Televizyon 1960’ların başında olgunlaştı.
8|3|TV|Az gelişmiş ülkelerde günlük haber almanın en önemli aracı hangisidir?|Radyo|Televizyon|Dergi|İnternet|Az gelişmiş ülkelerde radyo en önemli araçtır.
8|4|TV|Televizyon için hangi ifade kullanılır?|Radyonun ölüm ilanını yazan araç|Gazetenin kurucusu|Radyonun öncüsü|Dergilerin atası|Televizyon için radyonun ölüm ilanını yazan araç denir.
8|4|TV|Televizyona yöneltilen en ağır eleştiri nedir?|Olayları saptırması ve çarpıtması|Çok pahalı olması|Renkli olması|Çok yavaş olması|En ağır eleştiri olayları saptırmasıdır.
8|4|TV|Ünitede televizyon neye benzetilir?|Günümüzün ekrana yansıyan aynasına|Bir kaleye|Bir köprüye|Bir hapishaneye|Televizyon günümüzün ekrana yansıyan aynasıdır.
8|4|Zaman|Yazılı basın için yer sorunu radyo ve televizyonda neye dönüşür?|Zaman sorununa|Renk sorununa|Kâğıt sorununa|Dağıtım sorununa|Radyo ve televizyonda sorun zamandır.
8|4|Zaman|Haberleri zamanlamak hangi araçta daha kolaydır?|Radyo|Televizyon|İkisi eşit|Hiçbiri|Radyoda zamanlama televizyona göre daha kolaydır.
8|4|Zaman|Televizyonda zamanlama neden daha zordur?|Sese ek olarak görüntünün süresi de hesaplanır|Spiker yoktur|Ses kullanılmaz|Yayın kısa sürer|Televizyonda görüntünün süresi de eklenir.
8|4|Zaman|Radyo ve televizyon haber metinleri nereye yazılır?|Zamana göre ayarlanmış kâğıtlara|Gazete sayfalarına|Duvarlara|Hiçbir yere|Metinler zamana göre ayarlanmış kâğıtlara yazılır.
8|4|Tarih|Mısır’da resmî bir gazete ne zaman yayımlandı?|MÖ 1750’lerde|MS 1750’lerde|MÖ 500’lerde|MS 1450’lerde|Mısır’da MÖ 1750’lerde resmî bir gazete yayımlandı.
8|4|Tarih|Bilgilerin elle yazılarak satılmasına ilk kez nerede rastlandı?|Venedik|Paris|Londra|İstanbul|İlk kez Venedik’te rastlandı.
8|4|Tarih|Venedik’te elle yazılmış haber bültenlerine ne ad verildi?|Avvisi|Zeytungen|Gazette|Takvim|Venedik’te bunlara avvisi dendi.
8|4|Tarih|Hollandalıların el yazması haber bültenlerine verdiği ad nedir?|Zeytungen|Avvisi|Courant|Nouvelles|Hollandalılar zeytungen adını verdi.
8|4|Tarih|Elle yazılmış haber mektuplarının Fransızca adı nedir?|Nouvelles a la main|Avvisi|Zeytungen|Journal|Bunlara nouvelles a la main denir.
8|5|Olay|Olguların belirli bir yer ve zamanda geçmesi sürecine ne denir?|Olay|Haber|Yorum|Söylem|Bu süreç olaydır.
8|5|Olay|Bir olay ne zaman haber olmaya adaydır?|Gözlemleyen biri varsa|Yalnızca yayımlanmış bir bültenden alınırsa|Bütün ayrıntıları önceden resmî olarak onaylanmışsa|Daha önce başka bir gazete tarafından manşet yapılmışsa|Gözlemleyen varsa olay haber adayıdır.|Sadece kurumun haber arşivinde önceden kayıtlıysa
8|5|Olay|Haber üretmek ne demektir?|Gözlemleri ve duyumları iletmek|Yorum yapmak|Değerlendirme eklemek|Tahmin yürütmek|Haber üretmek gözlemleri iletmektir, yorum değil.
8|5|Olay|Gazetecilikte haber genellikle nasıl tanımlanır?|Olayın hikâyesi ya da özeti|Gazetecinin görüşü|Reklam metni|Okur mektubu|Haber olayın hikâyesi ya da özetidir.
8|5|Schramm|“Haber bir olay değildir” diyen Amerikalı yazar kimdir?|Wilbur Schramm|Pulitzer|Hearst|Lasswell|Bu tanım Wilbur Schramm’a aittir.
8|5|Schramm|Schramm’a göre haber nedir?|Olayın esas çerçevesi içinde yeniden kurulması|Olayın kendisi|Gazetecinin yorumu|Bir reklam|Haber olayın yeniden kurulmasıdır.
8|5|Gözlem|Aşağıdakilerden hangisi toplumun hemen tanık olabileceği bir olaydır?|Sel|Gizli görüşme|Kapalı toplantı|İç yazışma|Sel gibi doğal olaylara hemen tanık olunur.
8|6|İşlev|News kelimesinin baş harfleri neyi ifade eder?|Dört yönü|Dört mevsimi|Dört gazeteyi|Dört ülkeyi|North, East, West ve South yani dört yöndür.
8|6|İşlev|Haber “her yönde meydana gelen olaylar” olarak neden tanımlanır?|News kelimesi dört yönün baş harflerinden oluştuğu için|Haberler sadece kuzeyden geldiği için|Gazeteler dört sayfa olduğu için|Haber dört dakika sürdüğü için|News kelimesi dört yönden gelir.
8|6|İşlev|Aşağıdakilerden hangisi haberin kişiler üzerindeki etkilerinden biridir?|Eyleme yöneltir|Uyutur|Hiç etkilemez|Sadece korkutur|Haber kişileri eyleme yöneltebilir.
8|6|İşlev|Kitle iletişim araçları sürekli bilgi akışıyla neyi gerçekleştirebilir?|Toplumsal değişimi|Hava durumunu|Doğal afetleri|Nüfus artışını|Sürekli bilgi akışı toplumsal değişimi sağlayabilir.
`;
