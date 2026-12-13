// Ünite 8 · Radyo. Kaynak: mediaTarihi/MI107_unite8.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 8,
  title: 'Radyo',
  short: 'Sesli gazete',
  color: '#6B5B95',
  e: '📻',
  cards: [
    { id: '8-aile', e: '🏠', t: 'Radyo neyi değiştirdi?', p: 3,
      s: ['Radyo yeni bir alışkanlık yarattı: **akşam evde ailece dinlemek**.',
          'Bu yeri daha sonra **televizyona** bırakacaktı.',
          'Radyo, **reklamla** para kazanmanın yeni yollarına öncülük etti.',
          'Devletle ilişki sorununu da **sinemadan daha açık** biçimde ortaya koydu.'],
      q: 'Radyonun yarattığı yeni kullanım alanı nedir?', a: 'Akşam evde ailenin toplu olarak dinlemesi',
      h: 'Radyo = akşam ailece; sonra yerini TV aldı.' },
    { id: '8-model', e: '⚖️', t: 'İki model: ticari ve eğitsel', p: 3,
      s: ['Radyoda iki model vardı. **Ticari modelde** oyun, müzik ve eğlence öne çıkar.',
          '**Eğitsel model** ise gelişmiş kültürün kurallarına değer verir.',
          'Radyo haberleri her ülkenin siyasi kültürüne uymalıydı. Bunun için bir **kontrol sistemi** gerekti.',
          'Bu haberlere **sesli gazete** denirdi.',
          'Yazılı basınla da bir **modus vivendi**, yani karşılıklı anlaşma yapmalıydı.',
          'Bu yüzden 1950’den önce **batılı ülke sayısı kadar** farklı radyo modeli oluştu.'],
      q: 'Radyonun yazılı basınla yaptığı karşılıklı anlaşmaya ne denir?', a: 'Modus vivendi',
      h: 'Modus vivendi = birlikte yaşama yolu.' },
    { id: '8-tanim', e: '📡', t: 'Radyo yayını nedir?', p: 3,
      s: ['**Radyo yayını**, bir olayın ya da iletinin topluma **ses yoluyla** aktarılmasıdır. Bu ileti ses ya da müzik olabilir.',
          'Bu aktarma **elektromanyetik dalgalarla** yapılır. Bu dalgalara **Hertz dalgaları** da denir.',
          'Sinyaller **boşlukta** yayılır. Özel alıcılarla dinlenir.',
          'İngilizcede Radio Broadcasting, Fransızcada Radio Diffusion, Almancada Hörren denir.',
          'Bu tanım **Aysel Aziz**’e aittir. 1976’da yapılmıştır.'],
      q: 'Radyo yayını hangi dalgalar aracılığıyla yapılır?', a: 'Elektromanyetik (Hertz) dalgalar',
      h: 'Radyo = Hertz’in dalgası + kulak. İng. Broadcasting, Fr. Diffusion, Alm. Hörren (hören = duymak).' },
    { id: '8-dort', e: '👨‍🔬', t: 'Radyonun dört bilim insanı', p: 3,
      s: ['Radyo **tek bir kişinin** buluşu değildir.',
          'Dört önemli isim vardır: **Maxwell**, **Hertz**, Marconi ve Lee de Forest.',
          'Bazı kişiler aynı buluşu başka ülkelerde, aynı zamanda ve **birbirinden habersiz** yaptı.',
          'Bu yüzden ilk buluşun kime ait olduğu konusunda kaynaklar **anlaşamaz**.',
          'Çalışmalar **1860’lardan önce** başladı. Yayınlar ise **1920’lerde** başladı.'],
      q: 'Radyo tekniğine katkı veren dört temel isim kimlerdir?', a: 'Maxwell, Hertz, Marconi ve Lee de Forest',
      h: 'M-H-M-F: Maxwell, Hertz, Marconi, Forest.' },
    { id: '8-maxwell', e: '🌊', t: 'Maxwell ve Hertz', p: 3,
      s: ['**James Clerk Maxwell** **1860**’ta radyo dalgalarının varlığını buldu.',
          'Ona **telsizin ilim babası** denir.',
          'Alman **Heinrich Hertz** 1886’da bunu deneyle kanıtladı. O sırada **26 yaşındaydı**.',
          'Hertz, titreşimlerin **ışık hızıyla** yayıldığını gösterdi.',
          'Bu dalgalar onun adını taşır.'],
      q: '“Telsizin ilim babası” kimdir?', a: 'James Clerk Maxwell (1860)',
      h: 'Maxwell buldu, Hertz kanıtladı.' },
    { id: '8-marconi', e: '🚢', t: 'Marconi ve deniz', p: 3,
      s: ['İtalyan **Guglielmo Marconi** babasının çiftliğinde deneyler yapıyordu.',
          '1896’da sinyali yaklaşık 1 mil uzağa gönderdi. **1897**’de İngiltere’de **55 km** uzağa gönderdi.',
          '1901-1902’de sinyal okyanusu aştı. **Cornwall** ile **Newfoundland** arasında iletildi.',
          'Bu buluş ilk olarak **deniz haberleşmesinde** kullanıldı.',
          '**Republic** gemisi 1910’da, **Titanic** 1912’de battı. Telsiz sayesinde daha az kişi öldü. Bu yüzden telsizin ünü arttı.',
          '**1906**’da Marconi müziği ve sözü telsizle aktardı.'],
      q: 'Marconi’nin buluşu ilk olarak hangi alanda kullanıldı?', a: 'Deniz haberleşmesinde',
      h: 'Titanic batınca telsizin değeri anlaşıldı.' },
    { id: '8-forest', e: '💡', t: 'Lee de Forest: “Radyonun babası”', p: 3,
      s: ['**Lee de Forest** 1907’de **boşluk tüpünü** buldu. Buna vacuum triod denir.',
          '**1909**’da **Eyfel Kulesine** yerleştirdiği antenle deneme yaptı.',
          'Bu tüp, İngiliz **Ambrose Fleming**’in radyo lambalarının geliştirilmiş hâliydi.',
          'Almanya’da **AEG**, Siemens-Halske ve **Telefunken** bu tüpleri güçlendirdi.',
          'Ünitede Lee de Forest bir **Fransız teknisyen** olarak geçer.'],
      q: '“Radyonun Babası” diye kime denir?', a: 'Lee de Forest',
      h: 'Maxwell = telsizin ilim babası; Forest = radyonun babası.' },
    { id: '8-ilkyayin', e: '🎙️', t: 'İlk denemeler', p: 4,
      s: ['Telsiz önce **gemiden gemiye** kullanıldı. Sonra **gemiden karaya** kullanıldı.',
          'ABD 1910’da **Telsiz Gemi Yasası**’nı çıkardı. Avrupa’da ilk düzenli telsiz **1914**’te Almanya’da kuruldu.',
          'De Forest, tenor **Caruso**’nun konserini canlı yayınladı. Konser **Metropolitan Operası**’ndaydı.',
          '1916’da De Forest **Bronx**’taki istasyondan **başkanlık seçimi** haberlerini verdi.',
          '**1917**’de Almanya cephedeki askerlere **müzik** yayını denedi.'],
      q: 'ABD’de telsiz haberleşmesini düzenleyen 1910 yasası hangisidir?', a: 'Telsiz Gemi Yasası',
      h: 'GEMİ önce: gemiden gemiye, sonra karaya. 1910 Gemi Yasası, 1914 Almanya.' },
    { id: '8-1921', e: '🌍', t: 'Yayın 1921-1922’de başlar', p: 4,
      s: ['Radyo yayını **1921-1922**’de bütün sanayileşmiş ülkelerde **hemen hemen aynı anda** başladı.',
          'Sebebi şuydu: Savaşta şirketlerin üretimi büyümüştü. Savaştan sonra **sivil pazara** yönelmek zorundaydılar.',
          'Radyoya ilk ilgi gösterenler **radyo amatörleriydi**.',
          'Fransa’da 1910’dan beri Eyfel’den günde iki kez **saat**, hava ve **borsa** bülteni yayınlanıyordu. Savaşta bu yayın kesildi.',
          'De Forest ise oyun dışında kaldı. Çünkü büyük şirketler onun **patentlerine** para ödemek istemedi.'],
      x: ['Bröve = **patent**, yani buluşun sahiplik belgesi.'],
      q: 'Radyo yayını tüm sanayileşmiş ülkelerde hangi yıllarda başladı?', a: '1921-1922',
      h: '21-22: radyo her yerde aynı anda doğdu. Savaş bitti, fabrikalar ‘sivile sat’ dedi.' },
    { id: '8-rca', e: '🇺🇸', t: 'Amerikan radyosu: RCA ve Westinghouse', p: 4,
      s: ['ABD hükümeti ve ordu radyo iletişimini kontrol etmek istedi. Bu yüzden tamamen Amerikan bir şirket kurdurdu: **RCA**.',
          'RCA **telsiz** işini tek başına elinde tuttu. **ATT** ise kablo işini tuttu.',
          '**Westinghouse** şöyle dedi: “Alıcı satmak için program yapmalıyız.”',
          'İlk istasyon **1921**’de **Pittsburgh**’ta kuruldu. Ertesi yıl New York ve Chicago’da kuruldu.',
          '**1923**’te ABD’de **600 istasyon** vardı.',
          'Bunların **yüzde 40**’ı elektrik malzemesi şirketlerinindi.'],
      q: 'Westinghouse’un ilk radyo istasyonu nerede ve ne zaman kuruldu?', a: '1921’de Pittsburgh’ta',
      h: 'W-P: Westinghouse, Pittsburgh.' },
    { id: '8-grup', e: '🧩', t: 'Telephone group ve radio group', p: 4,
      s: ['Radyo şirketleri iki gruba ayrıldı.',
          '**Telephone group** ATT’nin çevresindeki gruptu. İşini **bağlantı ve teknik araç** sağlamak olarak gördü.',
          '**Radio group** ise radyo yayınını **alıcı satmak** için bir fırsat olarak gördü.',
          'Sanayiciler, **gazeteler**, büyük mağazalar ve kiliseler de istasyon açtı.'],
      q: 'Radyo yayınını alıcı satma fırsatı olarak gören şirket grubuna ne denir?', a: 'Radio group',
      h: 'Telefoncu kabloyu düşünür, radyocu satışı. Telephone = bağlantı, Radio = alıcı satışı.' },
    { id: '8-reklam', e: '💵', t: 'Reklamla büyüyen radyo', p: 5,
      s: ['İki dünya savaşı arasında **ABD**’de radyo **reklam** parasıyla büyüdü.',
          'Reklam ajansları istasyonlara **hem müşteri hem program** getirdi. Saatleri **pazar değerine** göre sattılar.',
          '1920’lerin en büyük radyo reklam ajansı **J. Walter Thompson Company** idi.',
          'O dönemin en güçlü radyo ağı **NBC** idi.',
          'Basın dergisi **Printers’ Ink** 1922-1926 arasında radyo reklamına **karşı** yazdı.',
          'Çünkü ajansların **basılı medyayla** sıkı bir ilişkisi vardı.'],
      q: '1920’lerde ABD’nin en büyük radyo reklam ajansı hangisidir?', a: 'J. Walter Thompson Company',
      h: 'Printers’ Ink = matbaa mürekkebi; gazeteci dergisi radyoya kızdı. JWT + NBC el ele.' },
    { id: '8-ajans', e: '📊', t: 'Reklam ajanslarının tarihi', p: 5,
      s: ['Modern reklam ajansları 19. yüzyılın son üçte birinde **İngiltere ve ABD**’de doğdu.',
          'İngiliz ajansları **1900**’de birleşti. Adları **Reklamları Koruma Topluluğu** oldu.',
          '**1931**’de satışları doğrulayan bir büro kuruldu: **Dolaşımın Yönetim Bürosu**.',
          '**1924**’te bir ahlak kuralı geldi. Reklam **basit ve abartısız** olmalıydı.',
          '1935’te en çok reklamı **tıbbi ürünler** verdi: yüzde 30. Tuvalet eşyası yüzde 21 ile ikinciydi.',
          'ABD’de reklam **marka** kavramıyla modernleşti. 1867’de 50 milyon dolar harcandı. 1900’de bu sayı **10 katına** çıktı.'],
      q: '1935 İngiltere’sinde en çok reklam veren sektör hangisidir?', a: 'Tıbbi uzmanlıklar (%30)',
      h: '1931 = Satış doğrulama bürosu. Reklam listesi: İLAÇ önde (yüzde 30), sonra SABUN-tuvalet (yüzde 21).' },
    { id: '8-avrupa', e: '🇪🇺', t: 'Avrupa radyoları', p: 5,
      s: ['Avrupa, ABD’nin ticari ve eğlence modelini izlemedi. İstasyonları devlet **farklı derecelerde** kontrol etti.',
          '**Rusya** ve Doğu Avrupa’da radyoyu devlet görevlileri kullandı.',
          '**İtalya**, İsveç ve İsviçre’de devletin de ortak olduğu **özel gruplar** vardı.',
          '**Almanya**, Hollanda ve İngiltere’de kamu kurumları vardı. Bunlar kâğıt üstünde bağımsızdı. Ama son söz devletindi.',
          '**Fransa ve Belçika**’da kamu ve özel istasyonlar birlikteydi. Buna **karma sistem** denir. Lüksemburg Radyosu ise bir istisnaydı.',
          'Radyolar çoğunlukla **vergi** ile finanse edildi. Reklam varsa da ücretli ilan biçimindeydi.'],
      x: ['Lüksemburg Radyosu **1931**’de kuruldu.'],
      q: 'Fransa ve Belçika’da savaşa kadar nasıl bir radyo sistemi vardı?', a: 'Kamu ve özel istasyonları birleştiren karma sistem',
      h: 'FB = Fransa-Belçika = karma.' },
    { id: '8-alman', e: '🇩🇪', t: 'Alman modeli', p: 6,
      s: ['Almanya’da sanayinin ihtiyacı ve devletin kontrol isteği birleşti.',
          'Bu yüzden önce **Weimar**, sonra **Nazi** düzeni oluştu.',
          'Radyonun durumunu **1892 telgraf kanunu** düzenledi. Bu kanun **1908**’de radyo için de onaylandı.',
          'Pazarı üç firma paylaştı: **Lorenz**, Huth ve **Telefunken**.',
          '**1918**’de Rus istasyonları amatörlerden **Kiel denizcilerinin** haberlerini istedi.',
          '**1920**’de borsa ve **tahıl fiyatları** veren bir haber servisi kuruldu. Enflasyon döneminde bu çok önemliydi.'],
      q: 'Alman radyo pazarını paylaşan üç firma hangileridir?', a: 'Lorenz, Huth ve Telefunken',
      h: 'L-H-T: Lorenz, Huth, Telefunken. ‘Leblebi Hep Taze’.' },
    { id: '8-saat', e: '⏰', t: 'Kitap ve Basın, Alman Saati', p: 6,
      s: ['**Mayıs 1923**’te hükümet siyasi amaçla bir istasyon kurdu. Adı **Kitap ve Basın** idi.',
          'Krizden sonra Kitap ve Basın ile **Alman Saati** birleşti. İkisi **Postaya** bağlandı.',
          'Ekim 1923’te plak şirketi **Vox**, **Berliner Radiostunde**’yi kurdu.',
          'Her istasyonun sermayesinin **yarısı Postanın**, yarısı girişimci grupların oldu.',
          'Bütün yerel istasyonlar **1924**’te yayına başladı.'],
      x: ['Kitap ve Basın istasyonunun Almanca adı: **Buch und Presse**.'],
      q: 'Plak şirketi Vox’un kurduğu radyo hangisidir?', a: 'Berliner Radiostunde',
      h: 'Vox = plak şirketi, ses (vox = ses). Sermaye yarı yarıya: Posta + girişimci.' },
    { id: '8-rrg', e: '🏛️', t: 'RRG ve devlet radyosu', p: 6,
      s: ['1926 sonunda ilk yayın sözleşmesi yapıldı. Teknik işler **postaneye**, siyasi içerik **İçişleri Bakanlığına** verildi.',
          'Dokuz bölgesel ve iki merkezi kurum vardı. Merkezi kurumlar **Dradag** ve **Deutsche Welle** idi.',
          'Hepsi **RRG**’ye bağlıydı. RRG, Reichs Rundfunk Gesellschaft demektir. Yani Hükümet Yayın Şirketi.',
          'Alman radyosu **1926**’da bir devlet radyosuydu. Ama devlet içeriği **1932**’de belirlemeye başladı.',
          '1926’da Berlin’de **138 metrelik** bir radyo kulesi vardı. Almanya’da **1.205.310** dinleyici vardı.',
          '**22 Ocak 1931**’de abone ücretleriyle **Alman Radyo Evi** yapıldı.'],
      q: 'RRG’nin açılımı nedir?', a: 'Reichs Rundfunk Gesellschaft (Hükümet Yayın Şirketi)',
      h: 'RRG = Reich’ın Radyo Grubu. 9 bölge + 2 merkez = 11 kurum.' },
    { id: '8-1932', e: '📜', t: '1932 reformu', p: 7,
      s: ['**31 Temmuz 1932**’de **Hitler** ilk radyo konuşmasını yaptı.',
          'Bir uzlaşma yapıldı. **Özel sermaye** radyodan çıkarılacaktı.',
          'Radyo eyaletlerin ve hükümetin olacaktı.',
          'Bu kararlar **18 Kasım 1932**’de yürürlüğe girdi.',
          'RRG devlete geçti. **Devlet denetmenleri** programları kontrol etti.'],
      q: 'Alman radyosunda özel sermayeyi çıkaran kararlar hangi tarihte yürürlüğe girdi?', a: '18 Kasım 1932',
      h: 'Hitler önce mikrofona (Temmuz 32), sonra iktidara (Ocak 33). Kasım 32: özel sermaye dışarı.' },
    { id: '8-goebbels', e: '📢', t: 'Goebbels ve halk alıcısı', p: 7,
      s: ['**30 Ocak 1933**’te Nazi partisi NSDAP iktidara geldi. Radyo **Goebbels**’in bakanlığına geçti.',
          '**13 Mart 1933**’te Halkı Aydınlatma ve Propaganda Bakanlığı kuruldu. Kısa adı **RMVP** idi.',
          'Yoksul evlere ulaşmak için ucuz bir radyo yapıldı. Adı **Volksempfänger 301** idi. Fiyatı 76 Reichsmark’tı.',
          '**301** sayısı **30 Ocak**’ı hatırlatır. Bu, Nazilerin iktidarı aldığı tarihtir.',
          'Radyo **18 Ağustos 1933**’te tanıtıldı.',
          'Bu radyolarla **yabancı yayınlar** dinlenemiyordu.'],
      x: ['Volksempfänger = **halk alıcısı**.'],
      q: 'Volksempfänger 301’deki “301” neyi hatırlatır?', a: '30 Ocak 1933, Nazilerin iktidarı aldığı tarih',
      h: '301, yani 30.1, yani 30 Ocak.' },
    { id: '8-hitler', e: '🗣️', t: 'Hitler’in sesi', p: 7,
      s: ['**1933**’te Hitler’in **50 konuşması** radyoda yayınlandı.',
          'Hitler çok sessiz başlar, **bağırarak** bitirirdi. İnsanların duygularına seslenirdi.',
          '**1000 yıl** sürecek bir imparatorluk vaat etti.',
          '**1936 Berlin Olimpiyatları** yayını radyo satışlarını artırdı.',
          '1938’de Viyana radyosu da bağlandı. **1 Ocak 1939**’da yayınların adı **Großdeutscher Rundfunk** oldu.',
          'Partilere reklam yasaktı. Ama **bakanların konuşmaları** bu yasağa girmedi.'],
      q: '1 Ocak 1939’da Alman radyo yayınlarının adı ne oldu?', a: 'Großdeutscher Rundfunk',
      h: '50 konuşma, 1000 yıl vaadi. Fısıltıyla başla, bağırarak bitir.' },
    { id: '8-program', e: '🎼', t: 'Savaş öncesi programlar', p: 7,
      s: ['**1 Mayıs programı** 08.50’den 01.00’e kadar sürdü.',
          'Bu programda 1 saatlik müzik dışında hep **konuşma** vardı.',
          'Amaç **Almanya’nın büyüklüğünü** insanların kafasına yerleştirmekti.',
          '**1934**’te müzik arttı, konuşma azaldı.',
          'Ama sadece **Alman müziği** çalındı. Yahudi ve yabancı olan her şey çıkarıldı.',
          '**10 Kasım 1938**’de Hitler basından savaşa **psikolojik hazırlık** yapmasını istedi.'],
      q: '1934’te Alman radyosunda yayın dengesi nasıl değişti?', a: 'Müzik yayınları arttı, sözel yayınlar azaldı',
      h: '1933 = hep konuşma, 1934 = hep müzik (ama sadece Alman müziği).' },
    { id: '8-gleiwitz', e: '💥', t: 'Gleiwitz: savaş radyoda başladı', p: 8,
      s: ['II. Dünya Savaşı radyoda **bilerek yapılan bir yalan haberle** başladı.',
          '**31 Ağustos 1939**’da bir SS başkanı ve 4 SS askeri sivil giyindi.',
          'Hepsi **Gleiwitz radyosuna** girdi.',
          'Almanca ve **Lehçe** duyurular yaptılar: “Polonya sınırı ihlal etti.”',
          'Saldırıya uğrayan ülkeler de radyoyu kullandı. Amaçları **bağımsızlık** ve **moraldi**.',
          'Hitler propaganda yöntemini **Mein Kampf** kitabında anlattı.'],
      q: 'II. Dünya Savaşı’nı başlatan sahte radyo baskını hangi istasyona yapıldı?', a: 'Gleiwitz radyosu (31 Ağustos 1939)',
      h: 'Gleiwitz = ‘Gel, savaş başlasın’: sahte haberle başlayan savaş.' },
    { id: '8-istek', e: '💌', t: 'İstek Konserleri ve yasak', p: 8,
      s: ['**İstek Konserleri** askerlere moral verdi. **Ev ile cephe** arasında köprü kurdu.',
          'Programda mektuplardan parçalar ve **yeni doğan bebek** haberleri okunurdu.',
          '“Güçlü küçük asker karısı” ve “Bundan dünya batmaz ya” gibi şarkılar çalınırdı.',
          '**1942**’de **Goebbels** yabancı radyo dinlemeyi yasakladı. Duyduğunu başkasına anlatan da cezalandırıldı.',
          '1940’ın ilk yarısında **2400 kişi** tutuklandı. Ceza **idama** kadar çıkabiliyordu.',
          '1945’ten sonra propaganda **Doğu-Batı** mücadelesinin bir silahı oldu.'],
      q: 'Savaşta askerlerle aileleri arasında köprü kuran radyo programı hangisidir?', a: 'İstek Konserleri',
      h: 'İstek Konseri = cepheye mektup. 1942 yasağı: dinleyen de anlatan da ceza alır.' }
  ],
  timeline: [
    [1860, '1860', 'Maxwell elektromanyetik dalgaları buldu'],
    [1886, '1886', 'Hertz dalgaları deneyle kanıtladı'],
    [1897, '1897', 'Marconi 55 km uzağa ses ulaştırdı'],
    [1901, '1901-1902', 'Marconi okyanus aşırı aktarım'],
    [1907, '1907', 'Lee de Forest boşluk tüpü'],
    [1910, '1910', 'ABD Telsiz Gemi Yasası'],
    [1912, '1912', 'Titanic: telsiz can kurtardı'],
    [1921, '1921', 'Westinghouse Pittsburgh istasyonu'],
    [1923, '1923', 'ABD’de 600 istasyon'],
    [1926, '1926', 'Almanya: RRG ve ilk yayın sözleşmesi'],
    [1931, '1931', 'Lüksemburg Radyosu'],
    [1933, '1933', 'Goebbels bakanlığı, Volksempfänger 301'],
    [1939, '1939', 'Gleiwitz baskını, savaş başladı'],
    [1942, '1942', 'Yabancı radyo dinleme yasağı'],
  ],
  pairs: [
    ['Maxwell', 'Telsizin ilim babası'], ['Hertz', 'Dalgaları kanıtladı'], ['Marconi', 'Deniz haberleşmesi'],
    ['Lee de Forest', 'Radyonun babası'], ['Westinghouse', 'Pittsburgh 1921'], ['RCA', 'ABD telsiz tekeli'],
    ['Goebbels', 'Propaganda Bakanlığı'], ['Gleiwitz', 'Sahte saldırı 1939'], ['Volksempfänger 301', '76 Reichsmark'],
    ['J. Walter Thompson', 'Radyo reklam ajansı'],
  ],
};

export const rows = `
8|3|Radyo ve toplum|Radyonun yarattığı ve daha sonra televizyona bırakacağı kullanım hangisidir?|Akşam evde ailece toplu dinleme|Öğlen işyerinde tek başına haber takibi|Evde televizyon eşliğinde yalnız fon sesi dinleme|Açık hava gösterilerinde biletli eğlence|Barbier ve Lavenir’e göre radyo, akşam ailece dinleme alışkanlığını yarattı.|Sabah okuldaki toplu ders yayını
8|3|Radyo ve toplum|Radyonun yazılı basınla yapması gereken karşılıklı anlaşmaya ne ad verilir?|Modus vivendi|Status quo|Laissez faire|Modus operandi|Modus vivendi, birlikte yaşama yolu bulan karşılıklı anlaşma demektir.|Bona fide
8|3|Radyo ve toplum|Radyonun vatandaşlara sunduğu iki model hangisidir?|Ticari model ve eğitsel model|Kamusal askerî model ve yerel ticari model|Eğlence modeli ve haber ajansı modeli|Kamu ilanı modeli ve posta modeli|Ticari model eğlenceyi, eğitsel model gelişmiş kültürü öne çıkarır.|Telefon modeli ve sinema modeli
8|3|Radyo ve toplum|1950’den önce Batı’da kaç radyo organizasyon modeli oluşmuştur?|Batılı ülke sayısı kadar|Bütün Batı’da tek bir ortak düzen|İki ortak düzen|Üç ortak düzen|Her ülkenin kültürü ve siyasi seçimi farklı bir model doğurdu.|Bölge başına sabit dört düzen
8|3|Tanım|Radyo yayını hangi dalgalar aracılığıyla topluma ses aktarır?|Elektromanyetik (Hertz) dalgalar|Yalnız yayıldığı ortamın titreşimine bağlı ses dalgaları|Havadaki sabit elektrik akımları|Yalnız temasla alınan mekanik titreşimler|Aysel Aziz’in tanımında radyo, Hertz dalgalarıyla sesin aktarılmasıdır.|Kablo üzerinden taşınan akustik dalgalar
8|3|Buluş|Radyo dalgalarının varlığını 1860’ta ilk bulan kimdir?|James Clerk Maxwell|Heinrich Hertz|Guglielmo Marconi|Lee de Forest|Maxwell’e telsizin ilim babası denir.|Oliver Lodge
8|3|Buluş|Maxwell’in kuramını 1886’da deneylerle kanıtlayan Alman fizikçi kimdir?|Heinrich Hertz|Ambrose Fleming|Oliver Lodge|Guglielmo Marconi|Hertz 26 yaşında yaptığı deneylerle radyo dalgalarını kanıtladı; dalgalar onun adını taşır.|Nikola Tesla
8|3|Buluş|Hertz radyo dalgaları hakkında neyi kanıtlamıştır?|Ses titreşimlerinin elektromanyetik alanda ışık hızıyla yayıldığını|Elektromanyetik dalgaların yalnız iletken hat üzerinde hareket ettiğini|Elektromanyetik dalgaların boşlukta ses hızıyla yayıldığını|Titreşimlerin yalnızca katı maddelerde iletilebildiğini|Hertz dalgaların varlığını ve ışık hızında yayıldığını gösterdi.|Kıvılcımın oluşturduğu dalgaların havada iletilemediğini
8|3|Buluş|Marconi 1897’de İngiltere’de sesi yaklaşık ne kadar uzağa ulaştırdı?|55 km|35 km|45 km|65 km|1896’da bir mil, 1897’de 55 km, 1901-1902’de okyanus aşırı.|75 km
8|3|Buluş|Marconi 1901-1902’de hangi iki nokta arasında okyanus aşırı aktarım yaptı?|Cornwall ile Newfoundland|İrlanda ile Newfoundland|Cornwall ile Nova Scotia|Liverpool ile Newfoundland|Okyanus aşırı ilk telsiz aktarımı Cornwall ile Newfoundland arasında yapıldı.|Cornwall ile New York
8|3|Buluş|Telsizin önemini artıran gemi kazaları hangileridir?|Republic ve Titanic|Republic ve Lusitania|Titanic ve Britannic|Republic ve Britannic|1910 ve 1912’de batan bu gemilerde telsiz sayesinde can kaybı azaldı.|Lusitania ve Britannic
8|3|Buluş|“Radyonun Babası” olarak anılan kimdir?|Lee de Forest|James Clerk Maxwell|Heinrich Hertz|Westinghouse|De Forest 1907’de boşluk tüpünü buldu.
8|3|Buluş|Lee de Forest boşluk tüpünü 1909’da nerede denedi?|Eyfel Kulesi’ne yerleştirdiği antenle|Big Ben’e yerleştirdiği antenle|Berlin’deki bir okyanus ötesi aktarım kulesiyle|Özgürlük Heykeli’ndeki antenle|Deneme bölgedeki Fransız askerî istasyonlarından izlendi.|Cornwall’daki sabit telsiz istasyonuyla
8|4|Buluş|De Forest’in boşluk tüpü kimin bulduğu radyo lambalarının geliştirilmiş biçimiydi?|Ambrose Fleming|Guglielmo Marconi|James Clerk Maxwell|Nikola Tesla|Boşluk tüpü İngiliz Ambrose Fleming’in lambalarını geliştirdi.|Heinrich Hertz
8|4|İlk kullanımlar|Radyo tekniği iletişim aracı olarak ilk nerede kullanıldı?|Gemiden gemiye|Evden eve|Cepheden cepheye|Okuldan okula|Önce gemiden gemiye, sonra gemiden karaya kullanıldı.
8|4|İlk kullanımlar|ABD’de telsiz haberleşmesini düzenlemek için 1910’da hangi yasa çıkarıldı?|Telsiz Gemi Yasası|Radyo Yasası|Basın Yasası|Federal Yayın Yasası|1910 Telsiz Gemi Yasası telsiz haberleşmesine kurallar getirdi.
8|4|İlk kullanımlar|Avrupa’da ilk düzenli telsiz kullanımı hangi ülkede gerçekleşti?|Almanya (1914)|Fransa (1906)|İngiltere (1897)|İtalya (1920)|Avrupa’da ilk düzenli telsiz kullanımı 1914’te Almanya’dadır.
8|4|İlk kullanımlar|De Forest 1916’da Bronx’taki deneme istasyonunda hangi haberleri verdi?|ABD başkanlık seçimi haberleri|Titanic haberleri|Borsa kurları|Futbol maçları|De Forest sürekli olmayan haberler, örneğin başkanlık seçimi haberleri verdi.
8|4|İlk kullanımlar|Radyo yayını tüm sanayileşmiş ülkelerde aşağı yukarı hangi yıllarda başladı?|1921-1922|1895-1896|1907-1908|1938-1939|Savaşta üretimi büyüyen şirketler sivil pazara yöneldi.
8|4|İlk kullanımlar|Fransa’da 1910’dan itibaren Eyfel Kulesi’nden günde iki kez ne yayınlanırdı?|Saat, meteoroloji bülteni ve borsa kurları|Opera konserleri|Siyasi konuşmalar|Reklamlar|Bu yayınlar savaşta askerî otoritelerce kesildi.
8|4|Amerikan radyosu|ABD’de radyo iletişimini kontrol için kurulan salt Amerikan şirket hangisidir?|RCA|BBC|NBC|ATT|RCA radyo iletişiminin tekelini, ATT kablo tekelini elinde tuttu.
8|4|Amerikan radyosu|Westinghouse’un ilk radyo istasyonu nerede kuruldu?|Pittsburgh (1921)|New York (1920)|Chicago (1919)|Washington (1923)|Ertesi yıl New York ve Chicago istasyonları geldi.
8|4|Amerikan radyosu|Westinghouse neden radyo programı hazırlamaya karar verdi?|İnsanların radyo alıcısı almasını sağlamak için|Devlet emri olduğu için|Gazeteleri kapatmak için|Askerlere haber vermek için|Program olursa alıcı satılır, düşüncesiyle hareket etti.
8|5|Amerikan radyosu|1923’te ABD’de yaklaşık kaç radyo istasyonu vardı?|600|60|6000|160|Bunların %40’ı elektrik malzemesi girişimlerine aitti.
8|5|Amerikan radyosu|Radyo yayınını özellikle alıcı satmak için bir vesile olarak gören şirketlere ne denir?|Radio group|Telephone group|Press group|Film group|Telephone group ise ATT çevresinde bağlantı ve teknik araç sağlamaya odaklandı.
8|5|Reklam|1920’lerde ABD’nin en büyük ve aktif radyo reklam ajansı hangisidir?|J. Walter Thompson Company|Printers’ Ink|Westinghouse|General Film Exchange|Bu ajansın NBC ile ilişkisi programların arkasındaki pazarlığı gösterir.
8|5|Reklam|1922-1926 arasında radyonun reklam aracı olmasına karşı yazılar yayınlayan dergi hangisidir?|Printers’ Ink|Time|Variety|Radio News|Ajansların basılı medyayla sıkı ilişkisi bu muhalefeti açıklar.
8|5|Reklam|İngiltere’de gazete satışlarını doğrulayan büro hangi yıl kuruldu?|1931|1900|1924|1945|Dolaşımın Yönetim Bürosu 1931’de kuruldu.
8|5|Reklam|1935’te İngiltere’de reklamı en çok kullanan sektör hangisidir?|Tıbbi uzmanlıklar|Otomobiller|Biralar|Ayakkabılar|Tıbbi uzmanlıklar %30, tuvalet eşyaları %21 ile ilk sıralardaydı.
8|5|Reklam|ABD’de reklam hangi kavramın ortaya çıkmasıyla modern biçimini aldı?|Marka|Patent|Abonelik|Sansür|19. yüzyıl sonunda marka kavramıyla reklam modernleşti.
8|5|Avrupa radyoları|Avrupa radyoları genellikle nasıl finanse edildi?|Vergi yoluyla|Yalnızca reklamla|Bağışlarla|Kilise gelirleriyle|Reklama izin verilse bile destekli program değil ücretli ilan söz konusuydu.
8|5|Avrupa radyoları|1931’de kurulan uluslararası yayınlı istisna radyo hangisidir?|Lüksemburg Radyosu|BBC|Deutsche Welle|Radio France|Lüksemburg Radyosu Avrupa’daki istisnadır.
8|5|Avrupa radyoları|İtalya, İsveç ve İsviçre’de radyo cihazları kime aitti?|Devletin katılım kontrolü olan özel gruplara|Yalnızca devlete|Kiliselere|Radyo amatörlerine|Bu ülkelerde özel gruplar vardı ama devletin katılım kontrolü sürüyordu.
8|6|Alman modeli|Almanya’da radyo istasyonlarının statüsünü ilk düzenleyen kanun hangisidir?|1892 telgraf kanunu|1926 radyo kanunu|1933 propaganda kanunu|1910 gemi yasası|1892 kanunu 1908’de radyo için onaylandı.
8|6|Alman modeli|Savaş öncesinde Alman radyo pazarını hangi üç firma paylaşıyordu?|Lorenz, Huth ve Telefunken|AEG, Bosch ve Siemens|RCA, ATT ve NBC|Vox, Voss ve Huth|Telefunken, AEG ile Siemens-Halske’nin ortağıydı.
8|6|Alman modeli|1920’de Almanya’da kurulan haber servisi özellikle ne yayınlıyordu?|Yabancı borsalar ve tahıl kurları|Futbol sonuçları|Opera kayıtları|Siyasi parti reklamları|Enflasyonun yüksek olduğu bu dönemde servis büyük önem kazandı.
8|6|Alman modeli|Alman hükümetinin Mayıs 1923’te siyasi amaçla kurduğu istasyonun adı nedir?|Kitap ve Basın (Buch und Presse)|Alman Saati|Berliner Radiostunde|Deutsche Welle|Daha sonra Alman Saati ile birleştirilip Posta’ya bağlandı.
8|6|Alman modeli|Plak şirketi Vox hangi radyoyu kurdu?|Berliner Radiostunde|Deutsche Stunde|Großdeutscher Rundfunk|Lüksemburg Radyosu|Vox, genel merkezinin çatısından yayın yapan Berliner Radiostunde’yi kurdu.
8|6|Alman modeli|1926 yayın sözleşmesine göre siyasi içerikli yayınlardan kim sorumluydu?|İçişleri Bakanlığı|Postane|Plak şirketleri|Radyo amatörleri|Postane teknik ve ekonomik görevleri, İçişleri siyasi içeriği üstlendi.
8|6|Alman modeli|RRG’nin açılımı nedir?|Reichs Rundfunk Gesellschaft|Radio Rundfunk Gruppe|Reichs Radio Gemeinschaft|Rundfunk Regierung Gesetz|RRG, Hükümet Yayın Şirketi demektir.
8|6|Alman modeli|Abone ücretleriyle Berlin’de Alman Radyo Evi ne zaman kuruldu?|22 Ocak 1931|1 Mart 1926|30 Ocak 1933|1 Ocak 1939|Radyo Evi aylık abone ücretleriyle 1931’de kuruldu.
8|7|Nazi dönemi|Hitler ilk radyo konuşmasını ne zaman yaptı?|31 Temmuz 1932|30 Ocak 1933|1 Eylül 1939|13 Mart 1933|İlk konuşma iktidardan önce, 31 Temmuz 1932’dedir.
8|7|Nazi dönemi|Nazi iktidarıyla radyo şirketlerinin hakları kimin bakanlığına geçti?|Goebbels|Himmler|Göring|Hadamowsky|Halkı Aydınlatma ve Propaganda Bakanlığı’nın başında Goebbels vardı.
8|7|Nazi dönemi|Volksempfänger 301 kaç Reichsmark’a satıldı?|76|301|30|150|Ucuz radyo, yoksul ailelere ulaşmak için üretildi.
8|7|Nazi dönemi|Volksempfänger 301’deki 301 sayısı neyi hatırlatır?|30 Ocak 1933 iktidarı ele geçirme tarihini|Üretilen ilk 301 radyoyu|301 radyo istasyonunu|Hitler’in 301. konuşmasını|301 = 30.1.1933.
8|7|Nazi dönemi|Hitler’in iktidara geldiği 1933’te kaç konuşması radyodan yayınlandı?|50|5|301|1000|Halk konuşmalarını heyecanla bekliyordu.
8|7|Nazi dönemi|Radyo satışlarını artıran 1936 olayı hangisidir?|Berlin Olimpiyatları yayını|Gleiwitz baskını|Viyana’nın bağlanması|Volksempfänger’in tanıtımı|1936 Berlin Olimpiyatları radyodan yayınlandı.
8|7|Nazi dönemi|1 Ocak 1939’da Alman radyo yayınlarının yeni adı nedir?|Großdeutscher Rundfunk|Deutsche Welle|Reichs Rundfunk GmbH|Deutsche Stunde|Viyana yayınları 1938’de Alman radyosuna bağlanmıştı.
8|7|Nazi dönemi|Partilere radyo reklamı yasakken Naziler bu sorunu nasıl aştı?|Bakan konuşmaları ve haber değerlendirmeleri yasak kapsamına alınmadı|Yasağı kaldırdılar|Gizli radyolar kurdular|Reklamları gazeteye taşıdılar|Bakanların konuşmaları reklam sayılmadı.
8|7|Savaş öncesi|1934’te Alman radyosunda hangi değişiklik oldu?|Müzik yayınları arttı, sözel yayınlar azaldı|Sözel yayınlar arttı|Yabancı müzik serbest bırakıldı|Radyo kapatıldı|Sadece Alman müziği çalındı; Yahudi ve yabancı olan her şey çıkarıldı.
8|8|Savaş dönemi|II. Dünya Savaşı hangi radyo olayıyla başladı?|Gleiwitz radyosuna yapılan sahte baskınla|BBC’nin Berlin yayınıyla|Lüksemburg Radyosu’nun kapanmasıyla|Hitler’in ilk konuşmasıyla|31 Ağustos 1939’da SS askerleri sivil kılıkta Gleiwitz radyosuna girdi.
8|8|Savaş dönemi|Gleiwitz baskınında radyodan yapılan duyurulara göre ne olmuştu?|Polonya Almanya sınırını ihlal etmişti|İngiltere savaş ilan etmişti|Hitler ölmüştü|Fransa teslim olmuştu|Kasıtlı yanlış haberle Polonya suçlandı.
8|8|Savaş dönemi|Savaşta askerlerle aileleri arasında bağ kurmak için yapılan program hangisidir?|İstek Konserleri|1 Mayıs programı|Alman Saati|Sesli gazete|Mektuplardan parçalar ve yeni doğan bebek haberleri verilirdi.
8|8|Savaş dönemi|Goebbels 1942’de yabancı radyolar için ne yaptı?|Dinlemeyi yasakladı ve aktaranları da cezalandırdı|Yabancı radyoları serbest bıraktı|Yabancı radyolara reklam verdi|Yabancı radyoları satın aldı|Haber kaynağı tekelini korumak istedi.
8|8|Savaş dönemi|1940’ın ilk yarısında yabancı radyo dinlediği için kaç kişi tutuklandı?|2400|240|24.000|76|Cezalar idama kadar çıktı ama dinleme tam engellenemedi.
8|8|Savaş dönemi|Hitler kendi propaganda yöntemlerini hangi kitabında açıkladı?|Mein Kampf|Das Kapital|Propaganda|Der Stürmer|Mein Kampf’ta propagandasının ayrıntılarını anlattı.
`;
