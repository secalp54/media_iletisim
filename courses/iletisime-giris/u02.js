// Ünite 2 · İletişim Süreci. Kaynak: iletisime-giris/pdf/MI101_unite2.pdf ("p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'İletişim Süreci',
  short: 'Kaynak ve mesaj',
  color: '#1C7C9C',
  e: '🔁',
  cards: [
    { id: '2-surec', e: '🔄', t: 'İletişim bir süreçtir', p: 3,
      s: ['İletişim, yazılı, sözlü ve sözsüz mesajlarla **bilgi aktarma sürecidir**.',
          'Süreç, zaman içinde **sürekli değişen** bir olgudur.',
          'İletişimin üç önemli unsuru vardır: **kaynak**, **mesaj** ve alıcı.',
          'Kaynak, mesajı bir kanalla gönderen taraftır. Alıcı, mesajı alan taraftır.'],
      x: ['Süreçteki diğer unsurlar: kodlama, kanal, kod açma, filtre, algılama ve değerlendirme, geri besleme, gürültü'],
      q: 'İletişimin üç temel unsuru nedir?', a: 'Kaynak, mesaj ve alıcı',
      h: 'Gönderen, giden, alan: kaynak, mesaj, alıcı.' },
    { id: '2-kodlama', e: '🔐', t: 'Kodlama ve kod açma', p: 3,
      s: ['Süreç, kaynağın düşüncelerini **kodlamasıyla** başlar.',
          'Kodlamak, mesajı alıcının anlayacağı **işaretlere dönüştürmektir**.',
          'Kaynak, kodladığı mesajı bir **kanal** aracılığıyla gönderir.',
          'Alıcı mesajın **kodunu açar** ve yorumlar.'],
      x: ['Örnek: Annen “Acıktım” diye düşünür. Bunu “Yemek hazır mı?” diye söyler. Bu kodlamadır.', 'Sen cümleyi duyup anlarsın. Bu kod açmadır.'],
      q: 'Kaynağın mesajı alıcının anlayabileceği işaretlere dönüştürmesine ne denir?', a: 'Kodlama',
      h: 'Kodla, gönder, kodu aç, yorumla.' },
    { id: '2-geri', e: '↩️', t: 'Geri bildirim', p: 3,
      s: ['Alıcı, yorumuna göre tepkisini kodlar ve geri gönderir. Buna **geri bildirim** denir.',
          'Geri bildirimle kaynak, mesajının **doğru anlaşılıp anlaşılmadığını** kontrol eder.',
          'İletişimin etkinliğini, iletişim **sürecinin** etkinliği belirler.'],
      x: ['Örnek: Öğretmen bir konuyu anlatır. Öğrenci soru sorar. Bu soru bir geri bildirimdir.'],
      q: 'Alıcının yorumuna göre tepkisini kodlayıp geri göndermesine ne denir?', a: 'Geri bildirim',
      h: 'Geri bildirim = dönüş bileti. Mesaj gitti mi, anlaşıldı mı?' },
    { id: '2-filtre', e: '🧹', t: 'Kısa mesaj, gürültü ve filtreleme', p: 3,
      s: ['İleti **kısa**, **çarpıcı** ve kolay akılda kalıcı kodlanmalıdır.',
          'Çünkü insanlar bugün hızlı yaşar ve yüzlerce ileti ile karşılaşır.',
          'Çarpıcı olmayan ileti alıcıya ulaşsa bile algılanmaz. Sadece bir **gürültü** olarak kalır.',
          'Alıcının birçok iletiden sadece bazılarını algılamasına **filtreleme** denir.'],
      q: 'Hedef kitlenin birçok iletiden yalnızca bazılarını algılayıp çoğunu algılamamasına ne denir?', a: 'Filtreleme',
      h: 'Filtre = süzgeç. Yüz mesaj gelir, birkaçı kalır.' },
    { id: '2-faktor', e: '🔺', t: 'Üç temel faktör', p: 4,
      s: ['İletişim için üç temel faktör gerekir: **kaynak**, **alıcı** ve mesaj.',
          'Bu üç faktör olmadan iletişim **olmaz**.',
          'İletişimin etkinliği de bu üç faktörün özelliklerine bağlıdır.',
          'Süreç kaynakla başlar. Kaynak, mesajın **kodlayıcısıdır**.'],
      q: 'İletişim süreci hangi faktörle başlar?', a: 'Kaynak ile',
      h: 'Her şey kaynakta başlar. Kaynak = mesajın mutfağı.' },
    { id: '2-kaynak', e: '🗣️', t: 'Gönderici, yani kaynak', p: 4,
      s: ['Gönderici, mesajın kaynağıdır ve iletişimi **başlatır**.',
          'İletişimde **en önemli sorumluluk** kaynağa aittir.',
          'Kaynak bir ya da daha fazla kişi, kurum ya da kuruluş olabilir.',
          'Kaynak mesajı, alıcının **zihinsel algı yeteneğine** göre kodlamalıdır.',
          'Alıcının algılayamadığı mesaj, onun için sadece bir **gürültüdür**.'],
      q: 'İletişimde en önemli sorumluluk kime aittir?', a: 'Kaynağa',
      h: 'Mesaj anlaşılmadıysa önce kaynağa bak.' },
    { id: '2-kisiler', e: '👥', t: 'Kişiler arası iletişim', p: 4,
      s: ['Kişiler arası iletişim **en az iki kişi** gerektirir: gönderici ve alıcı.',
          'Alıcı da gönderici de ikiden fazla olabilir.',
          'Kişiler arası iletişim, insanlar arasında **veri değişimini** sağlar.'],
      q: 'Kişiler arası iletişim en az kaç kişi gerektirir?', a: 'İki',
      h: 'Bir kişi kendi kendine konuşur, iki kişi iletişim kurar.' },
    { id: '2-ozellik', e: '🧑‍🏫', t: 'Kaynağın dört özelliği', p: 4,
      s: ['**1. Bilgili olmalıdır.** Bilgisi yoksa sadece bir aktarıcı olur.',
          '**2. Kodlama özelliği olmalıdır.** İyi kodlanmayan mesajın etkisi olmaz.',
          '**3. Düzlem ve rolüne uygun olmalıdır.** Mesajı, statüsüne ve rolüne uymalıdır.',
          '**4. Tanınmalıdır.** Tanınmayan ya da kötü tanınan kaynağın mesajı etki yapmaz.'],
      x: ['Bilgili kaynak örneği: Kitap bir araçtır. Asıl kaynak kitabın **yazarıdır**.', 'Kodlama: Aynı kültürdeki mesajlar **daha etkilidir**.', 'Rol: Bir öğrencinin müdüre emir vermesi rolüne uymaz.', 'Tanınma: Tanıdığın bir doktorun sözüne daha çok güvenirsin.'],
      q: 'Ünitede kaynağın taşıması gereken özellikler hangileridir?', a: 'Bilgili olmak, kodlama özelliği, düzlem ve role uygunluk, tanınmak',
      h: 'BKRT: Bilgi, Kod, Rol, Tanınma.' },
    { id: '2-semboller', e: '🗺️', t: 'Kaynağın kullandığı semboller', p: 4,
      s: ['Kaynak ses, yüz, beden ve sözcük gibi **sembolleri** etkin kullanmalıdır.',
          'Kaynak, **temsil eden iletişim araçlarını** da iyi kullanmalıdır.',
          'Kaynak dili hem ilk anlamlarıyla hem de **alt anlamlarıyla** kullanabilmelidir.'],
      x: ['Temsil eden iletişim araçları: kitap, fotoğraf, çizim, plan, harita, grafik, tablo'],
      q: 'Kitap, fotoğraf, harita ve grafik gibi araçlara ünitede ne ad verilir?', a: 'Temsil eden iletişim araçları',
      h: 'Temsil = yerine geçen. Harita, şehrin yerine geçer.' },
    { id: '2-mesaj', e: '✉️', t: 'Mesaj nedir?', p: 5,
      s: ['Mesaj, alıcı için **uyarı** görevi yapan sinyallerdir.',
          'Mesaj, kaynağın fikirlerinin **sembollere dönüşmüş** hâlidir.',
          'Sembollerin tek başına anlamı yoktur. Anlamı **gönderici ve alıcı** yükler.',
          'İki tarafın verdiği anlam aynıysa **tam iletişim** olur.',
          'Etkin iletişim için önce iletişimin **tam** olması gerekir.'],
      x: ['Konuşma: **duyulan** mesaj', 'Yazılı sözcük: **okunan** mesaj', 'Jest: **görülen ve hissedilen** mesaj'],
      q: 'Alıcının verdiği ve göndericinin algıladığı anlamlar birbirine uygunsa ne olur?', a: 'Tam iletişim olur',
      h: 'Aynı anlam iki tarafta = tam iletişim.' },
    { id: '2-uygunluk', e: '🎯', t: 'Mesaj hedefe uygun olmalı', p: 5,
      s: ['Etkin iletişim için mesaj **hedefe uygun** olmalıdır.',
          'Hedefin bilgisine, düşüncesine ve deneyimine uygun olmalıdır.',
          'Hedefin **tutum, inanç** ve değer yargılarına uygun olmalıdır.',
          'Hedefin ihtiyaçlarına, ilgi alanlarına ve **toplumdaki rolüne** uygun olmalıdır.'],
      x: ['Örnek: Çocuğa trafik kuralları çizgi film diliyle anlatılır. Mesaj, çocuğun bilgisine uygundur.'],
      q: 'Mesajın etkin olması için kime uygun olması gerekir?', a: 'Hedefe, yani alıcıya',
      h: 'Mesaj elbise gibidir: alıcının ölçüsüne göre dikilir.' },
    { id: '2-dil', e: '🔤', t: 'En önemli özellik: dil', p: 5,
      s: ['Mesajın en önemli özelliği **kullanılan dildir**.',
          'Dil ortak, **açık**, **net** ve kesin olmalıdır.',
          'Mesajın içeriği yanlış yoruma **yer bırakmamalıdır**.',
          'Gönderici, kodlarken alıcının **algılama yeteneğini** düşünmelidir.'],
      q: 'Mesajın taşıması gereken özelliklerden en önemlisi hangisidir?', a: 'Kullanılan dil',
      h: 'Dil net değilse mesaj sis içinde kaybolur.' },
    { id: '2-genel', e: '📮', t: 'Mesajın beş genel özelliği', p: 5,
      s: ['**1. Anlaşılır olmalıdır.** Hem şekil hem içerik anlaşılır olmalıdır.',
          '**2. Açık olmalıdır.** Kaynak, alıcıdan ne istediğini belirtmelidir.',
          '**3. Doğru zamanda iletilmelidir.** Her iletişimin bir yeri ve zamanı vardır.',
          '**4. Uygun kanalı izlemelidir.** Yanlış yoldan giden mesaj etkisini kaybeder.',
          '**5. Kaynak ve alıcı arasında kalmalıdır.** Aradaki aktarıcılar mesajı değiştirebilir.'],
      x: ['Beşinci özelliğe örnek: Mesaj kulaktan kulağa geçerken her kişi bir şey ekler. Sonunda alıcı bambaşka bir mesaj duyar.'],
      q: 'Mesaj kaynaktan alıcıya giderken aktarıcılar ek mesaj eklerse ne olabilir?', a: 'Alıcı beklenmeyen davranışlar gösterebilir',
      h: 'AAZKK: Anlaşılır, Açık, Zamanında, Kanalında, Kaynak-alıcı arasında.' },
    { id: '2-sozel', e: '📝', t: 'Sözel mesajlar', p: 6,
      s: ['**Sözel iletişim**, konuşma ve yazmadır. Kelimelere dayanır.',
          'Uygun kelimeler kullanılmalıdır. Anlaşılmayan kelimeler mesajı **bozar**.',
          'Uzman olmayan kişilerle konuşurken teknik terimler kullanılmamalıdır. Bunlara **jargon** denir.',
          'Resim ve sayılara dayanan **grafik iletişimi** de sözel iletişimin bir çeşididir.',
          'Grafikler sade olmalı ve kısa alt yazılarla açıklanmalıdır.'],
      x: ['Sözel iletişim örnekleri: yazılı talimat, iş mektubu, toplantı, grup tartışması', '❌ Hastaya: “Miyokard enfarktüsü geçirdiniz.”', '✅ Hastaya: “Kalp krizi geçirdiniz.”'],
      q: 'Uzman olmayan kişiler arasındaki iletişimde nelere yer verilmemelidir?', a: 'Özel deyimlere ve teknik terimlere, yani jargona',
      h: 'Jargon = meslek dili. Uzman olmayana sade konuş.' },
    { id: '2-sozelolmayan', e: '🤷', t: 'Sözel olmayan mesajlar', p: 6,
      s: ['Sözel olmayan mesajlar **jest ve mimiklere** dayanır.',
          'Jest ve mimikler kaynak ve alıcı tarafından **bilinmelidir**.',
          'Jest ve mimikler **kültürel yapıya** göre anlam kazanır.',
          'Bazen uzun bir cümle tek bir hareketle anlatılabilir.',
          'Her ortamda sözel olmayan mesaj **uygun değildir**. İzleyiciler yanlış anlayabilir.'],
      x: ['Örnek: Başını sallamak birçok yerde “evet” demektir. Ama bazı kültürlerde anlamı farklıdır.'],
      q: 'Jest ve mimikler neye göre anlam kazanır?', a: 'Kültürel yapıya göre',
      h: 'Jest bir kelimedir ama sözlüğü kültürdür.' }
  ],
  pairs: [
    ['Kodlama', 'Mesajı işarete dönüştürmek'], ['Kod açma', 'Mesajı çözmek'], ['Geri bildirim', 'Alıcının tepkisi'],
    ['Filtreleme', 'Az iletiyi algılamak'], ['Gürültü', 'Algılanmayan mesaj'], ['Jargon', 'Teknik terimler'],
    ['Tam iletişim', 'Aynı anlam iki tarafta'], ['Jest', 'Görülen ve hissedilen mesaj']
  ]
};

export const rows = `
2|3|Süreç|Ünitede iletişim hangi mesajlarla bilgi aktarma süreci olarak tanımlanır?|Yazılı, sözlü ve sözsüz|Yazılı ve sözlü; sözsüz mesajlar hariç|Sözlü ve görsel; yazılı mesajlar hariç|Yazılı ve görsel; sözlü mesajlar hariç|İletişim yazılı, sözlü ve sözsüz mesajlarla bilgi aktarma sürecidir.|Yalnızca konuşma yoluyla ve sözlü
2|3|Süreç|Aşağıdakilerden hangisi iletişimin üç önemli unsurundan biri değildir?|Gürültü|Kaynak|Mesaj|Alıcı|Üç temel unsur kaynak, mesaj ve alıcıdır.
2|3|Süreç|İletim süreci neyle başlar?|Kaynağın düşüncelerini kodlaması ve hedefe göndermesiyle|Alıcının cevap vermesiyle|Gürültüyle|Filtrelemeyle|Süreç kaynağın kodlaması ve göndermesiyle başlar.
2|3|Kodlama|Kaynağın mesajı hedefin anlayabileceği işaretlere dönüştürmesine ne denir?|Kodlama|Kod açma|Filtreleme|Geri bildirim|Bu işleme kodlama denir.
2|3|Geri bildirim|Alıcının tepkisini kodlayıp geri göndermesine ne denir?|Geri bildirim|Kodlama|Gürültü|Kanal|Bu, geri bildirimdir.
2|3|Geri bildirim|Geri bildirim kaynağa ne imkânı verir?|Amacının doğru algılanıp algılanmadığını kontrol etme|Mesajı silme|Alıcıyı değiştirme|Kanalı kapatma|Kaynak, hedefin tepkisine göre mesajının doğru algılanıp algılanmadığını kontrol eder.
2|3|Kodlama|İleti nasıl kodlanmalıdır?|Kısa, çarpıcı ve kolay akılda kalıcı|Uzun ve ayrıntılı|Karmaşık|Gizli|İleti kısa, çarpıcı, dikkat çekici ve akılda kalıcı olmalıdır.
2|3|Filtreleme|Hedef kitlenin birçok iletiden yalnızca bazılarını algılamasına ne denir?|Filtreleme|Kodlama|Geri bildirim|Kanal|Buna filtreleme denir.
2|3|Gürültü|Çarpıcı kodlanmayan bir ileti alıcının ortamına ulaşsa bile ne olarak kalır?|Gürültü öğesi|Geri bildirim|Tam iletişim|Kanal|Algılanmayan ileti bir gürültü öğesi olarak kalır.
2|4|Kaynak|Ünitede iletişimin üç temel faktörü hangileridir?|Kaynak, alıcı ve mesaj|Kanal, gürültü ve filtre|Ses, yazı ve resim|Kod, şifre ve anahtar|İletişimin temel faktörleri kaynak, alıcı ve mesajdır.
2|4|Kaynak|Mesajın kodlayıcısı kimdir?|Kaynak|Alıcı|Kanal|Aktarıcı|Kaynak mesajın kodlayıcısıdır.
2|4|Kaynak|İletişimde en önemli sorumluluk kime aittir?|Kaynağa|Alıcıya|Kanala|İzleyiciye|En önemli sorumluluk kaynağa aittir.
2|4|Kaynak|Alıcının algılayamadığı bir mesaj onun açısından nedir?|Sadece bir gürültü|Tam iletişim|Geri bildirim|Kodlama|Algılanamayan mesaj alıcı için sadece gürültüdür.
2|4|Kişiler arası|Kişiler arası iletişim en az kaç kişiyi gerektirir?|İki|Bir|Üç|Beş|En az bir gönderici ve bir alıcı gerekir.
2|4|Kaynak özellikleri|Gerekli bilgisi olmayan kaynak ne olmaktan öteye gidemez?|Bir aktarıcı|Bir yazar|Bir uzman|Bir lider|Bilgisi olmayan kaynak sadece aktarıcı olur.
2|4|Kaynak özellikleri|Kitap bir iletişim aracıysa asıl kaynak kimdir?|Kitabın yazarı|Kitabın okuru|Kitabın satıcısı|Kütüphaneci|Asıl kaynak kitabın yazarıdır.
2|4|Kaynak özellikleri|Kaynak alıcıyla benzer kültürdeyse ne olur?|Mesajı daha kolay kodlar|Mesajı kodlayamaz|İletişim durur|Mesaj gürültüye döner|Aynı kültürde mesajlar daha etkili olur.
2|4|Kaynak özellikleri|Statü ve rolüne uymayan mesaj gönderen kaynağın mesajına ne olur?|İşleme konmaz ya da olumsuz etki yaratır|Daha etkili olur|Hemen kabul edilir|Geri bildirim artar|Role uymayan mesaj işleme konmaz ya da olumsuz etkileşime yol açar.
2|4|Kaynak özellikleri|Tanınmayan ya da olumsuz tanınan kaynağın mesajı alıcıda ne yapar?|Etki yapmaz|Çok etki yapar|Tam iletişim sağlar|Filtreyi kaldırır|Tanınmayan veya olumsuz tanınan kaynağın mesajı etki yapmaz.
2|4|Semboller|Kitap, fotoğraf, harita, grafik ünitede nasıl adlandırılır?|Temsil eden iletişim araçları|Sözel olmayan mesajlar|Gürültü öğeleri|Filtreler|Bunlar temsil eden iletişim araçlarıdır.
2|5|Mesaj|Kaynağın fikirlerinin sembollere dönüşmüş hâli nedir?|Mesaj|Kanal|Gürültü|Filtre|Mesaj, fikirlerin sembollere dönüşmüş hâlidir.
2|5|Mesaj|Sembollere anlamı kim yükler?|Gönderici ve alıcı|Mesaj ve kanal|Gürültü ve geri bildirim|Yalnız fiziksel ortam|Sembollere anlamı gönderici ve alıcı yükler.|Kodun kendisi ve iletim aracı
2|5|Mesaj|Alıcının ve göndericinin verdiği anlamlar uyumluysa ne söz konusu olur?|Tam iletişim|Filtreleme|Gürültü|Kod çatışması|Anlamlar uyumluysa tam iletişim olur.
2|5|Mesaj|Jest nasıl bir mesajdır?|Görülen ve hissedilen mesaj|Okunan mesaj|Duyulan mesaj|Yazılan mesaj|Konuşma duyulan, yazı okunan, jest görülen ve hissedilen mesajdır.
2|5|Mesaj|Aşağıdakilerden hangisi mesajın hedefe uygun olma şartlarından biri değildir?|Kaynağın memleketine uygun olması|Hedefin ilgi alanlarına uygun olması|Hedefin değer yargılarına uygun olması|Hedefin toplumdaki rolüne uygun olması|Mesaj hedefin bilgisine, değerlerine, ihtiyaçlarına, ilgisine ve rolüne uygun olmalıdır.
2|5|Dil|Mesajın taşıması gereken en önemli özellik hangisidir?|Kullanılan dil|Uzunluğu|Rengi|Kâğıdı|En önemli özellik kullanılan dildir.
2|5|Genel özellikler|Kaynağın mesajla alıcıdan ne istediğini belirtmesi mesajın hangi özelliğidir?|Açıklık|Zamanlama|Kanal|Uzunluk|Açıklık, kaynağın alıcıdan ne istediğini belirtmesidir.
2|5|Genel özellikler|Uygun yolu izlemeden alıcıya varan mesaja ne olur?|Etkinliğini kaybeder|Daha etkili olur|Tam iletişim olur|Geri bildirim artar|Uygun kanalı izlemeyen mesaj etkinliğini kaybeder.
2|6|Genel özellikler|Mesaj aktarıcılar tarafından değiştirilirse alıcı ne yapabilir?|Beklenmeyen davranışlar gösterebilir|Hiç tepki vermez|Mesajı her zaman doğru anlar|Kaynağı tanır|Aktarıcılar ek mesaj eklerse alıcı beklenmeyen davranışlar gösterebilir.
2|6|Sözel|Sözel iletişim neye dayalıdır?|Kelimelere|Jestlere|Mimiklere|Renklere|Sözel iletişim kelimelere dayalıdır.
2|6|Sözel|Uzman olmayan kişiler arasında nelere yer verilmemelidir?|Teknik terimlere, yani jargona|Basit kelimelere|Kısa cümlelere|Örneklere|Özel deyimler ve teknik terimler, yani jargon kullanılmamalıdır.
2|6|Sözel|Resim ve sayılara dayalı iletişim hangisidir?|Grafik iletişimi|Jest iletişimi|Mimik iletişimi|Sözsüz iletişim|Grafik iletişimi sözel iletişimin bir başka çeşididir.
2|6|Sözel olmayan|Sözel olmayan mesajlar neye dayalıdır?|Jest ve mimiklere|Yazılı talimatlara|İş mektuplarına|Toplantılara|Sözel olmayan mesajlar jest ve mimiklere dayalıdır.
2|6|Sözel olmayan|Jest ve mimikler neye göre anlam kazanır?|Kültürel yapıya|Hava durumuna|Saate|Kanala|Jest ve mimikler kültürel yapıya göre anlam kazanır.
`;
