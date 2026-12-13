// Ünite 8 · Örgütsel Engeller. Kaynak: iletisime-giris/pdf/unite8.pdf ("p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Örgütsel Engeller',
  short: 'Örgüt içinde iletişimi bozan engeller',
  color: '#B23A6B',
  e: '🏢',
  cards: [
    { id: '8-orgut', e: '🏢', t: 'Örgüt nedir?', p: 3,
      s: ['**Örgüt**, belirli amaçları birden fazla kişiyle gerçekleştirme çabasıdır.',
          'Örgüt, iş bölümü ve yetki **hiyerarşisi** yoluyla insanların işini düzenler.',
          'Örgütlerin çıkış nedeni insan yeteneklerinin **sınırlı** olmasıdır.',
          'Örgütler kendi iletişim engellerini **kendileri yaratır**.'],
      q: 'Örgütlerin ortaya çıkmasındaki en büyük etken nedir?', a: 'İnsan yeteneklerinin sınırlı olması',
      h: 'Tek başına yapamadığını grupla yaparsın. Grup = örgüt.' },
    { id: '8-yonetim', e: '👔', t: 'Yönetim tarzından kaynaklanan engeller', p: 3,
      s: ['**Yönetim**, kaynakları örgütün amaçlarına göre kullanma sürecidir.',
          'Bu süreci işleten kişi **yöneticidir**.',
          'Yöneticinin iletişime yönelik tutumu örgütsel iletişimin kalitesini **doğrudan** etkiler.'],
      q: 'Örgütsel iletişimin kalitesini doğrudan etkileyen en önemli etkenlerden biri nedir?', a: 'Yöneticilerin iletişime ilişkin tutum ve davranışları',
      h: 'Yönetici nasılsa, iletişim öyle.' },
    { id: '8-kultur', e: '🧬', t: 'Örgüt kültürü', p: 3,
      s: ['**Örgüt kültürü**, örgütteki kişilerin paylaştığı ve uyduğu değerlerdir.',
          'Örgüt kültürü üyeleri bir arada tutan **sosyal bir yapıştırıcıdır**.',
          'Kültür, örgütü **topluma bağlayan** en önemli araçlardan biridir.',
          'Sorumluluklar açık değilse ve **yetki eksikse** iletişim zorlaşır.',
          'İşler talimatla değil **güvenle** yapılırsa verimlilik artar.'],
      q: 'Örgüt üyelerini bir arada tutan sosyal yapıştırıcı nedir?', a: 'Örgüt kültürü',
      h: 'Kültür = örgütün tutkalı.' },
    { id: '8-kulturoz', e: '📜', t: 'Örgüt kültürünün özellikleri', p: 4,
      s: ['Örgüt kültürü grup üyeleri arasında **paylaşılır**.',
          'Kültür yazılı bir metin değildir. Üyelerin **zihninde** yaşar.',
          'Kültür **bütüncüldür**. Parçaların toplamından farklıdır.',
          'Kültürü değiştirmek **zor ve uzun** vadelidir.',
          'Kültür değişkenleri **duygu yüklüdür**.'],
      x: ['Kültür tarihî bir birikimi yansıtır.', 'Kültür antropolojik kavramlarla açıklanır.', 'Kültürün çekirdeği bilinç dışı varsayımlardır.'],
      q: 'Örgüt kültürünü değiştirmek nasıl bir süreçtir?', a: 'Zor ve uzun vadeli',
      h: 'Kültür yazılmaz, yaşanır.' },
    { id: '8-statu', e: '🎖️', t: 'Statüden kaynaklanan engeller', p: 4,
      s: ['**Statü**, kişinin toplumda bulunduğu yerdir. Statüyü **başkaları** verir.',
          'Örgütlerde statü **unvanlarla** ifade edilir.',
          'İnsanlar eşit ya da **daha üst** statüdekilerle iletişim kurmak ister.',
          'Daha alt statüdekilerle iletişimde **isteksiz** davranılır.',
          'Statü farkı ne kadar büyükse mesaj o kadar **bozulur**.'],
      x: ['Üst statüyle iletişim istemenin iki nedeni:', '1. Başkalarının yanında itibar kazanmak', '2. Üst statünün güç ve imkânlarından yararlanmak'],
      q: 'Kişiler arası statü farkı büyüdükçe mesaja ne olur?', a: 'Mesajın bozulma derecesi artar',
      h: 'Statü farkı büyür, mesaj küçülür.' },
    { id: '8-bilgiyuku', e: '📚', t: 'Aşırı bilgi yükü', p: 5,
      s: ['**Aşırı bilgi yükü**, kişinin hangi bilgiye tepki vereceğini kestirememesidir.',
          'Gönderici alıcıya **gereğinden fazla** bilgi gönderir.',
          'Bu durum sistemi **yavaşlatır** ve performansa zarar verir.',
          'Önemli bilgiler kaybolabilir. Mesaj **gerçek anlamını** yitirebilir.'],
      x: ['Önlemek için yapılacaklar:', '1. Bekçi görevi gören bir **sekreter** çalıştırmak', '2. Gereksiz bilgileri elemek', '3. Mesajları önem sırasına göre programlamak', '4. Gereksiz iletişime yer vermeyen bir düzen kurmak'],
      q: 'Aşırı bilgi yükünü önlemek için hangi görevli çalıştırılmalıdır?', a: 'Bekçi görevi görecek bir sekreter',
      h: 'Çok bilgi = hiç bilgi.' },
    { id: '8-suzgec', e: '🫖', t: 'Süzgeçten geçirme', p: 5,
      s: ['Kişiler inançlarına uymayan mesajları **reddeder** ya da değiştirir.',
          'Kişi uygun bulmadığı mesajı **belleğinden silmeye** çalışır.',
          'En önemli belirleyici örgütteki **kademe sayısıdır**.',
          'Dikey kademe ne kadar çoksa süzgeçten geçirme fırsatı o kadar **fazladır**.'],
      q: 'Süzgeçten geçirme konusunda en önemli belirleyici nedir?', a: 'Örgütteki kademe sayısı',
      h: 'Her kat bir süzgeç. Kat arttıkça mesaj incelir.' },
    { id: '8-dil', e: '🔤', t: 'Dilden kaynaklanan engeller', p: 5,
      s: ['**Dil**, iletişim araçları içinde **en önemlisidir**.',
          'Sözcüklerin anlamı kelimede değil **kullanımdadır**.',
          'Kelime anlamını **alıcının** algılama yeteneğine göre kazanır.',
          'Bir kelime birden fazla anlam taşıyabilir.',
          'Çözüm: Yanlış anlaşılabilecek konular **herkesin bildiği** kelimelerle anlatılmalıdır.'],
      q: 'Sözcüklerin anlamı nerededir?', a: 'Kelimelerde değil, onların kullanımında',
      h: 'Kelimeyi alıcı anlamlandırır.' },
    { id: '8-zaman', e: '⏰', t: 'Zamandan kaynaklanan engeller', p: 6,
      s: ['Gereğinden **az ya da fazla** zaman kullanmak iletişimi engeller.',
          'Zaman baskısı göndericiyi mesajı **kısa tutmaya** iter.',
          'Hızlı konuşmada kelimeler düzgün söylenmez. Önemli kavramlar **kaybolur**.',
          '**Zamanlama**, mesajın en uygun anda verilmesidir.'],
      x: ['❌ Kötü zamanlama örnekleri:', 'Yemek arasından hemen önce konuşmak', 'Mesai saati biterken konuşmak'],
      q: 'Mesajın en uygun zamanda verilmesine ne denir?', a: 'Zamanlama',
      h: 'Doğru söz, yanlış zamanda boşa gider.' },
    { id: '8-kitle', e: '📱', t: 'Kitle kültürü ve teknolojik yalnızlık', p: 6,
      s: ['Teknolojik gelişmeler yerli kültürlerin yerine **kitle kültürünü** getirdi.',
          'Kitle kültürü bireyi **yalnızlığa** itilmiş ruhsuz yığınlara çevirir.',
          'Günümüz insanı az konuşan, az gülen ve az düşünen **mekanik** bir araca dönüşür.',
          'İnsanlar artık daha az **yüz yüze** iletişim kurar.'],
      x: ['Market alışverişini hiç konuşmadan yapmak', 'Bankada **ATM** ile tek kelime etmeden ödeme yapmak', 'Evde tek başına film izlemek ya da oyun oynamak'],
      q: 'Kitle kültürünü üreten kitle iletişim araçları bireyleri nasıl etkiler?', a: 'Toplu yaşam olanaklarını azaltır, bireysel yaşam alanları geliştirir',
      h: 'Ekran çoğaldı, sohbet azaldı.' },
    { id: '8-yabanci', e: '🧳', t: 'Farklı kültür ve yalnızlık', p: 6,
      s: ['Dost edinmek için ortak zevkler ve **benzer sosyalleşme** gerekir.',
          'Benzer kültürde bu kolaydır. Farklı kültürlerde **çatışma** yaşanabilir.',
          'Yabancı ülkeye giden biri dil sorununu aşsa bile **yalnızlık** çekebilir.'],
      q: 'Yabancı ülkeye giden biri dil sorununu aşsa bile neden yalnızlık çekebilir?', a: 'Farklı bir kültürün içinde olduğu için',
      h: 'Dil yetmez, kültür de ortak olmalı.' }
  ],
  pairs: [
    ['Örgüt kültürü', 'Sosyal yapıştırıcı'], ['Statü', 'Toplumdaki yer'], ['Unvan', 'Statünün ifadesi'], ['Aşırı bilgi yükü', 'Bekçi sekreter'],
    ['Süzgeçten geçirme', 'Kademe sayısı'], ['Dil', 'En önemli iletişim aracı'], ['Zamanlama', 'En uygun an'], ['Kitle kültürü', 'Teknolojik yalnızlık']
  ]
};

export const rows = `
8|3|Örgüt|İş bölümü, yetki ve sorumluluk hiyerarşisiyle ortak amaçlar için insanların etkinliklerinin koordinasyonu nedir?|Örgüt|Aile|Kitle|Pazar|Bu tanım örgüte aittir.
8|3|Örgüt|Örgütlerin ortaya çıkmasındaki en büyük etken nedir?|İnsan yeteneklerinin sınırlı olması|Paranın çok olması|Teknoloji|Nüfusun azalması|İnsan yetenekleri sınırlı olduğu için örgütler doğar.
8|3|Örgüt|Ünitede örgütlerin iletişim engelleri için ne söylenir?|Engellerini kendileri yaratırlar|Hiç engelleri yoktur|Engelleri sadece dışarıdan gelir|Engeller kendiliğinden kaybolur|Örgütler kendi iletişim engellerini kendileri yaratır.
8|3|Yönetim|Örgütte kaynakları amaçlar doğrultusunda kullanma sürecine ne denir?|Yönetim|Statü|Kültür|Süzgeç|Bu sürece yönetim denir.
8|3|Yönetim|Örgütsel iletişimin kalitesini doğrudan etkileyen en önemli etkenlerden biri hangisidir?|Yöneticilerin tutum ve davranışları|Binanın rengi|Masa sayısı|Logo|Yöneticilerin tutumları iletişim kalitesini doğrudan etkiler.
8|3|Kültür|Örgüt içindeki bireylerin paylaştığı ve uyduğu değerlere ne denir?|Örgüt kültürü|Statü|Bilgi yükü|Hiyerarşi|Bu değerler örgüt kültürüdür.
8|3|Kültür|Örgüt kültürü üyeleri için ne işlevi görür?|Sosyal yapıştırıcı|Engel|Süzgeç|Bekçi|Örgüt kültürü sosyal bir yapıştırıcıdır.
8|4|Kültür|Örgüt kültürü için hangisi doğrudur?|Üyelerin zihninde inanç ve değer olarak yaşar|Sadece yazılı yönetmeliktir|Bir günde değişir|Duygudan bağımsızdır|Kültür yazılı metin değil, zihinlerdeki değerlerdir.
8|4|Kültür|Örgüt kültürünü değiştirmek nasıldır?|Zor ve uzun vadelidir|Kolay ve hızlıdır|İmkânsızdır|Sadece yöneticiye bağlıdır|Kültürün değişmesi zor ve uzun vadelidir.
8|4|Kültür|Örgüt kültürünün çekirdeğini ne oluşturur?|Bilinç dışı varsayımlar|Yazılı kurallar|Maaşlar|Binalar|Çekirdeği sorgulanmadan kabul edilen bilinç dışı varsayımlar oluşturur.
8|4|Kültür|Örgüt kültürü hangi kavramlarla açıklanabilir?|Antropolojik kavramlarla|Sadece yapısal kavramlarla|Matematiksel kavramlarla|Hukuki kavramlarla|Kültür antropolojik kavramlarla açıklanır.
8|4|Kültür|İletişimi zorlaştıran örgüt yapısı sorunlarından biri hangisidir?|Sorumlulukların açıkça tanımlanmaması|Güven ortamı|Açık görev tanımı|Yeterli yetki|Sorumlulukların belirsizliği iletişimi zorlaştırır.
8|4|Statü|Kişinin toplumda bulunduğu yere ne denir?|Statü|Kültür|Rol|Kademe|Toplumdaki yer statüdür.
8|4|Statü|Kişiye statüyü kim verir?|Toplumdaki diğer bireyler|Kişinin kendi kendine seçtiği unvan verir|Yalnızca kamu kurumunun verdiği belge belirler|Yalnız aile kayıtlarıyla belirlenir|Statüyü toplumdaki diğer bireyler verir.|Sadece bireyin maddi gelirinin belirlendiği ölçüde ortaya çıkar
8|4|Statü|Örgütlerde statüleri ifade etmek için ne kullanılır?|Unvanlar|Renkler|Saatler|Kıyafetler|Statüler unvanlarla ifade edilir.
8|4|Statü|İnsanlar genellikle kimlerle iletişim kurmak ister?|Eşit ya da üst statüdekilerle|Yalnız statüsü kendilerinden düşük kişilerle|Yalnız statüsü kendilerinden yüksek ve tanımadıkları kişilerle|Yalnız aynı statüde olup meslekleri farklı kişilerle|İnsanlar eşit ya da üst statüdekilerle iletişim ister.|Yalnızca hiyerarşinin en altındaki kişilerle
8|4|Statü|Üst statüdekilerle iletişim kurma isteğinin nedenlerinden biri hangisidir?|Başkalarının yanında itibar kazanmak|Daha az çalışmak|Kültürü değiştirmek|Dili unutmak|Üst statüyle iletişim itibar kazandırır.
8|4|Statü|Statü farkı arttıkça mesaja ne olur?|Tahrip edilme derecesi artar|Daha net olur|Hiçbir şey olmaz|Daha hızlı iletilir|Statü farkı büyüdükçe mesaj daha çok bozulur.
8|5|Bilgi yükü|Kişinin hangi bilgiye tepki vereceğini kestirememesine ne denir?|Aşırı bilgi yükü|Süzgeçten geçirme|Statü farkı|Zamanlama|Bu durum aşırı bilgi yüküdür.
8|5|Bilgi yükü|Aşırı bilgi yükünü önlemek için ne çalıştırılmalıdır?|Bekçi görevi görecek bir sekreter|Daha çok müdür|Güvenlik görevlisi|Tercüman|Bekçi görevi görecek bir sekreter önerilir.
8|5|Bilgi yükü|Aşırı bilgi yükünün sonuçlarından biri hangisidir?|Önemli bilgilerin kaybolması|Mesajın netleşmesi|Hızın artması|Statünün yükselmesi|Aşırı bilgi yükü önemli bilgilerin kaybolmasına yol açar.
8|5|Süzgeç|Kişilerin inançlarına uymayan mesajları reddetmesine ya da değiştirmesine ne denir?|Süzgeçten geçirme|Aşırı bilgi yükü|Zamanlama|Statü|Bu, süzgeçten geçirmedir.
8|5|Süzgeç|Süzgeçten geçirmede en önemli belirleyici nedir?|Örgütteki kademe sayısı|Çalışan yaşı|Binanın büyüklüğü|Maaş miktarı|En önemli belirleyici kademe sayısıdır.
8|5|Süzgeç|Dikey kademeler arttıkça süzgeçten geçirme fırsatı nasıl değişir?|Artar|Azalır|Değişmez|Ortadan kalkar|Kademe arttıkça süzgeç fırsatı artar.
8|5|Dil|Sözcüklerin anlamı nerededir?|Kullanımında|Sözlükte|Harflerde|Seste|Anlam kelimelerde değil kullanımdadır.
8|6|Dil|İletişim araçları içinde en önemlisi hangisidir?|Dil|Telefon|Televizyon|Mektup|Dil en önemli iletişim aracıdır.
8|6|Dil|Yanlış anlaşılabilecek konular nasıl anlatılmalıdır?|Basit ve herkesçe bilinen kelimelerle|Yabancı terimlerle|Çok uzun cümlelerle|Hiç anlatılmamalı|Herkesin bildiği basit kelimeler kullanılmalıdır.
8|6|Zaman|Zaman baskısı altındaki gönderici ne yapar?|Mesajı kısa tutar|Mesajı uzatır|Hiç konuşmaz|Yazıya geçer|Zaman baskısı mesajı kısa tutmaya iter.
8|6|Zaman|Mesajın en uygun zamanda verilmesine ne denir?|Zamanlama|Süzgeç|Statü|Kodlama|Buna zamanlama denir.
8|6|Zaman|Hangisi zamanlama açısından başarısız bir durumdur?|Mesai saati biterken konuşmak|Toplantı başında konuşmak|Uygun saatte konuşmak|Randevulu konuşmak|Mesai biterken konuşmak kötü zamanlamadır.
8|6|Kitle|Sanayileşme sonucu yerli kültürlerin yerini ne almıştır?|Kitle kültürü|Örgüt kültürü|Köy kültürü|Halk kültürü|Yerli kültürlerin yerini kitle kültürü almıştır.
8|6|Kitle|Kitle kültürü bireyi nasıl etkiler?|Yalnızlığa iter|Daha çok konuşturur|Kalabalıklaştırır|Köye döndürür|Kitle kültürü bireyi yalnızlığa iter.
8|6|Kitle|Teknolojik yalnızlığa örnek hangisidir?|ATM’den tek kelime etmeden ödeme yapmak|Arkadaşla sohbet etmek|Aile yemeği|Toplantıya katılmak|ATM kullanımı yüz yüze iletişimi azaltır.
`;
