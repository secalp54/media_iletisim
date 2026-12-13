// Ünite 9 · Haber Kavramı. Kaynak: temel-gazetecilik/pdf/unite9.pdf ("p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'Haber Kavramı',
  short: 'Haber söylemi, gerçek, yorum ve haber türleri',
  color: '#7A5C2E',
  e: '📰',
  cards: [
    { id: '9-soylem', e: '🗣️', t: 'Haber söylemi', p: 3,
      s: ['Haberlerin seçimi ve sunuluş biçimi geniş bir **yanıltmaca** alanı oluşturabilir.',
          'Gerçek dışı haberler bile iyi düzenlenirse insanları **inandırabilir**.',
          'Haber bireyin **bilinçaltını** en çok besleyen öğedir.',
          'Haber dili, **profesyonel ilkelere** dayanması gereken tek metindir.'],
      x: ['Haberi etkileyen dış güçler:', 'Hedef kitlenin kimliği', 'Haber kaynağının kimliği', 'Hükümetin tutumu', 'Neyin gizli tutulduğu'],
      q: 'Bireyin bilinçaltını en çok besleyen öğe nedir?', a: 'Haber',
      h: 'Haber farkında olmadan zihne yerleşir.' },
    { id: '9-etik', e: '📏', t: 'Haber metninin kuralları', p: 3,
      s: ['Şaire “böyle yazamazsın” denemez. Romanın **katı kuralları** yoktur.',
          'Ama haber metni için **uyulması gereken** ilkeler belirlenmiştir.',
          'Bu ilkelere uymamak **etik ihlali** demektir.'],
      x: ['Haber odasındaki güçler:', 'İzlenen gazeteciliğin türü', 'Kitle iletişim aracının türü', 'Zaman, yer ve ekonomik kısıtlar'],
      q: 'Haber metni için belirlenen ilkelere uymamak ne anlama gelir?', a: 'Etik ihlali',
      h: 'Şiir özgür, haber kurallı.' },
    { id: '9-gercek', e: '🔦', t: 'Haber ve gerçek ilişkisi', p: 3,
      s: ['Olaylar haberin **hammaddesidir**.',
          'Haber olayla aynı olamaz. Bu yüzden haberde gerçek payı **değişkendir**.',
          '**Haber uçucudur**, gerçek kalıcıdır.',
          'Gerçekte zaman önemli değildir. Haberde ise **zamanlılık** önemlidir.'],
      q: 'Haber ile gerçek arasındaki temel fark nedir?', a: 'Haber uçucudur, gerçek kalıcıdır',
      h: 'Haber unutulur, gerçek kalır.' },
    { id: '9-lippmann', e: '🖼️', t: 'Walter Lippmann', p: 3,
      s: ['Haber ve gerçek ilişkisini **1920’lerde** **Walter Lippmann** değerlendirdi.',
          'Lippmann, Amerikalı yazar **William James**’in etkisinde kaldı.',
          'Lippmann’a göre **haber ile gerçek aynı değildir**.',
          'Haberin işlevi bir olayı **iletmektir**.',
          'Gerçeğin işlevi saklı olguları ortaya çıkarıp gerçeğin **resmini yapmaktır**.'],
      q: 'Haber ile gerçeğin aynı olmadığını 1920’lerde savunan kimdir?', a: 'Walter Lippmann',
      h: 'Lippmann: haber olayı taşır, gerçek resmi çizer.' },
    { id: '9-sadakat', e: '🎯', t: 'Gazeteci ve olaya sadakat', p: 3,
      s: ['Gazeteci olguları **seçerek** olayı bir çerçeveye oturtur.',
          'Gazeteci olaya, olanak verdiği ölçüde **sadık kalmalıdır**.',
          'Olaya sadık kalmak, onu **olgulara ait gerçeklere** dayandırmaktır.',
          'Haber gerçeği iyi yansıttığı ölçüde **önem kazanır**.'],
      q: 'Haber hangi ölçüde önem kazanır?', a: 'Gerçeği iyi yansıttığı ölçüde',
      h: 'Gerçeğe ne kadar yakınsa haber o kadar değerli.' },
    { id: '9-yorum', e: '⚖️', t: 'Haber ve yorum ayrımı', p: 4,
      s: ['Bu ilkeler **Avrupa Konseyi Parlamenterler Meclisi**’nin “Çözüm Tasarıları”ndandır.',
          'Temel ahlaki ilke: **Haber ile yorum** birbirinden ayrılmalıdır.',
          '**Haber**, gerçeklere ve verilere dayalı bilgilendirmedir.',
          '**Yorum**, yazanın düşüncelerini ve kişisel yargılarını içerir.',
          'Yorum öznel olduğu için doğruluğu eleştirilemez. Ama **dürüst** olmalıdır.'],
      x: ['Haber gerçeklere dayanmalı ve doğruluğu ispatlanabilmelidir.', 'Başlık ve özetler verileri yansıtmalıdır.', 'Yorum gerçekleri çarpıtmamalı ve gizlememelidir.'],
      q: 'Gazeteciliğin temel ahlaki ilkelerinden biri nedir?', a: 'Haber ile yorum arasında belirgin bir ayrım çizmek',
      h: 'Haber = olgu. Yorum = görüş. Karıştırma.' },
    { id: '9-egitim', e: '🎓', t: 'Haber ve eğitim', p: 4,
      s: ['Bilgi en önemli toplumsal üründür. Haber en önemli **toplumsal gereksinimlerden** biridir.',
          'Bu yüzden gazetecilik bir **kamu görevi** sayılır.',
          'Gazetecilik insanlara **düşünmeyi** ve akılcı davranmayı öğretmelidir.',
          'Gazeteci kişileri **uyarılarla** ve ipuçlarıyla düşünmeye yöneltmelidir.'],
      q: 'Gazetecilik neden kamu görevi sayılır?', a: 'Bilgi ve haber gibi iki toplumsal öğeyle ilişkili olduğu için',
      h: 'Gazeteci sadece haber vermez, düşündürür.' },
    { id: '9-gazeteci', e: '🧑‍💻', t: 'Bugünün gazetecisi', p: 4,
      s: ['Gazeteci için gerekli olan **geniş ve derin bir kültürdür**.',
          'Gazeteci **uzmanlaşmalı** ve eğitimini meslek boyunca sürdürmelidir.',
          'Gazeteci hem iletici hem de bir **filtre edici** olmalıdır.',
          'Gazeteci bir **veri tabanı yöneticisi** ve veri analizcisi olmak durumundadır.',
          'Gazetecinin yanılma oranı sıradan bir insana göre **çok daha az** olmalıdır.'],
      x: ['Düzenli kitap okuma oranları:', 'Japonya: **%14**', 'ABD: %12', 'İngiltere ve Fransa: %11', 'Türkiye: **on binde bir** civarı'],
      q: 'Türkiye’de düzenli kitap okuma oranı ne kadardır?', a: 'On binde bir civarında',
      h: 'Eskiden enerji yeterdi, bugün uzmanlık şart.' },
    { id: '9-sinif', e: '🗂️', t: 'Haberleri sınıflama', p: 5,
      s: ['Gazeteciler haberleri **sınıflamaz**. Onlar için önemli olan haberin **yeridir**.',
          'Sınıflama **gazetecilik eğitimi** görenler için kolaylıktır.',
          'Kaynaklara göre **uzmanlaşma** habere daha iyi yaklaşmayı sağlar.',
          'Konulara göre sınıflama **uzmanlık dallarını** belirler.'],
      x: ['Niteliklerine göre dört küme:', '1. Genel haberler', '2. Basit haberler', '3. Karmaşık haberler', '4. Özel konulu haberler'],
      q: 'Konulara göre yapılan sınıflama gazetecilikte neyi belirler?', a: 'Uzmanlık dallarını, yani news beats',
      h: 'Genel, basit, karmaşık, özel.' },
    { id: '9-genel', e: '📋', t: 'Genel ve basit haberler', p: 5,
      s: ['**Genel haberler** her zaman ortaya çıkan haberlerdir.',
          'Genel haberleri **herhangi bir muhabir** yazabilir.',
          '**Basit haberler** fazla yorum yapmadan yazılabilir.'],
      x: ['Genel haberler:', 'Kısa kişi haberleri', 'Konuşmalar, mülakatlar, yayınlar', 'Toplantılar ve törenler', 'Basit haberler:', 'Ölüm, hastalık, cenaze', 'Yangın ve kaza', 'Hava durumu ve cinayet'],
      q: 'Muhabirin fazla yorum yapmadan yazabileceği haberler hangileridir?', a: 'Basit haberler',
      h: 'Genel = her gün. Basit = yorumsuz.' },
    { id: '9-karmasik', e: '🧮', t: 'Karmaşık ve özel konulu haberler', p: 5,
      s: ['**Karmaşık haberlerde** muhabir temel bilgi toplamalı ve **yorum** yapmalıdır.',
          '**Özel konulu haberler** fazlasıyla uzmanlık ister. Yorum **mutlak zorunludur**.',
          'Polis-adliye haberleri **polis-adliye muhabirinin** alanıdır.',
          'Köşe yazarları mesleğe **yıllarını vermiş** ve sevilen kişilerdir.'],
      x: ['Karmaşık haberler:', 'Mahkeme ve davalar', 'Hükümet ve politika', 'İş, endüstri, tarım', 'Özel konulu haberler:', 'Sosyete, spor, edebiyat', 'Makale ve köşe yazıları'],
      q: 'Yorumun mutlak zorunlu olduğu haber türü hangisidir?', a: 'Özel konulu haberler',
      h: 'Karmaşık = yorum gerekli. Özel = yorum şart.' }
  ],
  pairs: [
    ['Walter Lippmann', 'Haber ile gerçek aynı değil'], ['William James', 'Lippmann’ı etkiledi'], ['Haber', 'Uçucu'], ['Gerçek', 'Kalıcı'],
    ['Avrupa Konseyi', 'Çözüm Tasarıları'], ['Japonya', '%14 kitap okuma'], ['Basit haber', 'Yorumsuz yazılır'], ['Özel konulu haber', 'Yorum zorunlu'],
    ['News beats', 'Uzmanlık dalları']
  ]
};

export const rows = `
9|3|Söylem|Haberlerin seçimi ve sunuluş biçimi neyi oluşturabilir?|Geniş bir yanıltmaca alanı|Kesin doğruluk|Sadece eğlence|Reklam yasağı|Haber söylemi geniş bir yanıltmaca alanı oluşturabilir.
9|3|Söylem|Aşağıdakilerden hangisi haberi etkileyen dış güçlerdendir?|Hükümetin tutumu|Kâğıdın rengi|Matbaanın yeri|Yazı tipi|Hükümetin tutumu haberi etkileyen dış güçlerdendir.
9|3|Söylem|Bireyin bilinçaltını en çok besleyen öğe nedir?|Haber|Roman|Şiir|Reklam afişi|Bilinçaltını en çok besleyen öğe haberdir.
9|3|Söylem|Profesyonel ilkelere dayanması gereken tek metin hangisidir?|Haber metni|Şiir|Roman|Senaryo|Haber dili profesyonel ilkelere dayanmalıdır.
9|3|Söylem|Haber metni için belirlenen ilkelere uymamak ne demektir?|Etik ihlali|Üslup tercihi|Sanatsal özgürlük|Yaratıcılık|Bu ilkelere uymamak etik ihlalidir.
9|3|Gerçek|Haberlerin hammaddesi nedir?|Olaylar|Yorumlar|Reklamlar|Fotoğraflar|Olaylar haberin hammaddesidir.
9|3|Gerçek|Haberde gerçek payı nasıldır?|Değişkendir|Her zaman yüzde yüzdür|Sıfırdır|Sabittir|Haber olayla özdeş olmadığından gerçek payı değişkendir.
9|3|Gerçek|Haber ve gerçek için hangisi doğrudur?|Haber uçucu, gerçek kalıcıdır|Haber kalıcı, gerçek uçucudur|İkisi de uçucudur|İkisi aynıdır|Haber uçucu, gerçek kalıcıdır.
9|3|Gerçek|Zamanlılık öğesi hangisi için önemlidir?|Haber|Gerçek|İkisi de değil|Sadece roman|Zamanlılık haber için önemlidir.
9|3|Lippmann|Haber ile gerçek ilişkisini 1920’lerde değerlendiren kimdir?|Walter Lippmann|Wilbur Schramm|Pulitzer|Hearst|Bu değerlendirmeyi Walter Lippmann yapmıştır.
9|3|Lippmann|Lippmann hangi yazarın etkisinde kalmıştır?|William James|Karl Marx|Freud|Engels|Lippmann William James’in etkisinde kalmıştır.
9|3|Lippmann|Lippmann’a göre haberin işlevi nedir?|Bir olayı iletmek|Gerçeğin resmini yapmak|Okuru eğlendirmek|Reklam yapmak|Haberin işlevi bir olayı iletmektir.
9|3|Lippmann|Lippmann’a göre gerçeğin işlevi nedir?|Saklı olguları ortaya çıkarıp gerçeğin resmini yapmak|Olayı hızla iletmek|Okuru yönlendirmek|Satışı artırmak|Gerçeğin işlevi gerçeğin resmini yapmaktır.
9|3|Sadakat|Olaya sadık kalmak ne demektir?|Olayı olgulara ait gerçeklere dayandırmak|Olayı süslemek|Olaya yorum katmak|Olayı kısaltmak|Olaya sadakat olgulara ait gerçeklere dayanmaktır.
9|4|Yorum|Haber ve yorum ilkelerini “Çözüm Tasarıları” adıyla belirleyen kurum hangisidir?|Avrupa Konseyi Parlamenterler Meclisi|Birleşmiş Milletler|NATO|Dünya Bankası|Bu ilkeler Avrupa Konseyi Parlamenterler Meclisi’ne aittir.
9|4|Yorum|Gazeteciliğin temel ahlaki ilkelerinden biri hangisidir?|Haber ile yorumun ayrılması|Haber ile reklamın karıştırılması|Yorumun gizlenmesi|Kaynağın uydurulması|Haber ile yorum birbirinden ayrılmalıdır.
9|4|Yorum|Gerçeklere ve verilere dayalı bilgilendirmeye ne denir?|Haber|Yorum|Makale|Deneme|Bu haberin tanımıdır.
9|4|Yorum|Yazanın düşüncelerini, inançlarını ve kişisel yargılarını içeren metin hangisidir?|Yorum|Haber|Bülten|Ajans haberi|Bu yorumun tanımıdır.
9|4|Yorum|Yorum öznel olduğu için ne yapılamaz?|Doğruluğu üzerine eleştiri yapılamaz|Yayımlanamaz|Okunamaz|İmzalanamaz|Yorumun doğruluğu eleştirilemez, ama dürüst olmalıdır.
9|4|Yorum|Haber yayını neye dayandırılmalıdır?|Gerçeklere ve doğruluğu ispatlanabilir verilere|Söylentilere|Kişisel görüşlere|Tahminlere|Haber gerçeklere dayanmalıdır.
9|4|Eğitim|En önemli toplumsal ürün olarak ne gösterilir?|Bilgi|Para|Kâğıt|Teknoloji|Bilgi en önemli toplumsal üründür.
9|4|Eğitim|Gazetecilik bir yönüyle ne sayılmaktadır?|Kamu görevi|Hobi|Ticari sır|Askerî görev|Gazetecilik kamu görevi sayılır.
9|4|Eğitim|Gazetecilik kişilere neyi öğretmeye yoğunlaşmalıdır?|Düşünmeyi ve akılcı davranmayı|Ezberlemeyi|Tüketmeyi|Taklit etmeyi|Gazetecilik düşünmeyi ve akılcı davranmayı öğretmelidir.
9|4|Gazeteci|Gazeteci için her şeyden önce gerekli olan nedir?|Geniş ve derin bir kültür|Pahalı bir kamera|Çok takipçi|Yüksek ses|Gazeteci için geniş ve derin bir kültür gereklidir.
9|4|Gazeteci|Bugünün gazetecisi bilgi toplayıcı olmanın yanında ne olmalıdır?|Filtre edici ve yorumlayıcı|En hızlı gelen bilgiyi olduğu gibi çoğaltan|Yayın çizelgesini hazırlayıp içeriğe karışmayan|Arşiv verisini incelemeden depolayan|Gazeteci filtre edici ve yorumlayıcı olmalıdır.|Yalnızca olayın görsel malzemesini seçen
9|4|Gazeteci|Düzenli kitap okuma oranı yüzde 14 olan ülke hangisidir?|Japonya|ABD|İngiltere|Fransa|Japonya’da oran %14’tür.
9|4|Gazeteci|ABD’de düzenli kitap okuma oranı yüzde kaçtır?|%12|%14|%11|%5|ABD’de oran %12’dir.
9|4|Gazeteci|Türkiye’de düzenli kitap okuma oranı ne kadardır?|On binde bir civarı|Yüzde 14|Yüzde 11|Yüzde 50|Türkiye’de oran on binde bir civarındadır.
9|5|Sınıf|Gazetecilik mesleğinde çalışanlar haberleri sınıflar mı?|Hayır, haberin yerini belirlerler|Evet, her gün sınıflarlar|Sadece spor haberlerini sınıflarlar|Sadece yabancı haberleri sınıflarlar|Gazeteciler haberleri sınıflamaz, yerini belirler.
9|5|Sınıf|Haberlerin sınıflandırılması kimler için kolaylıktır?|Gazetecilik eğitimi görenler için|Okurlar için|Reklamcılar için|Matbaacılar için|Sınıflama gazetecilik öğrencileri için kolaylıktır.
9|5|Sınıf|Niteliklerine göre haberler kaç kümede toplanır?|Dört|İki|Üç|Altı|Haberler niteliklerine göre dört kümede toplanır.
9|5|Sınıf|Gazetecilikteki uzmanlık dallarının İngilizce adı nedir?|News beats|Breaking news|Fake news|Hard news|Uzmanlık dallarına news beats denir.
9|5|Genel|Konuları itibarıyla her zaman ortaya çıkan haberler hangileridir?|Genel haberler|Özel konulu haberler|Karmaşık haberler|Basit haberler|Bunlar genel haberlerdir.
9|5|Genel|Toplantılar ve törenler hangi haber kümesindedir?|Genel haberler|Basit haberler|Karmaşık haberler|Özel konulu haberler|Toplantı ve törenler genel haberlerdir.
9|5|Basit|Yangın ve kaza haberleri hangi kümededir?|Basit haberler|Genel haberler|Karmaşık haberler|Özel konulu haberler|Yangın ve kaza basit haberlerdir.
9|5|Karmaşık|Muhabirin temel bilgi toplamasını ve yorum yapmasını zorunlu kılan haberler hangileridir?|Karmaşık haberler|Basit haberler|Genel haberler|Kısa kişi haberleri|Bunlar karmaşık haberlerdir.
9|5|Karmaşık|Hükümet ve politika haberleri hangi kümededir?|Karmaşık haberler|Basit haberler|Genel haberler|Özel konulu haberler|Hükümet ve politika karmaşık haberlerdir.
9|5|Özel|Yorumun mutlak zorunlu olduğu haberler hangileridir?|Özel konulu haberler|Basit haberler|Genel haberler|Kısa kişi haberleri|Özel konulu haberlerde yorum zorunludur.
9|5|Özel|Spor haberleri hangi kümededir?|Özel konulu haberler|Basit haberler|Genel haberler|Karmaşık haberler|Spor özel konulu haberlerdendir.
9|5|Özel|Hükümet ve politika haberleri hangi muhabirlerin uzmanlık alanıdır?|Hükümet-parlamento muhabirlerinin|Spor muhabirlerinin|Sosyete muhabirlerinin|Magazin muhabirlerinin|Bu alan hükümet-parlamento muhabirlerinindir.
`;
