// Ünite 3 · İş Tasarımı ve İş Analizi. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite3.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'İş Tasarımı ve İş Analizi',
  short: 'İş analizi, iş tasarımı',
  color: '#C0702A',
  e: '🧩',
  cards: [
    { id: '3-onem', e: '🎯', t: 'İş analizi neden merkezdedir?', p: 2,
      s: ['**İş analizi**, tüm İKY faaliyetlerinin **merkezinde** yer alır.',
          'Çünkü İKY, işler hakkında **sistemli** bilgi olmadan çalışamaz.',
          'Bu bilgi olmadan **kişi-iş uyumu** sağlanamaz.',
          'İş analizinin verileriyle **iş tanımları** ve iş gerekleri belgeleri hazırlanır.'],
      q: 'İş analizi neden İKY faaliyetlerinin merkezindedir?', a: 'Çünkü İKY işler hakkında sistemli bilgiye ihtiyaç duyar',
      h: 'İş analizi = işin röntgeni. Önce röntgen, sonra tedavi.' },
    { id: '3-tanim', e: '🔍', t: 'İş analizinin tanımı', p: 4,
      s: ['İş analizi, işleri **tanımlama** ve **kaydetme** sürecidir.',
          'İşi yapmak için gereken **becerileri** ve diğer gerekleri de belirtir.',
          'Her işin niteliği, niceliği, sorumlulukları ve çalışma koşulları **bilimsel** yöntemlerle incelenir.',
          'İş analizi, işin nasıl **yapılacağını** değil, nasıl **yapıldığını** ortaya koyar.'],
      q: 'İş analizi işin neyini ortaya koyar?', a: 'İşin nasıl yapılacağını değil, nasıl yapıldığını',
      h: 'İş analizi fotoğraf çeker. Bugün iş nasıl yapılıyor?' },
    { id: '3-belge', e: '📄', t: 'İki belge: iş tanımı ve iş şartnamesi', p: 5,
      s: ['İş analizinin sonucunda **iki önemli belge** ortaya çıkar.',
          '**İş tanımı**, bir işte yapılması gereken görev ve davranışların yazılı ifadesidir.',
          'İş tanımı genelde **bir ya da iki sayfalık** bir özettir.',
          '**İş şartnamesi**, işi yapacak kişinin sahip olması gereken **nitelikleri** belirtir.'],
      x: ['İş tanımı: İş ne?', 'İş şartnamesi: Bu işi kim yapabilir?'],
      q: 'Bir işi yapacak kişilerin sahip olması gereken niteliklerin belirtildiği belge hangisidir?', a: 'İş şartnamesi',
      h: 'Tanım = işi anlatır. Şartname = kişiyi anlatır.' },
    { id: '3-amac', e: '🧰', t: 'İş analizinin kullanım amaçları', p: 6,
      s: ['İş analizinden elde edilen bilgiler birçok faaliyette kullanılır.',
          'İş analizi, seçim ve terfi gibi kararları **yasal olarak geçerli** kılmak için zorunludur.',
          'Yönetim ile sendika arasında **ortak anlayış** sağlayıp uyuşmazlıkları azaltır.'],
      x: ['İş değerlemesi', 'Personel seçimi', 'Eğitim ihtiyacını belirleme', 'Performans değerlendirme', '**İş güvenliği** ve işçi sağlığı', 'Yönetim-sendika uyuşmazlıklarını çözme', 'Ücret oranlarını karşılaştırma', 'Meslekler hakkında tanıtıcı bilgi'],
      q: 'İş analizi, seçim ve terfi gibi istihdam kararlarını hangi açıdan geçerli kılmak için zorunludur?', a: 'Yasal açıdan',
      h: 'İş analizi = İK’nın İsviçre çakısı. Her işe yarar.' },
    { id: '3-surec', e: '🪜', t: 'İş analizi süreci', p: 8,
      s: ['İş analizi süreci **iki ana aşamadan** oluşur.',
          '**Birinci aşama**: veri toplama.',
          '**İkinci aşama**: iş tanımları, iş şartnameleri ve iş standartlarını hazırlama.',
          'İş analizi güç ve **zaman alıcıdır**. Önce **hazırlık ve planlama** yapılır.',
          'Çalışmada **doğruluk, özen ve dikkat** ilkelerine uyulur.'],
      x: ['Planlamada sorulan sorular:', 'İş analiziyle ne yapılacak?', 'Hangi bilgiler toplanacak?', 'Hangi yöntemler kullanılacak?', 'Kim yürütecek?'],
      q: 'İş analizi süreci hangi iki ana aşamadan oluşur?', a: 'Veri toplama ve iş tanımı, şartname, standartların hazırlanması',
      h: 'Önce topla, sonra yaz.' },
    { id: '3-ucbilgi', e: '3️⃣', t: 'İş analiziyle elde edilen üç bilgi grubu', p: 11,
      s: ['İş analiziyle elde edilen bilgiler **üç ana grupta** toplanır.',
          '**İşin içeriği**: görevler ve sorumluluklar.',
          '**İş gerekleri**: çalışanın sahip olması gereken bilgi, beceri ve kişilik özellikleri.',
          '**İşin çerçevesi**: işin amacı, çalışma yeri, fiziksel gerekler ve çalışma koşulları.'],
      q: 'Çalışanın bilgi, beceri, yetenek ve kişilik özelliklerini gösteren bilgi grubu hangisidir?', a: 'İş gerekleri',
      h: 'İçerik = ne yapılır? Gerek = kim yapar? Çerçeve = nerede, nasıl ortamda?' },
    { id: '3-analist', e: '🕵️', t: 'İş analistleri', p: 12,
      s: ['Başarı, analizi yapan **analistlere** bağlıdır.',
          'Analistler teknik bilginin yanında **sosyal** konuları da incelemelidir.',
          'Analist sayısı **az** olursa ihmaller ve gözden kaçmalar olur.',
          'Analist sayısı **fazla** olursa personelde **bıkkınlık** doğar.',
          'Teknik yönden yeterli analist, işte **neyi arayacağını** bilir.'],
      x: ['Analistlerin seçildiği üç kaynak:', '1. İşletme içinden', '2. İşletme dışından', '3. Uzman **danışman kuruluşlardan**'],
      q: 'İş analisti sayısı gerekenden fazla olursa ne olabilir?', a: 'Karışıklık ve personelde bıkkınlık doğabilir',
      h: 'Az analist = gözden kaçar. Çok analist = bıkkınlık.' },
    { id: '3-yonetsel', e: '👔', t: 'Yönetsel işler için iş analizi', p: 13,
      s: ['Yönetsel işlerin analizine **özel ilgi** gösterilir.',
          'Çünkü yöneticiler çalışma tarzlarını **iş ödevlerine uyarlar**.',
          'Yöneticinin işi saatten saate, günden güne **değişir**. Tanımlamak zordur.'],
      x: ['Yönetsel işleri analiz yöntemleri:', 'Yönetim pozisyon tanımı soru formu', 'Gözetimci görev tanımı soru formu', '**Hay plan**'],
      q: 'Aşağıdakilerden hangisi yönetsel işleri analiz etmek için geliştirilen yöntemlerdendir?', a: 'Hay plan',
      h: 'Yöneticinin günü her gün farklı. Bu yüzden özel yöntem gerekir.' },
    { id: '3-tanimunsur', e: '📑', t: 'İş tanımının dokuz unsuru', p: 14,
      s: ['İş tanımında amaca ve örgüte göre **dokuz unsur** yer alır.',
          'İlk unsur işin **kimliği ve konumudur**: işin adı, birimi, kodu ve tarihi.',
          '**Yetki** bölümü, üste danışmadan hangi kararların alınabileceğini gösterir.'],
      x: ['1. İşin kimliği ve konumu', '2. İşin amacı ve özeti', '3. Görev ve sorumluluklar', '4. İlişkiler', '5. Bilgi, beceri, yetenek gerekleri', '6. Problem çözme', '7. Yetki', '8. Araç ve gereçler', '9. Performans standartları'],
      q: 'İş tanımında işin adı, birimi, kod numarası ve hazırlanma tarihi hangi bölümde yer alır?', a: 'İşin kimliği ve konumu',
      h: 'İş tanımı = işin nüfus cüzdanı + görev listesi.' },
    { id: '3-tanimkullan', e: '🗂️', t: 'İş tanımlarının kullanım alanları', p: 16,
      s: ['İş tanımları **altı** alanda kullanılır.'],
      x: ['1. Seçim', '2. **Terfi**', '3. Performans değerlendirme', '4. Performans standartları oluşturma', '5. **İş değerlemesi**', '6. Eğitim'],
      q: 'Aşağıdakilerden hangisi iş tanımlarının kullanım alanlarından biridir?', a: 'Terfi',
      h: 'STP-PİE: Seçim, Terfi, Performans, Performans standardı, İş değerleme, Eğitim.' },
    { id: '3-sartname', e: '🎓', t: 'İş şartnamesi', p: 17,
      s: ['**İş şartnamesi**, bir işi başarmak için gereken **beşeri nitelikleri** belirten belgedir.',
          'Öğrenim, deneyim ve beceri gibi nitelikleri yazar.',
          'Çoğu kez iş tanımının **bir bölümü** olarak hazırlanır.',
          'Tedarik, **seçim** ve **terfide** kullanılır.',
          '**Kişilik gerekleri** tarif edilmesi en güç olanlardır. Çünkü özneldir.'],
      x: ['Şartnamenin unsurları: işin kimliği, deneyim, öğrenim, özel bilgi, fiziksel beceriler, **kişilik** gerekleri'],
      q: 'İş şartnamesindeki unsurlardan tasvir edilmesi en güç olanı hangisidir?', a: 'Kişilik gerekleri',
      h: 'Şartname = aranan kişinin portresi.' },
    { id: '3-kaynak', e: '🧑‍🏭', t: 'Bilgi kaynakları ve gözlem yöntemi', p: 19,
      s: ['İşler hakkında bilgi **üç kaynaktan** alınır: çalışanlar, gözetimciler ve bağımsız gözlemciler.',
          'En yaygın üç yöntem **gözlem**, **görüşme** ve soru formudur.',
          'Gözlemde analist, çalışanı normal iş gününde izler ve kaydeder.',
          'Gözlem **zihinsel** işlerde ve **uzun süreli** işlerde zordur.'],
      x: ['Gözlem sadece şu durumlarda kullanılmalı:', 'Çalışma otomatik denetleniyorsa', 'İş **bedensel** ise', 'İş süreci **kısa** ise'],
      q: 'Gözlem yöntemi hangi tür işlerde kullanılmalıdır?', a: 'Bedensel, kısa süreli ve otomatik denetlenen işlerde',
      h: 'Gözlem = el işini görmek. Kafa içini göremezsin.' },
    { id: '3-gorusme', e: '💬', t: 'Görüşme ve soru formu', p: 20,
      s: ['**Görüşme**, gözleme yapılan itirazların çoğunu giderir.',
          'Çünkü çalışan kendi işini **kelimelerle** özetleyebilir.',
          'Görüşmeyle **zihinsel** ve davranışsal faaliyetler birlikte açıklanır.',
          '**Soru formunda** çalışan, işini yazıyla anlatır ya da bir formu doldurur.'],
      q: 'Zihinsel ve davranışsal faaliyetlerin birlikte açıklanmasını sağlayan yöntem hangisidir?', a: 'Görüşme yöntemi',
      h: 'Gözlem = bak. Görüşme = sor. Soru formu = yazdır.' },
    { id: '3-diger', e: '🛠️', t: 'Diğer veri toplama yolları', p: 21,
      s: ['**Önceki iş tanımları** incelenebilir. Bu, çalışmaların **tekrarını** önler.',
          '**İş araçları** incelenebilir. Bu yöntemin yararı **sınırlıdır**.',
          'Analist işi **bizzat yapabilir**.',
          'Bir şeyi öğrenmenin **en iyi yolu** onu bizzat yapmaktır.'],
      x: ['İş aracı örnekleri: halıcının aletleri, sekreterin iletişim aracı, muhasebecinin bilgisayarı'],
      q: 'Bir iş analistinin iş hakkında bilgi edinmesinin en iyi yollarından biri hangisidir?', a: 'İşin görevlerini bizzat yerine getirmek',
      h: 'Yaparak öğren. Analist de işi bizzat dener.' },
    { id: '3-geleneksel', e: '⏳', t: 'Geleneksel iş analizinin sınırı', p: 22,
      s: ['**Geleneksel** iş analizi **görev yönelimlidir**. Odak noktası iştir.',
          'Kişi-iş uyumunu esas alır.',
          'Geçmişte ve bugün var olan işleri inceler.',
          'Ama İKY’yi **geleceğe hazırlamada** yeterli değildir.'],
      x: ['Bu yüzden iki yeni yaklaşım doğdu:', '1. **Yetkinlik modelleme**', '2. **Stratejik iş analizi**'],
      q: 'Geleneksel iş analizinin eksik kaldığı nokta nedir?', a: 'İKY’yi geleceğe hazırlamada yeterli olmaması',
      h: 'Geleneksel = dikiz aynası. Dünü ve bugünü gösterir.' },
    { id: '3-yetkinlik', e: '🏅', t: 'Yetkinlik modelleme', p: 23,
      s: ['**Yetkinlik modellemede** kişinin ne yaptığından çok **nasıl yaptığı** önemlidir.',
          'Odak noktası işten **çalışanın kendisine** kayar.',
          '**Yetkinlik**, bir görevin başarılı performansı ya da bir alanda yeterli düzeydir.',
          'Yetkinlikler bilgi, beceri, yetenek ve **kişilik özelliklerini** kapsar.'],
      q: 'Yetkinlik modellemede neye odaklanılır?', a: 'Çalışanın kendisine ve işi nasıl yaptığına',
      h: 'Geleneksel = ne yapıyor? Yetkinlik = nasıl yapıyor?' },
    { id: '3-yetkinlikoz', e: '🔝', t: 'Yetkinlik modellemenin özellikleri', p: 25,
      s: ['Yetkinlik modellemeye **üst kademeden** başlanır. Sonra aşağı inilir.',
          'Üstün performanslıları **ortalama** olanlardan ayırt etmeye çalışır.',
          'İşletmenin **amaç ve stratejileriyle** bağlantılıdır.',
          'Gelecekteki iş gereklerini göz önünde bulundurur.',
          'Başlıca bilgi kaynağı, **stratejik planlamadan** sorumlu olanlardır.'],
      q: 'Yetkinlik modellemede bilgi toplamaya nereden başlanır?', a: 'Üst yönetimden',
      h: 'Yetkinlik yukarıdan aşağı akar.' },
    { id: '3-stratejik', e: '🔮', t: 'Stratejik iş analizi', p: 28,
      s: ['Çevre hızla değişiyor. Teknoloji **yeni işler** doğuruyor.',
          'Bu yüzden iş analizine daha **proaktif** bir yaklaşım gerekti.',
          '**Stratejik iş analizi**, **gelecekte** var olacak bir iş için gereken bilgi ve becerileri belirler.',
          'Betimleyici iş analizinden **kestirimci**, yani tahmin eden analize geçiştir.',
          'Yetkinlik modellemeden farkı, stratejik konuları **mevcut iş analiziyle** birleştirmesidir.'],
      q: 'Stratejik iş analizinin amacı nedir?', a: 'Gelecekte var olacak bir iş için gerekli bilgi, beceri ve görevleri belirlemek',
      h: 'Geleneksel = bugünü anlatır. Stratejik = yarını tahmin eder.' },
    { id: '3-tasarim', e: '✏️', t: 'İş tasarımı nedir?', p: 29,
      s: ['**İş tasarımı**, işlerin kapsamını ve ilişkilerini belirlemektir.',
          'Görevleri, yöntemleri ve işin diğer işlerle ilişkisini belirleme sürecidir.',
          '**İş analizi**, işin unsurlarının **neler olduğunu** belirler.',
          '**İş tasarımı**, bu unsurların nasıl **bir araya getirileceğini** belirler.'],
      q: 'İş analizi ile iş tasarımı arasındaki fark nedir?', a: 'Analiz unsurları belirler, tasarım bu unsurların nasıl düzenleneceğini belirler',
      h: 'Analiz = parçaları say. Tasarım = parçaları birleştir.' },
    { id: '3-basit', e: '⚙️', t: 'İş basitleştirme', p: 30,
      s: ['**İş basitleştirme**, Taylor’ın **Bilimsel Yönetim** hareketine dayanır.',
          'Zaman ve hareket etütleriyle **verimliliği** artırmayı amaçlar.',
          'İşi **en küçük parçalara** ayırır. Niteliksiz iş gücü kullanır. Maliyeti düşürür.',
          'Bu yaklaşım **insan faktörüne** pek önem vermez.'],
      q: 'İş basitleştirme yaklaşımı hangi harekete dayanır?', a: 'Taylor’ın Bilimsel Yönetim hareketine',
      h: 'Taylor: işi parçala, hızlan, ucuzla. İnsanı unut.' },
    { id: '3-rotasyon', e: '🔄', t: 'İş rotasyonu', p: 31,
      s: ['**İş rotasyonu**, çalışanı belli bir programla **farklı işlerde** çalıştırmaktır.',
          'Amaç **can sıkıntısını** ve monotonluğu azaltmaktır.',
          'İş rotasyonu bir **eğitim** yöntemi olarak da kullanılır.'],
      x: ['Sakıncaları:', 'Eğitim maliyetini **artırır**.', 'Yeni işe geçen çalışanın verimi düşer.', 'Grup, gelen kişiyi kabul etmeyebilir.', 'Gözetime daha çok zaman gider.'],
      q: 'İş rotasyonunun amacı nedir?', a: 'Can sıkıntısını ve monotonluğu azaltmak',
      h: 'Rotasyon = dönme dolap. Her gün başka koltuk.' },
    { id: '3-genis', e: '↔️', t: 'İş genişletme ve iş zenginleştirme', p: 32,
      s: ['**İş genişletme**, işin hacmini artırarak **yatay** genişlemesidir.',
          '**İş zenginleştirme**, işin **dikey** yönde genişletilmesidir.',
          'Zenginleştirmede çalışana **planlama, yürütme ve kontrol** sorumluluğu verilir.',
          'Çalışan kendi hızını belirler ve hatalarını kendisi düzeltir.'],
      x: ['Yatay: Aynı düzeyde daha çok görev. Örnek: Kasiyer reyon dizmeyi de yapar.', 'Dikey: Daha çok yetki ve sorumluluk. Örnek: Kasiyer kasa düzenini kendisi planlar.'],
      q: 'İşin dikey yönde genişletilmesine ne denir?', a: 'İş zenginleştirme',
      h: 'Genişletme = yana büyü. Zenginleştirme = yukarı büyü.' },
    { id: '3-karakter', e: '5️⃣', t: 'İş karakteristikleri modeli', p: 33,
      s: ['**İş karakteristikleri modeli**, **Hackman ve Oldham**’ın modelidir.',
          'İş tasarımına **kavramsal bir çerçeve** getirir.',
          'Modelde **beş ana iş karakteristiği** vardır.',
          'Bir iş bu beş özelliğe ne kadar sahipse o kadar **motive edicidir**.',
          'Böylece devamsızlık ve **işten ayrılma** azalır.'],
      x: ['1. **Beceri çeşitliliği**', '2. Görev kimliği: işi baştan sona yapmak', '3. Görevin anlamlılığı', '4. **Özerklik**, yani otonomi', '5. Geribildirim'],
      q: 'İş karakteristikleri modelini kimler geliştirmiştir?', a: 'Hackman ve Oldham',
      h: 'BGGÖG: Beceri, Görev kimliği, Görev anlamı, Özerklik, Geribildirim.' },
    { id: '3-reengineering', e: '♻️', t: 'Süreç yenileme', p: 35,
      s: ['**Süreç yenileme**, İngilizcede **reengineering** olarak geçer.',
          '**1990’ların** başında ve ortasında popüler oldu.',
          'İş süreçleri **temelden** ve **radikal** biçimde yeniden tasarlanır.',
          'Amaç maliyet, kalite, hizmet ve hızda **kesin iyileşmedir**.'],
      q: 'İş süreçlerinin temelden ve radikal biçimde yeniden tasarlanmasına ne denir?', a: 'Süreç yenileme, yani reengineering',
      h: 'Süreç yenileme = yamamak değil, sıfırdan kurmak.' },
    { id: '3-esnek', e: '🕰️', t: 'Standart ve esnek çalışma', p: 36,
      s: ['**Standart çalışma programı** sabittir. Örneğin haftada **45 saat**. Esneklik yoktur.',
          '**Esnek zamanlı** programda çalışan, hangi saatlerde çalışacağına kendisi karar verir.',
          'Esnek zaman devamsızlığı azaltır ve **morali** yükseltir.',
          '**4857 sayılı İş Yasası** esnek çalışma düzenlemelerine yer verdi.'],
      q: 'Çalışanın hangi saatlerde çalışacağına kendisinin karar verdiği programa ne denir?', a: 'Esnek zamanlı program',
      h: 'Standart = sabit saat. Esnek = saati sen seç.' },
    { id: '3-alternatif', e: '🏠', t: 'Alternatif çalışma düzenlemeleri', p: 37,
      s: ['**Sıkıştırılmış iş haftası**: 45 saat 6 gün yerine **4 ya da 5 günde** çalışılır.',
          '**Kısmi**, yani part-time çalışma: Kısaltılmış günlük programdır.',
          '**Çağrı üzerine çalışma**: İşçi sadece **ihtiyaç olduğunda** çağrılır.',
          '**İş paylaşımı**: **İki kişi** bir tam günlük işi paylaşır.',
          '**Teleworking**: İş yerinden uzakta, örneğin evden çalışmadır.'],
      x: ['Part-time örnek: Her gün 13.00 ile 17.00 arası çalışmak', 'Teleworking türleri: evden çalışma ve iş merkezlerinde çalışma'],
      q: 'İki kişinin bir tam günlük işin sorumluluğunu paylaştığı düzenlemeye ne denir?', a: 'İş paylaşımı',
      h: 'Sıkıştır, böl, çağır, paylaş, evden çalış.' }
  ],
  pairs: [
    ['İş tanımı', 'İşin görevleri'], ['İş şartnamesi', 'Kişinin nitelikleri'], ['İş basitleştirme', 'Taylor, Bilimsel Yönetim'], ['İş genişletme', 'Yatay genişleme'],
    ['İş zenginleştirme', 'Dikey genişleme'], ['Hackman ve Oldham', 'İş karakteristikleri modeli'], ['Süreç yenileme', 'Radikal yeniden tasarım'], ['Yetkinlik modelleme', 'Üst kademeden başlar'],
    ['Stratejik iş analizi', 'Geleceğin işi'], ['İş paylaşımı', 'İki kişi bir iş']
  ]
};

export const rows = `
3|2|Giriş|Tüm İKY faaliyetlerinin merkezinde yer alan faaliyet hangisidir?|İş analizi|Reklam|Muhasebe|Satış|İş analizi tüm İKY faaliyetlerinin merkezindedir.
3|2|Giriş|İş analizi sonucu elde edilen verilerle hangi belgeler geliştirilir?|İş tanımları ve iş gerekleri belgeleri|Bilanço ve gelir tablosu|Satış raporları|Reklam metinleri|Bu verilerle iş tanımları ve iş gerekleri belgeleri geliştirilir.
3|4|Tanım|İş analizi işin neyini ortaya koyar?|Nasıl yapıldığını|Nasıl yapılacağını|Ne kadar kazandıracağını|Kimin icat ettiğini|İş analizi işin nasıl yapılacağını değil, nasıl yapıldığını ortaya koyar.
3|5|Belge|Belirli bir işte yapılması gereken görev ve davranışların yazılı ifadesine ne denir?|İş tanımı|İş şartnamesi|İş sözleşmesi|Bordro|Bu belge iş tanımıdır.
3|5|Belge|İşi yapacak kişilerin sahip olması gereken niteliklerin belirtildiği belge hangisidir?|İş şartnamesi|İş tanımı|Performans raporu|Ücret tablosu|Nitelikleri belirten belge iş şartnamesidir.
3|5|Amaç|İş analizi istihdam kararlarını hangi açıdan geçerli kılmak için zorunludur?|Yasal|Estetik|Dinsel|Coğrafi|İş analizi seçim, terfi gibi kararları yasal olarak geçerli kılmak için zorunludur.
3|7|Amaç|İş analizi verileri eğitimde neye yardımcı olur?|Kimin hangi konuda eğitime ihtiyacı olduğunu saptamaya|Eğitimi kaldırmaya|Sadece maaş belirlemeye|Reklam yapmaya|Veriler eğitim ihtiyacının saptanmasına yardımcı olur.
3|7|Amaç|İş analizi yönetim ile sendika arasında nasıl bir katkı sağlar?|Ortak anlayış sağlayıp uyuşmazlıkları azaltır|Grevi başlatır|Sendikayı kapatır|Ücretleri dondurur|İş analizi ortak bir anlayış sağlayarak iş uyuşmazlıklarını azaltır.
3|8|Süreç|İş analizi süreci kaç ana aşamadan oluşur?|İki|Üç|Beş|Yedi|İş analizi veri toplama ve belgelerin hazırlanması olmak üzere iki aşamadır.
3|10|Süreç|İş analizi çalışmasında hangi ilkelere uyulmalıdır?|Doğruluk, özen ve dikkat|Hız, gizlilik ve kâr|Rekabet ve baskı|Sadece hız|Çalışmada doğruluk, özen ve dikkat ilkelerine uyulmalıdır.
3|11|Bilgi|Çalışanın sahip olması gereken bilgi, beceri ve kişilik özelliklerini gösteren bilgi grubu hangisidir?|İş gerekleri|İşin içeriği|İşin çerçevesi|İşin adı|Bu bilgiler iş gereklerini oluşturur.
3|11|Bilgi|İşin amacı, çalışma yeri ve çalışma koşulları hangi bilgi grubunda yer alır?|İşin çerçevesi|İşin içeriği|İş gerekleri|İş şartnamesi|Bunlar işin çerçevesine ilişkin bilgilerdir.
3|12|Analist|İş analisti sayısı gerekenden az olursa ne olur?|İhmaller ve gözden kaçmalar olabilir|Bıkkınlık doğar|Maliyet düşer|Hiçbir şey olmaz|Analist az olursa kişi başına iş artar, ihmaller olur.
3|12|Analist|Analistlerin seçiminde başvurulan kaynaklardan biri hangisidir?|Uzman danışman kuruluşlar|Müşteriler|Rakipler|Hissedarlar|Analistler işletme içinden, dışından ve danışman kuruluşlardan seçilir.
3|14|Yönetsel|Aşağıdakilerden hangisi yönetsel işleri analiz etmek için kullanılan yöntemlerdendir?|Hay plan|İş rotasyonu|Part-time çalışma|Süreç yenileme|Hay plan yönetsel işlerin analizi için geliştirilmiş bir yöntemdir.
3|14|İş tanımı|İş tanımında işin adı, birimi ve kod numarası hangi bölümde yer alır?|İşin kimliği ve konumu|Problem çözme|Yetki|İlişkiler|Bu bilgiler işin kimliği ve konumu bölümündedir.
3|15|İş tanımı|Üste danışmadan hangi kararların alınabileceği iş tanımının hangi bölümünde yer alır?|Yetki|İlişkiler|Araç ve gereçler|İşin amacı|Bu bilgi yetki bölümünde yer alır.
3|16|İş tanımı|Aşağıdakilerden hangisi iş tanımlarının kullanım alanlarından biridir?|Terfi|Reklam|Vergi beyanı|Satın alma|İş tanımları seçim, terfi, performans, iş değerlemesi ve eğitimde kullanılır.
3|17|Şartname|İş şartnamesi çoğu kez neyin bir bölümü olarak hazırlanır?|İş tanımının|Bilançonun|Reklam planının|Sözleşmenin|İş şartnameleri çoğu kez iş tanımlarının bir bölümünü oluşturur.
3|18|Şartname|İş şartnamesindeki unsurlardan tasvir edilmesi en güç olanı hangisidir?|Kişilik gerekleri|Deneyim|Öğrenim|İşin kimliği|Kişilik gerekleri öznel olduğu için tasvir edilmesi en güçtür.
3|19|Yöntem|İş analizinde en yaygın üç veri toplama yöntemi hangileridir?|Gözlem, görüşme ve soru formu|Deney, test ve sınav|Reklam, anket ve satış|Mektup, telefon ve faks|En yaygın üç yöntem gözlem, görüşme ve soru formudur.
3|20|Yöntem|Gözlem yöntemiyle hangi işlerde sağlıklı bilgi elde etmek zordur?|Zihinsel faaliyet gerektiren ve uzun süreli işlerde|Bedensel işlerde|Kısa süreli işlerde|Otomatik denetlenen işlerde|Gözlem zihinsel ve uzun süreli işlerde zordur.
3|20|Yöntem|Zihinsel ve davranışsal faaliyetlerin birlikte açıklanmasını sağlayan yöntem hangisidir?|Görüşme|Gözlem|İş araçlarını inceleme|Rotasyon|Görüşmede çalışan işini kelimelerle özetleyebilir.
3|21|Yöntem|Çalışanın işini hikâye şeklinde yazdığı ya da form doldurduğu yöntem hangisidir?|Soru formu yöntemi|Gözlem|Deney|Rotasyon|Bu yöntem soru formu yöntemidir.
3|22|Yöntem|Bir şeyi öğrenmenin en iyi yolu olarak hangisi gösterilir?|Onu bizzat yapmak|Onu izlemek|Onu okumak|Onu dinlemek|Bir şeyi öğrenmenin en iyi yolu onu bizzat yapmaktır.
3|22|Geleneksel|Geleneksel iş analizinin odak noktası nedir?|İş|Çalışanın kişiliği|Gelecek|Rakipler|Geleneksel iş analizi görev yönelimlidir, odak noktası iştir.
3|22|Geleneksel|Geleneksel iş analizi neyde yetersiz kalır?|İKY’yi geleceğe hazırlamada|Mevcut işleri tanımlamada|Görevleri listelemede|Kişi-iş uyumunda|Geleneksel iş analizi İKY’yi geleceğe hazırlamada yeterli değildir.
3|23|Yetkinlik|Yetkinlik modellemede neye odaklanılır?|Çalışanın kendisine|İşyerinin fiziksel büyüklüğüne|Ekipmanın teknik sınıflandırmasına|Ücret bütçelerinin toplu hesaplarına|Bu yaklaşımda kişinin nasıl yaptığı önemlidir, çalışana odaklanılır.|Kurumun yalnız organizasyon şemasındaki kutularına
3|25|Yetkinlik|Yetkinlik modellemeye hangi kademeden başlanır?|Üst kademeden|Alt kademeden|Orta kademeden|Rastgele|Yetkinlik modellemeye üst kademe yönetiminden başlanır.
3|25|Yetkinlik|Yetkinlik modelleri kimleri birbirinden ayırt etmeye çalışır?|Üstün performanslıları ortalama olanlardan|Kadınları erkeklerden|Gençleri yaşlılardan|Müşterileri rakiplerden|Yetkinlik modelleri üstün performanslıları ortalamalardan ayırır.
3|28|Stratejik|Gelecekte var olacak bir iş için gerekli bilgi ve becerileri belirleyen yaklaşım hangisidir?|Stratejik iş analizi|Geleneksel iş analizi|İş basitleştirme|İş rotasyonu|Stratejik iş analizi geleceğin işine odaklanır.
3|28|Stratejik|Stratejik iş analizi hangi dönüşümü temsil eder?|Betimleyiciden kestirimci iş analizine|Kestirimciden betimleyiciye|Nitelden nicele|Dikeyden yataya|Stratejik iş analizi betimleyiciden kestirimci analize geçiştir.
3|29|Tasarım|İş tasarımının iş analizinden farkı nedir?|Unsurların nasıl bir araya getirileceğini belirler|Unsurları sadece listeler|Maaşları belirler|Çalışanı işe alır|İş tasarımı unsurların nasıl düzenleneceğini belirleme sürecidir.
3|30|Tasarım|İş basitleştirme hangi harekete dayanır?|Taylor’ın Bilimsel Yönetim hareketi|İnsan İlişkileri hareketi|Toplam Kalite Yönetimi|Süreç yenileme|İş basitleştirme Taylor’ın Bilimsel Yönetim hareketine dayanır.
3|30|Tasarım|İş basitleştirme yaklaşımı neye pek önem vermez?|İnsan faktörüne|Verimliliğe|Maliyete|Hıza|Bu yaklaşım insan faktörüne pek önem vermez.
3|31|Rotasyon|İş rotasyonunun amacı nedir?|Can sıkıntısını ve monotonluğu azaltmak|Maaşları düşürmek|Çalışan sayısını azaltmak|Eğitimi kaldırmak|İş rotasyonu can sıkıntısını ve monotonluğu azaltmayı amaçlar.
3|31|Rotasyon|Aşağıdakilerden hangisi iş rotasyonunun sakıncalarındandır?|Eğitim maliyetlerini artırması|Monotonluğu azaltması|Becerileri artırması|Can sıkıntısını gidermesi|İş rotasyonu eğitim maliyetlerini artırır.
3|32|Genişletme|İş hacmini artırarak işin yatay genişlemesini sağlayan yöntem hangisidir?|İş genişletme|İş zenginleştirme|İş basitleştirme|Süreç yenileme|Yatay genişleme iş genişletmedir.
3|33|Zenginleştirme|İşin dikey yönde genişletilmesine ne denir?|İş zenginleştirme|İş genişletme|İş rotasyonu|İş paylaşımı|Dikey genişleme iş zenginleştirmedir.
3|33|Model|İş karakteristikleri modelini kimler geliştirmiştir?|Hackman ve Oldham|Taylor ve Fayol|Weber ve Marx|Maslow ve Herzberg|Model Hackman ve Oldham’a aittir.
3|33|Model|İş karakteristikleri modelinde kaç ana iş karakteristiği vardır?|Beş|Üç|Yedi|Dokuz|Modelde beş ana iş karakteristiği vardır.
3|34|Model|Bir işin bireye çalışmayı programlamada sağladığı özgürlük ve bağımsızlık derecesine ne denir?|Özerklik|Görev kimliği|Beceri çeşitliliği|Geribildirim|Bu, özerklik yani otonomidir.
3|33|Model|Bir işin bir çalışan tarafından baştan sona yapılma derecesine ne denir?|Görev kimliği|Görevin anlamlılığı|Özerklik|Geribildirim|Bu karakteristik görev kimliğidir.
3|35|Süreç yenileme|Süreç yenileme hangi yıllarda popüler oldu?|1990’ların başı ve ortası|1950’ler|1970’ler|2010’lar|Süreç yenileme 1990’ların başında ve ortasında popüler oldu.
3|36|Esnek|Esnek çalışma düzenlemelerine yer veren iş yasası hangisidir?|4857 sayılı İş Yasası|1475 sayılı İş Yasası|2821 sayılı Yasa|5510 sayılı Yasa|4857 sayılı İş Yasası esnek çalışma düzenlemelerine yer vermiştir.
3|36|Esnek|Çalışanın hangi saatlerde çalışacağına kendisinin karar verdiği program hangisidir?|Esnek zamanlı program|Standart program|Vardiya|Sıkıştırılmış hafta|Esnek zamanda çalışan saatlerini kendisi seçer.
3|37|Alternatif|Haftalık 45 saatin 6 gün yerine 4 veya 5 günde çalışılmasına ne denir?|Sıkıştırılmış iş haftası|Part-time çalışma|İş paylaşımı|Teleworking|Bu, sıkıştırılmış iş haftasıdır.
3|37|Alternatif|İşçinin sadece ihtiyaç duyulduğunda çağrılıp çalıştırılmasına ne denir?|Çağrı üzerine çalışma|İş paylaşımı|Esnek zaman|Rotasyon|Bu, çağrı üzerine çalışmadır.
3|38|Alternatif|İki kişinin bir tam günlük işin sorumluluğunu paylaşmasına ne denir?|İş paylaşımı|Part-time|Rotasyon|Teleworking|Bu düzenleme iş paylaşımıdır.
3|38|Alternatif|İş yerinden uzakta, örneğin evden çalışmaya ne denir?|Teleworking|Rotasyon|İş zenginleştirme|Süreç yenileme|Yer ve zamandan bağımsız çalışma teleworking’dir.
`;
