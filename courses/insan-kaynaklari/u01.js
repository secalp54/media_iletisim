// Ünite 1 · İnsan Kaynakları Yönetimi ve Örgütlenmesi. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite1.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 1,
  title: 'İnsan Kaynakları Yönetimi ve Örgütlenmesi',
  short: 'İKY nedir?',
  color: '#7B4FD0',
  e: '🏢',
  cards: [
    { id: '1-kaynaklar', e: '🧰', t: 'İşletmenin üç kaynağı', p: 2,
      s: ['Bir işletme amacına ulaşmak için kaynaklara ihtiyaç duyar.',
          'Bu kaynaklar üç başlıkta toplanır: **fiziksel**, **finansal** ve insan kaynakları.',
          'Rekabet avantajı sağlama olasılığı en yüksek olan kaynak **insan kaynaklarıdır**.',
          'Çünkü teknoloji, finansman ya da pazarlama teknikleri rakipler tarafından **taklit edilebilir**.'],
      x: ['Fiziksel kaynak: üretim tesisi, makine, ham madde', 'Finansal kaynak: öz sermaye, alacaklar, borçlar, kârlar', 'İnsan kaynağı: bilgi, deneyim, beceri, karar verme, yaratıcılık'],
      q: 'Rekabet avantajı sağlama olasılığı en yüksek olan kaynak hangisidir?', a: 'İnsan kaynakları',
      h: 'Makine kopyalanır, para bulunur, ama insan kopyalanamaz.' },
    { id: '1-amac', e: '🎯', t: 'İKY’nin iki temel amacı', p: 3,
      s: ['İKY, **insan kaynakları yönetimi** demektir.',
          'İKY insana odaklanır. Kurum yönetiminde **kilit** bir görev üstlenir.',
          '**1. amaç:** Çalışanların bilgi ve becerilerini akılcı kullanmak. Böylece işletmeye katkılarını en üst düzeye çıkarmak.',
          '**2. amaç:** Çalışanların yaptıkları işten **doyuma**, yani tatmine ulaşmasını sağlamak.'],
      q: 'İKY’nin iki temel amacı nedir?', a: 'Çalışanların işletmeye katkısını en üst düzeye çıkarmak ve işten doyuma ulaşmalarını sağlamak',
      h: 'İki amaç: işletme KAZANSIN, çalışan MUTLU olsun.' },
    { id: '1-tarih', e: '🏭', t: 'Tarihsel gelişim', p: 4,
      s: ['İnsan kaynağının önem kazanmasındaki en önemli gelişme **Sanayi Devrimi**’dir.',
          'Sanayi Devrimi, **1768**’de **James Watt**’ın buhar makinesiyle başladı.',
          'Bu gelişmeyle fabrikalaşma ve **kitle üretimine** geçildi.',
          'Çalışanlar için önce iş gücü ve insan gücü, sonra **personel** kelimesi kullanıldı.'],
      q: 'İnsan kaynağının önem kazanmasındaki en önemli tarihsel gelişme nedir?', a: 'Sanayi Devrimi',
      h: 'Buhar makinesi = fabrika = çok işçi = insanı yönetme ihtiyacı.' },
    { id: '1-kavram', e: '🔄', t: 'Personelden yeteneğe', p: 4,
      s: ['İnsan kaynakları kavramı **1980**’li yıllarda personel kavramının yerine geçti.',
          '**1990**’lı yıllarda yerini stratejik kaynak, entelektüel sermaye ve **insan sermayesi** gibi ifadelere bıraktı.',
          'Bugün çalışanlara kaynak olarak bakılmaz.',
          'Çalışanlar, cazip hâle getirilmesi ve elde tutulması gereken **yetenekler** olarak görülür.'],
      x: ['Önce: iş gücü, insan gücü', 'Sonra: personel', '1980’ler: **insan kaynakları**', '1990’lar: **insan sermayesi**', 'Bugün: **yetenek**'],
      q: 'İnsan kaynakları kavramı hangi yıllarda personel kavramının yerine kullanılmaya başlandı?', a: '1980’li yıllarda',
      h: '80’ler kaynak, 90’lar sermaye, bugün yetenek.' },
    { id: '1-gecis', e: '➡️', t: 'Personel yönetiminden İKY’ye', p: 5,
      s: ['Personel yönetimi, İKY ve işgören yönetimi bugün **eş anlamlı** kullanılır. Ama aralarında fark vardır.',
          'İnsanın verimlilikteki önemi anlaşıldı. Böylece personel yönetimi **İKY** anlayışına dönüştü.',
          '**Personel yönetimi** sadece özlük hakları gibi işleri yapan bir birimdi.',
          '**İKY** ise ayrıca strateji belirler. İşgören bulur, seçer, eğitir ve verimliliği artırır.'],
      q: 'Personel yönetimi anlayışını İKY anlayışına dönüştüren şey nedir?', a: 'İnsan faktörünün verimlilikteki öneminin kavranması',
      h: 'Personel = dosya işi. İKY = strateji + insan.' },
    { id: '1-merkez', e: '⭐', t: 'İnsan örgütün merkezinde', p: 6,
      s: ['İKY, insanı örgütün **merkezine** koyan bir anlayıştır.',
          'İnsanı rekabet üstünlüğü sağlayacak **tek sermaye** olarak görür.',
          'İKY’nin yolu şöyledir: insan kaynağını elde etmek, elde tutmak ve geliştirmek.',
          'Sonra onu en verimli şekilde değerlendirmek. Gerekirse iş sözleşmesine **son vermek**.'],
      q: 'İKY insanı nasıl bir unsur olarak görür?', a: 'Rekabet üstünlüğünü sağlayacak tek sermaye olarak',
      h: 'Al, tut, geliştir, değerlendir, gerekirse çıkar.' },
    { id: '1-fark', e: '⚖️', t: 'Personel yönetimi ile İKY’nin farkları', p: 6,
      s: ['Personel yönetimi **iş odaklıdır**. İKY ise **insan odaklıdır**.',
          'Personel yönetimi insanı bir **maliyet** olarak görür. İKY ise geliştirilecek bir **kaynak** olarak görür.',
          'Personel yönetimi daha çok yönetici olmayan çalışanlarla ilgilenir. İKY her çalışanla ilgilenir.',
          'Personel yönetimi **kısa vadeli** ve günlük işlerle uğraşır. İKY **uzun vadeli** ve stratejiktir.',
          'Personel yönetiminin başarısı politikaları uygulamasıyla ölçülür. İKY’nin başarısı örgüt performansının artmasıdır.'],
      x: ['Personel yönetimi: iş odaklı, maliyet, kısa vade', 'İKY: insan odaklı, kaynak, uzun vade', 'Personel yönetimi, İKY’nin içinde mali ve hukuki işleri yapan **önemli bir parçadır**.'],
      q: 'Personel yönetimi insanı nasıl görür?', a: 'Bir maliyet unsuru olarak',
      h: 'Personel: İŞ, MALİYET, KISA. İKY: İNSAN, KAYNAK, UZUN.' },
    { id: '1-onem', e: '🏆', t: 'İKY’nin önemi', p: 7,
      s: ['İKY uygulamaları **insan sermayesini** oluşturur.',
          'İKY, örgütsel performansın artmasını sağlar.',
          'Çalışanlar iyi yönlendirilirse **rekabet avantajı** elde edilir ve korunur.',
          'Etkili bir İKY, çalışanların **memnuniyetini** ve yaşam kalitesini de yükseltir.'],
      q: 'Etkili bir İKY çalışanlar için ne sağlar?', a: 'Memnuniyetlerini ve yaşam kalitelerini yükseltir',
      h: 'İyi İKY: işletme kazanır, çalışan da gülümser.' },
    { id: '1-alanlar', e: '🗺️', t: 'İKY’nin dört temel faaliyet alanı', p: 8,
      s: ['İKY’nin dört temel faaliyet alanı vardır.',
          '**1.** Örgüt, iş ve insanlar için **planlama** yapmak.',
          '**2.** İnsan kaynağını **elde etmek**.',
          '**3.** İnsan kaynağını **elde tutmak**.',
          '**4.** Bireysel ve örgütsel **performansı artırmak**.'],
      q: 'İKY’nin temel faaliyet alanlarından ilki hangisidir?', a: 'Örgüt, iş ve insanlar için planlama yapılması',
      h: 'PETA: Planla, Elde et, Tut, Artır.' },
    { id: '1-planlama', e: '📅', t: 'Planlama ve iş analizi', p: 8,
      s: ['Yönetimin beş temel işlevi vardır. **Planlama** her yönetimin ilk işlevidir.',
          '**İK planlaması**, istenen yer ve zamanda, istenen sayı ve nitelikte insanı hazır tutar.',
          '**İş analizi**, örgütteki işleri ayrıntılı inceler ve tanımlar.',
          'İş analizi, bu işi yapacak kişide hangi niteliklerin olması gerektiğini de belirler.'],
      x: ['Yönetimin beş işlevi: **planlama**, örgütleme, yöneltme, koordine etme, kontrol etme'],
      q: 'Her yönetim faaliyetinin ilk fonksiyonu hangisidir?', a: 'Planlama',
      h: 'Plan önce gelir. Plansız işe alım, haritasız yolculuk.' },
    { id: '1-eldeetme', e: '🧲', t: 'İnsan kaynağını elde etmek', p: 9,
      s: ['İKY önce ne zaman, kaç ve hangi nitelikte insana ihtiyaç olduğunu **tahmin eder**.',
          'Sonra boş pozisyonları belirler ve tanımlar.',
          'Adaylara ulaşır ve bir **aday havuzu** oluşturur.',
          'En uygun aday seçilir ve işe yerleştirilir.',
          'Son olarak kişi işe ve iş ortamına alıştırılır. Buna **oryantasyon** denir.'],
      q: 'Yeni çalışanın işe ve iş ortamına alıştırılmasına ne denir?', a: 'Oryantasyon',
      h: 'Tahmin, ilan, havuz, seçim, oryantasyon.' },
    { id: '1-eldetutma', e: '🔒', t: 'İnsan kaynağını elde tutmak', p: 10,
      s: ['Nitelikli insanı bulmak yetmez. Asıl önemli olan onu **işletmede tutmaktır**.',
          'Bunun için alınacak önemli önlem **adil ücrettir**.',
          'Çalışanın, nitelikleri, işin değeri, performansı ve piyasa ücretine göre ücret alması gerekir.',
          '**Eğitme ve geliştirme** de çalışanı elde tutar.',
          'Sağlık ve güvenlik faaliyetleri ile sendikalarla iyi ilişkiler de bu amaca hizmet eder.'],
      q: 'Nitelikli çalışanı işletmede tutmak için alınacak önemli önlem nedir?', a: 'Adil ücret',
      h: 'Çalışanı tutan üç şey: adil ücret, eğitim, güvenlik.' },
    { id: '1-performans', e: '📈', t: 'Performansı artırmak', p: 11,
      s: ['Çalışanı motive etmek ve desteklemek **performansını** artırır.',
          'Bunun için etkili bir **performans değerleme** sistemi kurulmalıdır.',
          'Eğitim olanakları sağlanmalı. Performansı yüksek olanlar **ödüllendirilmelidir**.',
          'Performansı sürekli düşük olanlar ve kurallara uymayanlar için **disiplin** süreci işletilir.'],
      q: 'Performansı sürekli düşük olan ve kurallara uymayan çalışanlar için ne yapılmalıdır?', a: 'Disiplin prosedürleri işletilmelidir',
      h: 'Ölç, eğit, ödüllendir. Olmazsa disiplin.' },
    { id: '1-yetki', e: '🪖', t: 'Komuta yetki ve kurmay yetki', p: 12,
      s: ['**Yetki**, karar verme ve emir verme hakkıdır.',
          '**Komuta yetki**, işletmenin asıl amacıyla doğrudan ilgilidir. En temel yetki tipidir.',
          'Komuta yetki, hiyerarşide en üstten en alta uzanan bir **emirler zinciridir**.',
          '**Kurmay yetki** ise amaçlarla dolaylı bağlıdır. Yardımcıdır ve **emir verme hakkı içermez**.',
          'Aslında işletmedeki **tüm yöneticiler** aynı zamanda İK yöneticisidir.'],
      x: ['Kurmay yetki örnekleri: **İK**, Ar-Ge, reklam, halkla ilişkiler, muhasebe', 'Örnek: Üretim müdürü işçiye emir verir. Bu komuta yetkidir.'],
      q: 'Emir verme hakkı içermeyen, yardımcı yetki tipi hangisidir?', a: 'Kurmay yetki',
      h: 'Komuta = emir zinciri. Kurmay = danışman, emir vermez.' },
    { id: '1-komuta', e: '👷', t: 'Komuta yöneticilerinin sorumlulukları', p: 13,
      s: ['Komuta yöneticisi doğru insanları **doğru işlere** yerleştirir.',
          'Yeni personeli işe alıştırır ve yeni işi için eğitir.',
          'Her personelin iş **performansını** iyileştirir.',
          'İşletmenin politikalarını açıklar ve **işçilik maliyetlerini** kontrol eder.',
          'Personelin moralini yükseltir, sağlığını korur ve çalışma koşullarını iyileştirir.'],
      q: 'Doğru insanları doğru işlere yerleştirmek kimin sorumluluğudur?', a: 'Komuta yöneticilerinin',
      h: 'Komuta yöneticisi sahadaki koçtur: yerleştir, eğit, moral ver.' },
    { id: '1-ikyon', e: '🧑‍💼', t: 'İK yöneticilerinin sorumlulukları', p: 14,
      s: ['Kendi bölümündeki insanların faaliyetlerini yönlendirir. Bu rolde **komuta yöneticisidir**.',
          'İşletmenin tümünde İK faaliyetlerini **koordine eder**.',
          'Komuta yöneticilerine servis verir ve **danışmanlık** yapar.',
          'Personeli korur ve **savunur**.',
          'Stratejik planlara da katılır. Bu rolde **stratejik ortaktır**.'],
      x: ['Komuta yöneticisi olarak: kendi bölümünü yönetir.', 'Stratejik ortak olarak: şirket planlarına katılır.', 'Uzman olarak: İK işlerini yapar.', 'Fonksiyonel yetkili olarak: İK işlerini koordine eder.', 'Kurmay-danışman olarak: yöneticilere destek verir.', 'Personelin savunucusu olarak: çalışanın tarafını tutar.'],
      q: 'Personelin ihtiyaç ve beklentilerini üst yönetime iletmesi beklenen kişiler kimlerdir?', a: 'İnsan kaynakları yöneticileri',
      h: 'İK yöneticisinin altı şapkası: komutan, ortak, uzman, koordinatör, danışman, avukat.' },
    { id: '1-isbirligi', e: '🤝', t: 'Komuta ve İK yöneticilerinin işbirliği', p: 14,
      s: ['İşletme büyüdükçe problemler **karmaşıklaşır**. Komuta yetkisi tek başına yetmez.',
          'Küçük işletmelerde ayrı bir İK bölümü olmayabilir. İşletme büyüdükçe **ayrı bir İK bölümü** gerekir.',
          'Komuta yöneticisi, boş pozisyon için aranan **nitelikleri** belirler ve İK’ya bildirir.',
          'İK yöneticisi adayları bulur, **ön elemeyi** yapar ve aday havuzunu oluşturur.',
          'Sonra seçim için adayları komuta yöneticisine gönderir.'],
      q: 'Personel bulma ve seçmede komuta yöneticisinin öncelikli sorumluluğu nedir?', a: 'Boş pozisyon için aranan nitelikleri belirleyip İK yöneticisine bildirmek',
      h: 'Komuta “ne lazım” der, İK “kim var” diye bulur.' },
    { id: '1-yer', e: '🏗️', t: 'İK bölümünün yerini etkileyen faktörler', p: 15,
      s: ['İK bölümünün örgüt içindeki yerini birçok faktör etkiler.',
          'En önemlisi **üst yönetimin insana bakışıdır**. Üst yönetimin inanmadığı hiçbir şey önem kazanamaz.',
          '**Örgüt kültürü**, örgütte işlerin nasıl yapılacağını belirleyen tutum ve davranışlardır.',
          'Küçük işletmede İK işlerini bir **muhasebeci** yapabilir.',
          'Farklı bölgelerde şubeler varsa her şubede ayrı İK bölümü olabilir.'],
      x: ['Üst yönetimin felsefesi', 'Örgüt kültürü', 'Örgütün büyüklüğü', 'Coğrafik yerleşim', 'Faaliyetlerin yapısı', 'Çalışanların niteliği', '**Sendikalaşma oranı**'],
      q: 'Küçük işletmelerde ayrı İK bölümü yoksa İK işlerini kim yapabilir?', a: 'Bir muhasebeci',
      h: 'Yedi faktör: Felsefe, Kültür, Büyüklük, Coğrafya, Faaliyet, Nitelik, Sendika.' },
    { id: '1-sendika', e: '✊', t: 'Sendikalaşma ve üst yönetime yakınlık', p: 19,
      s: ['Sendikalaşma arttıkça **işçi, işveren ve sendika** ilişkileri önem kazanır.',
          'Sendikal hakları sağlamak ve **toplu pazarlık** yapmak İK bölümünün görevidir.',
          'Çalışanların niteliği arttıkça beklentileri de artar.',
          'Etkili bir İKY için İK bölümü **üst düzey yönetime yakın** olmalıdır.'],
      q: 'Etkili bir İKY için İK bölümü nasıl örgütlenmelidir?', a: 'Üst düzey yönetime yakın olacak şekilde',
      h: 'İK patronun kulağına yakın durmalı.' },
    { id: '1-ic', e: '👥', t: 'İK departmanının iç yapısı', p: 20,
      s: ['İK bölümünde dört grup çalışır.',
          '**İK üst düzey yönetimi**, İKY ile şirket stratejileri arasında bağlantı kurar. Unvanı İK direktörü olabilir.',
          '**İK yöneticisi**, programları planlayan, yürüten ve denetleyen genel bir uzmandır.',
          '**İK uzmanlığı**, İK kariyeri için **giriş düzeyinde** bir pozisyondur.',
          '**Destek personeli** ise memur, sekreter ve bilgisayar operatörü gibi kişilerdir.'],
      x: ['İK uzmanı örnekleri: ücret analisti, iş analisti, görüşmeci, eğitimci'],
      q: 'İK kariyeri için giriş düzeyindeki pozisyon hangisidir?', a: 'İnsan kaynakları uzmanlığı',
      h: 'Merdiven: Destek, Uzman, Yönetici, Üst yönetim.' },
    { id: '1-basari', e: '🌍', t: 'İKY’de başarılı olmak için', p: 25,
      s: ['İKY’yi etkileyen iç ve dış çevre **yakından izlenmelidir**.',
          'Bunların en önemlisi **küreselleşmedir**. Diğer önemli faktör **teknolojik** gelişmelerdir.',
          'İKY’de **uzun vadeli** düşünülmelidir. Gelecek 5 ya da 10 yılın ihtiyaçları da hesaba katılmalıdır.',
          '**İş ahlakı**, iş hayatındaki ahlaki sorunları inceleyen uygulamalı bir bilgidir.',
          'İKY’nin sonuçları da değerlendirilmelidir. Ama İKY performansını ölçmek kolay değildir.'],
      q: 'İKY’yi etkileyen çevresel unsurların en önemlisi hangisidir?', a: 'Küreselleşme',
      h: 'Başarı için: Çevreyi izle, uzun düşün, ahlaklı ol, sonucu ölç.' },
    { id: '1-kiyaslama', e: '📊', t: 'Kıyaslama', p: 26,
      s: ['İKY performansı ölçülürken diğer örgütlerin İK uygulamalarına bakılır.',
          'Burada **kıyaslama** kavramı ortaya çıkar.',
          'Kıyaslama, örgütün kendi performansını **aynı sektördeki** örgütlerle karşılaştırmasıdır.',
          'Ya da sınıfının **en iyisi** sayılan örgütlerle karşılaştırmasıdır.'],
      x: ['Örnek: Bir banka, çalışan memnuniyetini sektörün en iyi bankasıyla karşılaştırır.'],
      q: 'Bir örgütün kendi performansını aynı sektördeki ya da sınıfının en iyisi olan örgütlerle karşılaştırmasına ne denir?', a: 'Kıyaslama',
      h: 'Kıyaslama = “En iyisi ne yapıyor, ben neredeyim?”' }
  ],
  timeline: [
    [1768, '1768', 'James Watt’ın buhar makinesi, Sanayi Devrimi'],
    [1980, '1980’ler', 'İnsan kaynakları kavramı, personelin yerini aldı'],
    [1990, '1990’lar', 'İnsan sermayesi ve entelektüel sermaye ifadeleri'],
    [2020, 'Bugün', 'Çalışanlar elde tutulacak yetenekler olarak görülüyor']
  ],
  pairs: [
    ['Komuta yetki', 'Emirler zinciri'], ['Kurmay yetki', 'Emir verme hakkı yok'], ['Oryantasyon', 'İşe alıştırma'],
    ['Kıyaslama', 'En iyilerle karşılaştırma'], ['Personel yönetimi', 'İş odaklı'], ['İKY', 'İnsan odaklı'],
    ['Adil ücret', 'Çalışanı elde tutma'], ['İK uzmanlığı', 'Giriş düzeyi pozisyon'], ['James Watt', 'Buhar makinesi']
  ]
};

export const rows = `
1|2|Kaynaklar|Ünitede işletme kaynakları kaç başlıkta toplanır?|Üç|İki|Dört|Beş|Kaynaklar fiziksel, finansal ve insan kaynakları olarak üç başlıkta toplanır.
1|2|Kaynaklar|Aşağıdakilerden hangisi finansal kaynaklara örnektir?|Öz sermaye|Makine|Ham madde|Yaratıcılık|Öz sermaye, alacaklar, borçlar ve kârlar finansal kaynaktır.
1|2|Kaynaklar|Aşağıdakilerden hangisi fiziksel kaynaklara örnektir?|Üretim tesisleri|Kârlar|Deneyim|Borçlar|Üretim tesisleri, makine ve ham madde fiziksel kaynaktır.
1|2|Kaynaklar|Rekabet avantajı sağlama olasılığı en yüksek kaynak hangisidir?|İnsan kaynakları|Fiziksel kaynaklar|Finansal kaynaklar|Teknolojik kaynaklar|Teknoloji ve finansman taklit edilebilir, insan kaynağı ise en yüksek avantajı sağlar.
1|2|Kaynaklar|İnsan kaynağının rekabette öne çıkmasının nedeni nedir?|Teknoloji ve finansman gibi unsurların rakiplerce taklit edilebilmesi|Teknoloji ve finansmanın her koşulda taklit edilemez olması|İnsan emeğinin verim ve yaratıcılığı etkilememesi|Bütün işletmelerde aynı yetkinliklerin kolayca oluşturulması|Teknoloji, finansman ve pazarlama teknikleri taklit edilebilir.|Makinelere erişimdeki farkın insanın katkısını ortadan kaldırması
1|3|Amaç|Aşağıdakilerden hangisi İKY’nin iki temel amacından biridir?|Çalışanların yaptıkları işten doyuma ulaşmalarını sağlamak|İş doyumuna bakmadan yalnızca çalışan sayısını azaltmak|Personel maliyetini düşürmeyi tek başına amaç edinmek|İşe alımları bölüm gereksinimlerinden bağımsız olarak durdurmak|İKY çalışanların katkısını artırmayı ve işten doyuma ulaşmalarını amaçlar.|Performans ve gelişimi bırakıp yalnız bordro işlemlerini yürütmek
1|4|Tarih|İnsan kaynağının önem kazanmasındaki en önemli tarihsel gelişme nedir?|Sanayi Devrimi|Rönesans|Fransız İhtilali|Coğrafi Keşifler|En önemli gelişme Sanayi Devrimi’dir.
1|4|Tarih|Sanayi Devrimi’ni başlatan buhar makinesi kime aittir?|James Watt|Thomas Edison|Gutenberg|Henry Ford|1768’de James Watt’ın buhar makinesi Sanayi Devrimi’ni başlattı.
1|4|Tarih|Ünitede James Watt’ın buhar makinesi icadı hangi yıl olarak verilir?|1768|1453|1876|1980|Ünitede buhar makinesi icadı 1768 olarak verilir.
1|4|Kavram|İnsan kaynakları kavramı hangi yıllarda personel kavramının yerine kullanılmaya başlandı?|1980’li yıllarda|1950’li yıllarda|1990’lı yıllarda|2000’li yıllarda|İnsan kaynakları kavramı 1980’lerde personel kavramının yerine geçti.
1|4|Kavram|1990’lı yıllarda insan kaynakları ifadesi yerini hangisine bırakmıştır?|İnsan sermayesi|İş gücü|Personel|İşçi|1990’larda stratejik kaynak, entelektüel sermaye, insan sermayesi ifadeleri kullanıldı.
1|4|Kavram|Günümüzde işletme çalışanlarına nasıl bakılmaktadır?|Elde tutulması gereken yetenekler olarak|Sadece maliyet olarak|Makine parçası olarak|Geçici iş gücü olarak|Bugün çalışanlar cazip kılınacak, geliştirilecek ve elde tutulacak yeteneklerdir.
1|5|Geçiş|Personel yönetimi anlayışını İKY’ye dönüştüren şey nedir?|İnsan faktörünün verimlilikteki öneminin kavranması|Makinelerin çoğalması|Ücretlerin artması|Devletin zorlaması|İnsan faktörünün verimlilikteki öneminin anlaşılması dönüşümü sağladı.
1|5|Geçiş|Yalnızca özlük hakları gibi işlerin yapıldığı birim anlayışı hangisine aittir?|Personel yönetimi|İnsan kaynakları yönetimi|Stratejik yönetim|Pazarlama yönetimi|Personel yönetimi özlük hakları gibi işleri yapan bir birim olarak görülür.
1|6|Farklar|Hangisi İKY için doğrudur?|İnsan odaklıdır|İş odaklıdır|İnsanı maliyet olarak görür|Kısa vadelidir|İKY insan odaklı, personel yönetimi iş odaklıdır.
1|6|Farklar|Personel yönetimi insanı nasıl görür?|Bir maliyet unsuru olarak|Geliştirilecek bir kaynak olarak|Stratejik ortak olarak|Yetenek olarak|Personel yönetimi insanı maliyet, İKY ise kaynak olarak görür.
1|7|Farklar|Kısa vadeli ve günlük işlerle uğraşan anlayış hangisidir?|Personel yönetimi|İnsan kaynakları yönetimi|Stratejik planlama|Kıyaslama|Personel yönetimi kısa vadeli, İKY uzun vadeli ve stratejiktir.
1|7|Farklar|İKY’nin başarısı neyle ölçülür?|Örgütsel performansın artmasıyla|Politikaların aynen uygulanmasıyla|Çalışan sayısının azalmasıyla|Bina sayısıyla|İKY’nin başarısı örgütsel performansın artması anlamındadır.
1|8|Alanlar|Aşağıdakilerden hangisi İKY’nin temel faaliyet alanlarından biri değildir?|Reklam filmi çekmek|İnsan kaynağını elde etmek|İnsan kaynağını elde tutmak|Performansı artırmak|Dört alan: planlama, elde etme, elde tutma, performansı artırma.
1|8|Planlama|Her yönetim faaliyetinin ilk fonksiyonu hangisidir?|Planlama|Kontrol etme|Koordine etme|Yöneltme|Planlama her yönetim faaliyetinin ilk fonksiyonudur.
1|8|Planlama|Ünitede yönetimin temel işlevleri kaç unsurdan oluşur?|Beş|Üç|Dört|Yedi|Planlama, örgütleme, yöneltme, koordine etme ve kontrol etme olmak üzere beş unsur vardır.
1|9|Planlama|İstenen yer ve zamanda, istenen sayı ve nitelikte insanın hazır olmasını hangisi sağlar?|İK planlaması|İş analizi|Oryantasyon|Disiplin|İK planlaması bunu sağlar.
1|9|İş analizi|Örgütteki işleri ayrıntılı inceleyip tanımlayan ve gereken nitelikleri saptayan çalışma hangisidir?|İş analizi|Kıyaslama|Oryantasyon|Toplu pazarlık|İş analizi işleri inceler, tanımlar ve gerekli nitelikleri saptar.
1|10|Elde etme|Seçilen adayın işe ve iş ortamına alıştırılmasına ne denir?|Oryantasyon|Kıyaslama|Rotasyon|Disiplin|İşe ve iş ortamına alıştırma oryantasyondur.
1|10|Elde etme|İK yöneticisi adaylara ulaşıp başvurmalarını sağlayarak ne oluşturur?|Aday havuzu|Sendika|Bütçe|Toplu sözleşme|Adayların başvurmasıyla bir aday havuzu oluşturulur.
1|10|Elde tutma|Nitelikli çalışanı işletmede tutmak için ünitede vurgulanan önemli önlem nedir?|Adil ücret|Uzun mesai|Sıkı denetim|Sık işten çıkarma|Önemli bir önlem adil ücrettir.
1|11|Elde tutma|Adil ücret için aşağıdakilerden hangisi dikkate alınmaz?|Çalışanın memleketi|Çalışanın nitelikleri|İşin değeri|Piyasa ücret oranları|Adil ücret nitelik, işin değeri, performans ve piyasa ücretine göre belirlenir.
1|11|Performans|Performansı sürekli düşük olan ve kurallara uymayanlar için ne yapılmalıdır?|Disiplin prosedürleri işletilmeli|Ücretleri artırılmalı|Terfi ettirilmeli|Görmezden gelinmeli|Bu kişiler için disiplin prosedürleri işletilmelidir.
1|12|Yetki|Karar verme, yönlendirme ve emir verme hakkına ne denir?|Yetki|Görev|Rol|Statü|Yetki; karar verme, yönlendirme ve emir verme hakkıdır.
1|12|Yetki|İşletmenin asıl amacıyla doğrudan ilgili, en temel yetki tipi hangisidir?|Komuta yetki|Kurmay yetki|Danışma yetkisi|Fonksiyonel yetki|Komuta yetki asıl amaçla doğrudan ilgilidir ve en temel yetki tipidir.
1|12|Yetki|Emir verme hakkı içermeyen yardımcı yetki tipi hangisidir?|Kurmay yetki|Komuta yetki|Hiyerarşik yetki|Üst yetki|Kurmay yetki yardımcıdır ve emir verme hakkı içermez.
1|12|Yetki|Aşağıdakilerden hangisi ünitede kurmay yetkiye örnek olarak verilir?|İnsan kaynakları|Üretim|Satış sahası|Montaj hattı|İK, Ar-Ge, reklam, halkla ilişkiler ve muhasebe kurmay yetkiye örnektir.
1|13|Komuta yöneticisi|Doğru insanları doğru işlere yerleştirmek kimin sorumluluğudur?|Komuta yöneticilerinin|Sendikaların|Müşterilerin|Destek personelinin|Bu, komuta yöneticilerinin sorumluluklarındandır.
1|13|Komuta yöneticisi|İşçilik maliyetlerini kontrol etmek kimin sorumluluğudur?|Komuta yöneticilerinin|Destek personelinin|Danışmanlık şirketinin|Sendikanın|İşçilik maliyetlerini kontrol etmek komuta yöneticisinin sorumluluğudur.
1|14|İK yöneticisi|Aşağıdakilerden hangisi İK yöneticisinin sorumluluklarından biridir?|Personeli korumak ve savunmak|Üretim hattını çalıştırmak|Ürün satmak|Muhasebe defteri tutmak|İK yöneticisi personeli korur ve savunur.
1|14|İşbirliği|İşletmeler büyüdükçe ne gerekir?|Ayrı bir İK bölümü|İK bölümünün kapatılması|Komuta yetkisinin kaldırılması|Daha az yönetici|İşletme büyüdükçe ayrı bir İK bölümüne ihtiyaç duyulur.
1|15|İşbirliği|Personel seçiminde ön eleme görüşmesini kim yapar?|İK yöneticisi|Komuta yöneticisi|Genel müdür|Sendika temsilcisi|İK yöneticisi ön eleme görüşmesini yapar ve aday havuzu oluşturur.
1|15|İşbirliği|Boş pozisyon için gereken nitelikleri belirleyip İK’ya bildiren kimdir?|Komuta yöneticisi|İK uzmanı|Destek personeli|Danışman|Komuta yöneticisinin öncelikli sorumluluğu nitelikleri belirleyip bildirmektir.
1|15|Örgüt yapısı|Aşağıdakilerden hangisi İK bölümünün yerini etkileyen faktörlerden biri değildir?|Rakiplerin logo rengi|Örgüt kültürü|Örgütün büyüklüğü|Sendikalaşma oranı|Etkileyen faktörler arasında logo rengi yoktur.
1|16|Örgüt kültürü|Örgütte işlerin nasıl yapılacağını belirleyen, öğrenilen tutum ve davranışlara ne denir?|Örgüt kültürü|Örgüt şeması|Coğrafik yerleşim|Sendikalaşma|Bu tanım örgüt kültürüne aittir.
1|17|Büyüklük|Ayrı İK bölümü olmayan küçük işletmede İK işlerini kim yapabilir?|Bir muhasebeci|Bir sendikacı|Bir müşteri|Bir tedarikçi|Küçük işletmede işe giriş-çıkış, ücret, izin gibi işleri muhasebeci yapabilir.
1|19|Sendika|Toplu pazarlıkların yapılması gibi endüstriyel ilişkiler görevi kime aittir?|İnsan kaynakları bölümüne|Pazarlama bölümüne|Üretim bölümüne|Satın alma bölümüne|Sendikal haklar ve toplu pazarlık İK bölümünün görevidir.
1|19|Örgüt yapısı|Etkili bir İKY için İK bölümü nasıl örgütlenmelidir?|Üst düzey yönetime yakın olacak şekilde|En alt kademede|Şirket dışında|Üretimin altında|İK bölümü üst düzey yönetime yakın örgütlenmelidir.
1|22|İç yapı|İK kariyeri için giriş düzeyindeki pozisyon hangisidir?|İK uzmanlığı|İK direktörlüğü|Genel müdür yardımcılığı|İK müdürlüğü|İK uzmanlığı giriş düzeyinde bir pozisyondur.
1|21|İç yapı|İKY ile şirket politikaları ve stratejileri arasında bağlantıyı kurmaktan kim sorumludur?|İK üst düzey yönetimi|Destek personeli|İK uzmanı|Santral görevlisi|İK üst düzey yönetimi bu bağlantıyı kurar.
1|23|İç yapı|Memur, sekreter ve bilgisayar operatörü hangi gruba girer?|İK destek personeli|İK uzmanları|İK yöneticileri|Üst düzey yönetim|Bunlar İK destek personelidir.
1|23|İK yöneticisi|Şirket stratejilerinin planlanmasına katılan İK yöneticisi hangi roldedir?|Stratejik ortak|Personelin savunucusu|Uzman|Komuta yöneticisi|Stratejik planlara katılan İK yöneticisi stratejik ortak rolündedir.
1|25|Başarı|İKY’yi etkileyen çevresel unsurların en önemlisi hangisidir?|Küreselleşme|Hava durumu|Moda|Turizm|En önemli unsur küreselleşmedir.
1|25|Başarı|İşletmeler çalışan seçerken kaç yıl sonraki ihtiyaçları da dikkate almalıdır?|5 ya da 10 yıl|1 ya da 2 ay|50 yıl|Hiç dikkate almamalı|Gelecek 5 ya da 10 yıl sonraki ihtiyaçlar da dikkate alınmalıdır.
1|26|Ahlak|İş hayatında karşılaşılan ahlaki sorunları inceleyen uygulamalı ahlak bilgisine ne denir?|İş ahlakı|Örgüt kültürü|Kıyaslama|İş analizi|İş ahlakı uygulamalı bir ahlak bilgisidir.
1|26|Kıyaslama|Örgütün performansını aynı sektördeki ya da sınıfının en iyisi örgütlerle karşılaştırmasına ne denir?|Kıyaslama|Oryantasyon|Rotasyon|Planlama|Bu karşılaştırma kıyaslama kavramıyla açıklanır.
`;
