// Ünite 9 · Kariyer Yönetimi ve Planlaması. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite9.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'Kariyer Yönetimi ve Planlaması',
  short: 'Kariyer aşamaları ve geliştirme yöntemleri',
  color: '#5B4B8A',
  e: '🧗',
  cards: [
    { id: '9-kariyer', e: '🛣️', t: 'Kariyer nedir?', p: 4,
      s: ['**Kariyer** sözcüğü Türkçeye Fransızca **carriere** sözcüğünden geçti.',
          'Provencal dilinde carriere **araba yolu** demektir.',
          'Kariyer, bireyin iş yaşamı boyunca izlediği **faaliyet yoludur**.',
          'Kariyer, iş yaşamındaki **gelişme ve ilerlemeleri** içeren bir kavramdır.'],
      q: 'Kariyer sözcüğünün Provencal dilindeki anlamı nedir?', a: 'Araba yolu',
      h: 'Kariyer = iş hayatında gidilen yol.' },
    { id: '9-yonetim', e: '🗺️', t: 'Kariyer yönetimi', p: 3,
      s: ['**Kariyer yönetimi**, hem örgütün hem de bireyin ihtiyacını karşılayan örgütsel süreçtir.',
          'Kariyer yönetimi bireyin planlarına ulaşması için **örgütün desteğidir**.',
          'Nitelikli eleman bulmanın zorluğu kariyer yönetiminin **önemini artırdı**.',
          'Kariyer yönetimi İK’nın en **zor ve tartışmalı** konularından biridir.'],
      q: 'Bireyin kariyer planlarına ulaşabilmesi için örgüt tarafından desteklenmesine ne denir?', a: 'Kariyer yönetimi',
      h: 'Birey planlar, örgüt destekler.' },
    { id: '9-planlama', e: '📝', t: 'Bireysel ve örgütsel kariyer planlaması', p: 6,
      s: ['Kariyer planlaması **bireysel ve örgütsel** olmak üzere ikiye ayrılır.',
          '**Bireysel planlama**: Kişi yeteneklerini değerlendirir ve kariyer **amaçlarını** oluşturur.',
          'Bireysel planlama **süreklidir**. Çünkü çevre ve örgüt sürekli değişir.',
          '**Örgütsel planlama**: Örgüt çalışanlara gelişme **fırsatı ve yollar** yaratır.',
          '**Kariyer yolu**, kişinin kariyerini oluşturan **işlerin sıralanışıdır**.'],
      q: 'Kişinin kariyerini oluşturan işlerin sıralanışına ne denir?', a: 'Kariyer yolu',
      h: 'Birey hedef koyar, örgüt yol açar.' },
    { id: '9-gelistirme', e: '🌱', t: 'Kariyer geliştirme', p: 8,
      s: ['**Kariyer geliştirme**, çalışanın beceri ve deneyim kazanmasına yardım eden **biçimsel** bir yaklaşımdır.',
          'Ana amaç **motive edilmiş ve sadık** bir işgücünü korumaktır.',
          'Kariyer yönetimi **maliyetli** ve zaman alıcıdır, ama çok önemlidir.',
          'Örgüt böylece **doğru zamanda, doğru yerde, doğru insanları** yerleştirir.'],
      q: 'Kariyer geliştirmenin ana amacı nedir?', a: 'Motive edilmiş ve sadık bir işgücünü korumak',
      h: 'Geliştirilen çalışan kalır.' },
    { id: '9-amac', e: '🎯', t: 'Kariyer yönetiminin amaçları', p: 11,
      s: ['Genel amaç: Örgütün **yönetsel yükselme** ihtiyacını garanti etmek.',
          'Genel amaç: Bireylere **cesaret ve rehberlik** vermek.',
          'Özel amaç: Kişisel arzuları **örgütsel amaçlarla** birleştirmek.',
          'Özel amaç: **Durgunluk dönemine** giren çalışanları yeniden canlandırmak.'],
      x: ['Diğer özel amaçlar:', 'Gerekli beceri ve nitelikleri tanıtmak', 'Kendini geliştirme fırsatı vermek', 'Hem örgüte hem çalışana karşılıklı yarar sağlamak'],
      q: 'Kariyer yönetiminin özel amaçlarından biri hangisidir?', a: 'Kariyerinde durgunluğa giren çalışanları yeniden canlandırmak',
      h: 'Örgüte yönetici, çalışana yol.' },
    { id: '9-asama', e: '📆', t: 'Kariyer geliştirme aşamaları', p: 13,
      s: ['Kariyer geliştirmenin **beş** aşaması vardır.',
          '**İş için hazırlık**: Doğumdan yaklaşık **25 yaşa** kadardır. Mesleki hayal kurulur.',
          '**Örgüte giriş**: Genellikle **18-25** yaş arasıdır.',
          'Örgüte girişte gerçekçi olmayan beklentiler **hayal kırıklığı** yaratır.'],
      x: ['1. İş için hazırlık: 0-25 yaş', '2. Örgüte giriş: 18-25 yaş', '3. İlk kariyer: 25-40 yaş', '4. Orta kariyer: 45-55 yaş', '5. Son kariyer'],
      q: 'Kariyer geliştirmede örgüte giriş aşaması genellikle hangi yaşlar arasındadır?', a: '18-25',
      h: 'Hazırlık, giriş, ilk, orta, son.' },
    { id: '9-ilkorta', e: '⛰️', t: 'İlk, orta ve son kariyer', p: 16,
      s: ['**İlk kariyer** 25-40 yaşları arasıdır.',
          'İlk kariyerde önce **kendini kabul ettirme**, sonra **başarı elde etme** gelir.',
          '**Orta kariyer** 45-55 yaşları arasıdır. Kişi genellikle ulaştığı noktayı **korur**.',
          'Bazıları ilerleyemeyeceğini düşünüp **verimliliğini düşürür**.',
          '**Son kariyerde** verimlilik sürdürülür ve **emekliliğe** hazırlanılır.'],
      q: 'Kişinin genellikle ulaştığı noktayı korumaya yöneldiği aşama hangisidir?', a: 'Orta kariyer',
      h: 'İlk: tırman. Orta: koru. Son: hazırlan.' },
    { id: '9-faktor', e: '⭐', t: 'Kariyer geliştirmede etkili faktörler', p: 19,
      s: ['Kariyer geliştirmede etkili faktörlerin başında **üstün performans** gelir.',
          'Çalışanın başarısını **sergilemesi** de önemlidir.',
          '**İzlenim yönetimi**, kişinin başkalarında bıraktığı etkiyi yönetmesidir.',
          '**Dalkavukluk**, yani yağcılık da bir faktör olarak sayılır.'],
      x: ['Diğer faktörler:', 'Nitelikler ve gelişme', 'İşverenin şöhreti', 'Akraba ve eş-dost kayırma', 'Rehberler, dil becerileri', 'Uluslararası deneyim, dış görünüş'],
      q: 'Kariyer geliştirmede etkili olan faktörlerin başında ne gelir?', a: 'Üstün performans',
      h: 'Önce performans, sonra görünürlük.' },
    { id: '9-bireysel', e: '🪞', t: 'Bireysel kariyer planlama aşamaları', p: 20,
      s: ['Bireysel kariyer planlaması **altı** aşamadan oluşur.',
          'İlk aşama **kendini tanıma ve değerleme**dir.',
          'Kişi “Ben nasıl bir insanım? **Yeteneklerim** neler?” diye sorar.',
          'İş önerisi hemen gelmezse **kötümserliğe** kapılmamak gerekir.'],
      x: ['1. Kendini tanıma ve değerleme', '2. Alternatif meslek ve örgütleri tanıma', '3. Kendi özellikleriyle karşılaştırma', '4. İş önerileri alma', '5. Bir öneriyi seçme', '6. İşlerin iyi gitmesi'],
      q: 'Bireysel kariyer planlamasının ilk aşaması nedir?', a: 'Kendini tanıma ve değerleme',
      h: 'Önce kendini tanı, sonra yolu seç.' },
    { id: '9-orgutsel', e: '🏢', t: 'Örgütsel kariyer yönetimi', p: 25,
      s: ['**Örgütsel kariyer planlaması**, firma içindeki bireyler için **kariyer yolları** oluşturmaktır.',
          'Firma sadece üstün nitelikli işler için değil, **tüm çalışanlar** için plan yapar.',
          'Etkili kariyer yönetiminde **İK yöneticileri** kilit rol oynar.',
          'İK yöneticileri **proaktif**, yani önceden harekete geçen biçimde davranmalıdır.'],
      q: 'Etkili kariyer yönetiminde kilit rolü kim oynar?', a: 'İK yöneticileri',
      h: 'İK = kariyer yolunun haritacısı.' },
    { id: '9-yontem1', e: '📢', t: 'Kariyer geliştirme yöntemleri 1', p: 28,
      s: ['**Boş pozisyonları duyurmak**, örgütün **iç terfiyi** tercih ettiğini gösterir.',
          '**Biçimsel eğitim**: Avrupa’da en çok kullanılan yöntemlerden biri **MBA** programıdır.',
          '**Yatay hareketler**: Fonksiyonlar arası deneyim kazandırır.',
          '**Emeklilik hazırlık programları** kısa ya da daha uzun süreli olabilir.',
          '**Kitapçık ve broşürler** kariyer fırsatlarını ve yollarını açıklar.'],
      x: ['MBA: İş İdaresi Master Programı', 'Emeklilik semineri: kısa, 3-4 günlük olabilir'],
      q: 'Avrupa’da yönetsel yeteneği geliştirmek için en çok kullanılan biçimsel eğitim programı hangisidir?', a: 'MBA, yani İş İdaresi Master Programı',
      h: 'İçeride duyur, eğit, yana kaydır.' },
    { id: '9-dual', e: '🔀', t: 'Çifte kariyer yolu', p: 33,
      s: ['**Çifte kariyer yolu**, yönetici olmak istemeyen **teknik uzmanlar** için bir yoldur.',
          'Uzman, yönetici olmadan **uzmanlığını geliştirerek** yükselir.',
          'Bu yöntem teknik personele **farklı bir terfi** yolu sağlar.',
          '**İş başlatma**, çalışanın karşılaştığı **ilk** kariyer yönetimi uygulamasıdır.'],
      x: ['Çifte kariyer yolu: dual kariyer yolu', 'İş başlatmanın diğer adları: işe başlatma töreni, sosyalizasyon'],
      q: 'Yönetici olmak istemeyen teknik uzmanlar için oluşturulan kariyer yöntemi hangisidir?', a: 'Çifte, yani dual kariyer yolu',
      h: 'İki merdiven: biri yöneticiye, biri uzmana.' },
    { id: '9-yontem2', e: '🧭', t: 'Kariyer geliştirme yöntemleri 2', p: 35,
      s: ['**Kariyer rehberliği**, yani **mentoring**: Rehber deneyimsiz çalışana yol gösterir.',
          '**Kariyer çalıştayları** kısa dönemli seminerlerdir.',
          '**Kariyer danışmanlığının** iki kaynağı vardır: ilk amir ve **İK yöneticisi**.',
          '**Geliştirme merkezleri** değerlendirme merkezlerinden doğmuştur.',
          '**Örgütsel yedekleme**, yöneticilerin **terfi potansiyelini** değerlendirir.'],
      q: 'Deneyimsiz çalışana kariyer gelişiminde özel olarak yardım eden kişiye ne denir?', a: 'Rehber, yani mentor',
      h: 'Mentor yol gösterir, danışman yön verir.' },
    { id: '9-360', e: '🔄', t: '360 derece performans değerleme', p: 40,
      s: ['**360 derece değerleme**, çalışanı birçok kaynağın **aynı dönemde** değerlendirmesidir.',
          'İlk amire ek olarak **iş arkadaşları** ve üstler de değerlendirir.',
          'Bazen **müşterilerin** değerlendirmesi de eklenir.',
          'Bu yöntem kariyerini geliştirmek isteyenlere önemli bir **geribildirim** sağlar.'],
      q: 'İşgöreni ilk amir, iş arkadaşları, üstler ve müşterilerin birlikte değerlendirdiği sistem hangisidir?', a: '360 derece performans değerleme',
      h: '360 derece = her yönden bakış.' }
  ],
  pairs: [
    ['Carriere', 'Araba yolu'], ['Kariyer yolu', 'İşlerin sıralanışı'], ['İş için hazırlık', '0-25 yaş'], ['İlk kariyer', '25-40 yaş'],
    ['Orta kariyer', '45-55 yaş'], ['MBA', 'Biçimsel eğitim'], ['Dual kariyer yolu', 'Teknik uzmanlar'], ['Mentoring', 'Kariyer rehberliği'],
    ['Örgütsel yedekleme', 'Terfi potansiyeli'], ['360 derece', 'Çok kaynaklı değerleme']
  ]
};

export const rows = `
9|3|Giriş|Kariyer yönetiminin önemini artıran etkenlerden biri nedir?|Nitelikli eleman bulmanın zorluğu|Çalışan sayısının fazlalığı|Ücretlerin düşüklüğü|Teknolojinin yokluğu|Nitelikli eleman bulma zorluğu önemi artırmıştır.
9|4|Tanım|Kariyer sözcüğü Türkçeye hangi dilden geçmiştir?|Fransızca|İngilizce|Almanca|Arapça|Kariyer Fransızca carriere sözcüğünden gelir.
9|4|Tanım|Carriere sözcüğü Provencal dilinde ne anlama gelir?|Araba yolu|Merdiven|Ofis|Başarı|Carriere araba yolu demektir.
9|5|Tanım|Bireyin kariyer planlarına ulaşabilmesi için örgüt tarafından desteklenmesine ne denir?|Kariyer yönetimi|Seçim|Tedarik|Ücretleme|Bu, kariyer yönetimidir.
9|5|Tanım|Kariyer planlaması kaça ayrılır?|İki: bireysel ve örgütsel|Üç|Dört|Ayrılmaz|Kariyer planlaması bireysel ve örgütsel olarak ikiye ayrılır.
9|6|Bireysel|Bireysel kariyer planlaması neden sürekli bir süreçtir?|Çevre, örgüt ve çalışanlardaki değişiklikler nedeniyle|Yasa gerektirdiği için|Ücret değiştiği için|Bir kez yapılınca bitmediği için|Değişiklikler beklentilerin gözden geçirilmesini gerektirir.
9|7|Örgütsel|Kişinin kariyerini oluşturan işlerin sıralanışına ne denir?|Kariyer yolu|Kariyer çalıştayı|Yedekleme|Rotasyon|Bu kariyer yoludur.
9|8|Geliştirme|Çalışanların beceri ve deneyim kazanmasına yardım eden biçimsel yaklaşıma ne denir?|Kariyer geliştirme|İşe alım|Disiplin|Ücretleme|Bu kariyer geliştirmedir.
9|8|Geliştirme|Kariyer geliştirmenin ana amacı nedir?|Motive edilmiş ve sadık bir işgücünü korumak|Çalışan sayısını azaltmak|Maaşları düşürmek|Mesaiyi uzatmak|Ana amaç sadık ve motive işgücünü korumaktır.
9|9|Önem|Kariyer yönetimi programları örgüte hangi olanağı sağlar?|Doğru zamanda, doğru yerde doğru insanları yerleştirme|Hiç eleman almama|Ücretsiz çalıştırma|Denetimsiz çalışma|Örgüt doğru zamanda doğru yerde doğru insanları yerleştirir.
9|11|Amaç|Aşağıdakilerden hangisi kariyer yönetiminin genel amaçlarındandır?|Bireylere cesaret ve rehberlik vermek|Çalışanları işten çıkarmak|Terfileri durdurmak|Eğitimi kaldırmak|Bireylere cesaret ve rehberlik vermek genel amaçtır.
9|12|Amaç|Aşağıdakilerden hangisi kariyer yönetiminin özel amaçlarındandır?|Kişisel arzuları örgütsel amaçlarla bütünleştirmek|Rakip firmayı izlemek|Reklam yapmak|Fiyat belirlemek|Kişisel arzuları örgütsel amaçlarla birleştirmek özel amaçtır.
9|13|Aşama|Kariyer geliştirmenin kaç aşaması vardır?|Beş|Üç|Dört|Yedi|Beş aşama vardır.
9|14|Aşama|İş için hazırlık aşaması hangi yaşları kapsar?|Doğumdan yaklaşık 25 yaşa kadar|25-40|45-55|55 sonrası|İş için hazırlık doğumdan yaklaşık 25 yaşa kadardır.
9|15|Aşama|Örgüte giriş aşaması genellikle hangi yaşlar arasındadır?|18-25|25-40|45-55|60-65|Örgüte giriş 18-25 yaş arasıdır.
9|15|Aşama|Örgüte giriş aşamasında birey neden hayal kırıklığı yaşar?|Beklentileri gerçekçi olmadığı için|Ücreti çok yüksek olduğu için|İşi çok kolay olduğu için|Hiç işi olmadığı için|Gerçekçi olmayan yüksek beklentiler hayal kırıklığı yaratır.
9|16|Aşama|İlk kariyer aşaması hangi yaşları kapsar?|25-40|18-25|45-55|55-65|İlk kariyer 25-40 yaş arasıdır.
9|16|Aşama|İlk kariyer aşamasının ilk alt aşaması nedir?|Kendini kabul ettirme|Emekliliğe hazırlık|Ulaşılan noktayı koruma|Meslek seçimi|Önce kendini kabul ettirme gelir.
9|17|Aşama|Orta kariyer aşaması hangi yaşları kapsar?|45-55|25-40|18-25|0-25|Orta kariyer 45-55 yaş arasıdır.
9|17|Aşama|Orta kariyerde kişi genellikle neye yönelir?|Ulaştığı noktayı korumaya|Yeni meslek seçmeye|İşe girmeye|Okula başlamaya|Kişi ulaştığı noktayı korumaya yönelir.
9|18|Aşama|Verimliliği sürdürme ve iş yaşamından ayrılmaya hazırlık hangi aşamadadır?|Son kariyer|İlk kariyer|Örgüte giriş|İş için hazırlık|Bu son kariyer aşamasıdır.
9|19|Faktör|Aşağıdakilerden hangisi kariyer geliştirmede etkili faktörlerdendir?|İzlenim yönetimi|Hava durumu|Doğum günü|Burç|İzlenim yönetimi etkili faktörlerdendir.
9|43|Faktör|Kariyer geliştirmede etkili faktörlerin başında ne gelir?|Üstün performans|Dış görünüş|Akraba kayırma|Dalkavukluk|Faktörlerin başında üstün performans gelir.
9|20|Bireysel|Bireysel kariyer planlamasının ilk aşaması nedir?|Kendini tanıma ve değerleme|İş önerisi alma|Bir öneriyi seçme|İşlerin iyi gitmesi|İlk aşama kendini tanıma ve değerlemedir.
9|21|Bireysel|“Ben nasıl bir insanım?” sorusu hangi aşamada sorulur?|Kendini tanıma ve değerleme|Bir öneriyi seçme|İş önerileri alma|İşlerin iyi gitmesi|Bu soru kendini tanıma aşamasında sorulur.
9|24|Bireysel|İş önerisi hemen gelmediğinde ne yapılmamalıdır?|Kötümserliğe kapılmak|Bilinçli davranmak|Bilinçli tercih yapmak|Beklemek|Kötümserliğe kapılmamak gerekir.
9|25|Örgütsel|Firma içindeki bireyler için kariyer yolları ve faaliyetleri oluşturma sürecine ne denir?|Örgütsel kariyer planlaması|Bireysel kariyer planlaması|Seçim|Disiplin|Bu örgütsel kariyer planlamasıdır.
9|26|Örgütsel|Firma kariyer planlamasını kimler için yapmalıdır?|Tüm çalışanlar için|Yalnızca yönetim kadrosu için|Yalnızca işe yeni giren çalışanlar için|Yalnızca terfi listesine alınmış çalışanlar için|Firma tüm çalışanlar için plan yapmalıdır.|Yalnızca emekliliği yaklaşan çalışanlar için
9|27|Örgütsel|Etkili kariyer yönetiminde kilit rolü kim oynar?|İK yöneticileri|Muhasebe|Güvenlik|Rakip firmalar|İK yöneticileri kilit rol oynar.
9|28|Yöntem|İş duyurularının yaygın kullanımı neyi gösterir?|Örgütün iç terfiyi tercih ettiğini|Örgütün dışarıdan yönetici aldığını|Örgütün küçüldüğünü|Örgütün kapanacağını|İş duyuruları iç terfi tercihini gösterir.
9|29|Yöntem|Avrupa’da yönetsel yeteneği geliştirmek için en çok kullanılan biçimsel program hangisidir?|MBA|Çıraklık|Staj|Lise eğitimi|MBA en çok kullanılan programlardandır.
9|31|Yöntem|Emeklilik hazırlık programları neyi gösterir?|Örgütün mensuplarına yüksek bağlılığını|Örgütün küçüldüğünü|Ücretlerin arttığını|Çalışanların işten atıldığını|Bu programlar örgütün çalışanlarına bağlılığını gösterir.
9|33|Yöntem|Yönetici olmak istemeyen teknik uzmanlar için oluşturulan yöntem hangisidir?|Çifte kariyer yolu|Örgütsel yedekleme|Emeklilik programı|İş başlatma|Bu çifte, yani dual kariyer yoludur.
9|34|Yöntem|Çalışanın karşılaştığı ilk kariyer yönetimi uygulaması hangisidir?|İş başlatma|Emeklilik hazırlığı|360 derece değerleme|MBA|İlk uygulama iş başlatmadır.
9|35|Yöntem|Deneyimsiz çalışana kariyer gelişiminde özel olarak yardım eden uygulama hangisidir?|Kariyer rehberliği|Örgütsel yedekleme|Emeklilik hazırlığı|Kitapçık|Bu kariyer rehberliği, yani mentoringdir.
9|36|Yöntem|Kariyer yönetiminin özel yönleri üzerine kısa dönemli seminerlere ne denir?|Kariyer çalıştayları|Kariyer yolu|Yedekleme|Dual kariyer|Bunlar kariyer çalıştaylarıdır.
9|37|Yöntem|Kariyer danışmanlığının iki kaynağı kimlerdir?|İlk amir ve İK yöneticisi|Aile ve arkadaşlar|Müşteri ve rakip|Sendika ve devlet|İki kaynak ilk amir ve İK yöneticisidir.
9|38|Yöntem|Geliştirme merkezleri nereden ortaya çıkmıştır?|Değerlendirme merkezlerinden|Okullardan|Hastanelerden|Sendikalardan|Geliştirme merkezleri değerlendirme merkezlerinden çıkmıştır.
9|39|Yöntem|Her yöneticinin terfi potansiyelini değerlendiren program hangisidir?|Örgütsel yedekleme|Kariyer çalıştayı|İş başlatma|Kitapçık|Bu örgütsel yedeklemedir.
9|40|Yöntem|Çalışanı ilk amir, iş arkadaşları, üstler ve müşterilerin değerlendirdiği sistem hangisidir?|360 derece performans değerleme|Kalıplı görüşme|Simülasyon|Yedekleme|Bu 360 derece performans değerlemedir.
`;
