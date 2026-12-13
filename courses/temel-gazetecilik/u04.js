// Ünite 4 · Gazetecilik Yapan Araçların Ekonomik Özellikleri. Kaynak: temel-gazetecilik/pdf/MI103_unite4.pdf ("p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'Gazetecilik Yapan Araçların Ekonomik Özellikleri',
  short: 'Ekonomi ve haber verme',
  color: '#2E8B57',
  e: '💰',
  cards: [
    { id: '4-sermaye', e: '🏦', t: 'Büyük sermaye', p: 3,
      s: ['Basın, radyo ve televizyon **büyük sermaye** ile çalışır.',
          'Bu sermaye **özel** sermaye ya da **devlet** sermayesi olabilir.',
          '**Çoğulcu** sistemlerde büyük **anonim şirketler** basının parasını sağlar.',
          '**Tekelci** sistemlerde ise **devlet** finansmana katkı verir.'],
      x: ['Çoğulcu sistem: Birçok farklı sahip ve ses vardır.', 'Tekelci sistem: Tek bir güç, çoğunlukla devlet hâkimdir.', 'Bugün tekelci sistemler sözlü basında yazılı basına göre daha yaygındır.'],
      q: 'Çoğulcu haberleşme sistemlerinde basının finansmanını kim sağlar?', a: 'Büyük anonim şirketler',
      h: 'Çoğulcu = şirketler öder. Tekelci = devlet öder.' },
    { id: '4-zincir', e: '⛓️', t: 'Basın zincirleri ve özgürlük', p: 3,
      s: ['Teknolojiye ayak uydurmak için **büyük masraf** gerekir.',
          'Bu yüzden basın alanında büyük sermaye grupları ve **basın zincirleri** öne çıkar.',
          'Sonuçta gazete sayısı **azalır**. Kalanlar ise çok **güçlenir**.',
          'Genel kanıya göre bu birikim **basın özgürlüğünü kısıtlar**.'],
      q: 'Basında sermaye birikiminin basın özgürlüğüne etkisi hakkındaki genel kanı nedir?', a: 'Basın özgürlüğünü kısıtladığı',
      h: 'Az patron, az ses. Az ses, az özgürlük.' },
    { id: '4-ajans', e: '🌍', t: 'Büyük haber ajansları', p: 3,
      s: ['**Haber ajansları**, basının haber alma olanağını ve özgürlüğünü etkiler.',
          'Uluslar kendi ulusal ajanslarının yanında **büyük ajanslardan** da haber alır.',
          'Bu büyük ajanslar haber sağlamada adeta **yarış** hâlindedir.'],
      x: ['Büyük ajanslar: **Associated Press**, United Press International, **Reuter**, Agence France Presse, Tass'],
      q: 'Aşağıdakilerden hangisi ünitede sayılan büyük haber ajanslarından biridir?', a: 'Reuter',
      h: 'AP, UPI, Reuter, AFP, Tass: dünyanın haber toptancıları.' },
    { id: '4-uc', e: '📻', t: 'Radyo, televizyon, gazete: kim ne için?', p: 3,
      s: ['İnsanlar önce gazete okudu. Sonra radyo dinledi. Sonra televizyon izledi.',
          '**Hızlı** haber almak için insanlar **radyo** dinler.',
          'Olayları **yerinde oluyormuş** gibi izlemek için **televizyona** yönelir.',
          'Olayları **derinlemesine** öğrenmek için **gazete** okur.'],
      q: 'Olayları derinlemesine öğrenmek ve önemini kavramak için hangi araç tercih edilir?', a: 'Gazete',
      h: 'Radyo = hız. TV = canlı görüntü. Gazete = derinlik.' },
    { id: '4-haber', e: '📰', t: 'Haber verme işlevi', p: 3,
      s: ['**Haber verme**, gazeteciliğin **en önemli** ve temel işlevidir.',
          'Bu işlev sürekli **eleştirilir**.',
          'Eleştirilere göre bazı haberler tam yansıtılmaz ya da **kasten** hatalı gösterilir.',
          'Bazen bir sorun çok **abartılır**. Bazen de hiç önemsenmez.'],
      q: 'Gazeteciliğin en önemli ve temel işlevi nedir?', a: 'Haber verme',
      h: 'Gazetecinin bir numaralı işi: haber vermek.' },
    { id: '4-tanim', e: '✍️', t: 'Gazetecilik ve gazeteci tanımı', p: 3,
      s: ['Gazetecilik, kişilerin **sorunlarını çözmesine** yardım eden bilgileri ulaştırmaktır.',
          'Tanım: Gazetecilik, haber bilgilerinin toplanması, yazılması, düzenlenmesi ve **dağıtılmasıdır**.',
          '**Gazeteci**, en önemli bilgileri toplayıp haber olarak seçer.',
          'Gazeteci, kişileri bilgilendirerek **düşünmeye** sevk eder.'],
      q: 'Ünitedeki tanıma göre gazeteci kişileri neye sevk eder?', a: 'Düşünmeye',
      h: 'Topla, yaz, düzenle, dağıt. Sonra okur düşünsün.' },
    { id: '4-toplumsal', e: '🧩', t: 'Haber vermenin toplumsal işlevleri', p: 4,
      s: ['Kitle haberleşme araçları toplumda **merkezi** bir konumdadır.',
          'Haber vermenin yanında başka **toplumsal ve psiko-sosyal** işlevleri de vardır.',
          'Fikir ve değer aktarmak, araçların **eğitim** işleviyle birleşir.',
          'Bu da haber vermenin **toplumsallaşmadaki** rolünü gösterir.'],
      x: ['Diğer işlevler: kamuoyu oluşturma ve ikna, eğitim, eğlendirme, oyalama, **reklam**'],
      q: 'Fikirlerin ve değerlerin aktarımı kitle araçlarının hangi işleviyle bütünleşir?', a: 'Eğitim işleviyle',
      h: 'Haber + değer aktarımı = eğitim, toplumsallaşma.' },
    { id: '4-reklam', e: '🛍️', t: 'Reklam ve ikna', p: 4,
      s: ['Haber verme işlevi içinde araçlar malların tanıtımına da yönelir.',
          'Malların tanıtımına **reklam** denir.',
          'Reklam, ekonomik sistem hakkında **bilinçlendirir** ve satın almaya **ikna** eder.',
          'Haber verme bazen kişileri siyasal ve ekonomik açıdan ikna etmeyi de içerir.'],
      q: 'Malların tanıtımına ne ad verilir?', a: 'Reklam',
      h: 'Reklam = haber gibi görünen satış.' },
    { id: '4-eglence', e: '🎡', t: 'Eğlendirme ve dinlendirme', p: 4,
      s: ['Haber vermenin belki **en önemli** işlevi **eğlendirme ve dinlendirmedir**.',
          'Kişileri günün **bunaltıcı** sorunlarından uzaklaştırır.',
          'Onları hayal dünyasına iter. Sıkıntıdan arındırır.',
          'Bu işlev ilk kez yazılı basında **sansasyonel habercilikle** görüldü.'],
      x: ['Sansasyonel haber: Çok heyecan ve merak uyandırmak için abartılan haber'],
      q: 'Eğlendirme işlevi yazılı basında ilk kez hangi habercilikle görüldü?', a: 'Sansasyonel habercilikle',
      h: 'Sorundan kaç, hayale dal: eğlendirme işlevi.' },
    { id: '4-sari', e: '🟡', t: 'Sarı gazetecilik', p: 4,
      s: ['**Sarı gazetecilik**, sansasyonel haberlerin ilk kez **aşırı** ölçüde yer aldığı akımdır.',
          'Bugün **bulvar** ve **magazin** gazeteleriyle sürer.',
          'Bu gazetelerde bol resim, **az yazı** ve iri başlıklar vardır.',
          'En çok satan gazete ve dergiler **bu türdendir**.'],
      q: 'Sansasyonel haberlerin ilk kez aşırı ölçüde yer aldığı gazetecilik akımı hangisidir?', a: 'Sarı gazetecilik',
      h: 'Sarı gazete: büyük başlık, bol resim, az yazı, çok satış.' },
    { id: '4-gundem', e: '📌', t: 'Gündem koyma işlevi', p: 4,
      s: ['Gazetecilik yapan araçlar kişilere çeşitli **yararlar ve ödüller** kazandırır.',
          'Çeşitli sorunları **gündeme** getirir.',
          'Böylece kişilerin bu sorunlar üzerinde **düşünmesini** sağlar.',
          'Buna **gündem koyma** ve saptama işlevi denir.'],
      q: 'Sorunları gündeme getirerek kişilerin düşünmesini sağlayan işlev hangisidir?', a: 'Gündem koyma ve saptama işlevi',
      h: 'Medya neyi konuşacağımızı belirler.' },
    { id: '4-serbest', e: '🦅', t: 'Serbest gazetecilik', p: 4,
      s: ['**Serbest gazeteci**, hiçbir basın kuruluşuna **bağlı olmadan** çalışır.',
          'Makale, fotoğraf ya da program gibi işlerini gazetelere **satar**.',
          'Birçoğu kariyerine yerel gazetelere **mektup** yazarak başladı.',
          'Serbest gazetecilikte **cesaret**, ikna, sabır ve disiplin çok önemlidir.',
          'Serbest gazeteci aynı anda **birkaç** gazeteye katkı verebilir.'],
      x: ['Rhondda Cox, Amerikalı serbest gazeteci ve reklam yazarıdır.', 'Ona göre başarının sırrı **cesarettir**.', 'Editörü aramaktan ve reddedilmekten korkma. Israr eden kazanır.'],
      q: 'Rhondda Cox’a göre serbest gazetecilikte başarının sırrı nedir?', a: 'Cesaret',
      h: 'Serbest = bağımsız satıcı. Cesaret + ısrar.' },
    { id: '4-kaseli', e: '🪪', t: 'Kaşeli, yani kadrolu gazetecilik', p: 5,
      s: ['**Kaşeli gazeteci**, bir ya da birkaç gazeteye **bağlı** muhabirdir.',
          'Yayımlanan haber başına ücret ya da **maaş** alır.',
          'Ulaşım, film ve telefon gibi giderlerini **gazete** karşılar.',
          'Yerel ve ulusal gazeteler için çalışan muhabirlerin çoğu **kadroludur**.'],
      x: ['Serbest: Bağlı değil, işini satar, giderini kendisi öder.', 'Kaşeli: Gazeteye bağlı, maaş ya da telif alır, giderini gazete öder.'],
      q: 'Kaşeli muhabirin haberle ilgili ulaşım ve telefon giderlerini kim karşılar?', a: 'Gazete',
      h: 'Kaşe = gazetenin mührü. Gazeteye bağlısın, gazete öder.' }
  ],
  pairs: [
    ['Çoğulcu sistem', 'Anonim şirketler finanse eder'], ['Tekelci sistem', 'Devlet finanse eder'], ['Radyo', 'Hızlı haber'], ['Gazete', 'Derinlemesine haber'],
    ['Sarı gazetecilik', 'Sansasyonel haber'], ['Serbest gazeteci', 'Kuruluşa bağlı değil'], ['Kaşeli gazeteci', 'Kadrolu muhabir'], ['Reuter', 'Haber ajansı']
  ]
};

export const rows = `
4|3|Ekonomi|Basın, radyo ve televizyon nasıl bir sermaye ile çalışır?|Büyük sermaye|Küçük sermaye|Sermayesiz|Bağışla|Bu kurumlar büyük sermaye ile çalışır.
4|3|Ekonomi|Çoğulcu sistemlerde basının finansmanını kim sağlar?|Büyük anonim şirketler|Sadece devlet|Okurlar|Sendikalar|Çoğulcu sistemlerde büyük anonim şirketler finansman sağlar.
4|3|Ekonomi|Tekelci sistemlerde basının finansmanına kim katkı verir?|Devlet|Anonim şirketler|Reklamcılar|Sendikalar|Tekelci sistemlerde devletin finansman katkısı vardır.
4|3|Ekonomi|Günümüzde tekelci sistemler hangi alanda daha yaygındır?|Sözlü basında|Yazılı basında|Dergilerde|Kitaplarda|Tekelci sözlü basın sistemleri yazılı basına göre daha yaygındır.
4|3|Zincir|Basında sermaye birikimi gazete sayısını nasıl etkiler?|Azaltır, kalanları güçlendirir|Artırır|Değiştirmez|Hepsini kapatır|Birikim gazete sayısını azaltır, kalanları çok güçlendirir.
4|3|Zincir|Basında birikim hakkındaki genel kanı nedir?|Basın özgürlüğünü kısıtladığı|Özgürlüğü artırdığı|Hiç etkisi olmadığı|Haber kalitesini artırdığı|Genel kanı birikimin basın özgürlüğünü kısıtladığıdır.
4|3|Ajans|Aşağıdakilerden hangisi büyük bir haber ajansıdır?|Associated Press|Takvim-i Vakayi|La Gazette|Nieuwe Tydingen|Associated Press büyük haber ajanslarındandır.
4|3|Ajans|Yazılı ve sözlü basının haber alma özgürlüğünü etkileyen kuruluşlar hangileridir?|Haber ajansları|Reklam ajansları|Bankalar|Okullar|Haber ajansları basının haber alma olanağını etkiler.
4|3|Araçlar|İnsanlar hızlı haber almak için hangi aracı kullanır?|Radyo|Gazete|Dergi|Kitap|Hızlı haber almak için radyo dinlenir.
4|3|Araçlar|Olayları yerinde oluyormuş gibi izlemek için hangi araca yönelinir?|Televizyon|Gazete|Radyo|Dergi|Olayları yerinde izlemek için televizyona yönelinir.
4|3|Araçlar|Olayları derinlemesine öğrenmek için hangi araç okunur?|Gazete|Radyo|Televizyon|Afiş|Derinlik için gazete okunur.
4|3|Haber|Gazeteciliğin en önemli ve temel işlevi nedir?|Haber verme|Eğlendirme|Reklam|Satış|Haber verme gazeteciliğin temel işlevidir.
4|3|Haber|Haber verme işlevine yöneltilen eleştirilerden biri hangisidir?|Bazı sorunların aşırı abartılması|Haberlerin çok kısa olması|Gazetelerin pahalı olması|Radyonun yavaş olması|Eleştirilere göre bazı sorunlar abartılır ya da hiç önemsenmez.
4|3|Tanım|Gazetecilik tanımına göre haber malzemesi sayılan bilgilerle ne yapılır?|Toplanır, yazılır, düzenlenir ve dağıtılır|Toplanır, ancak yayından önce düzenlenmeden arşivlenir|Doğrudan kaynaklardan yayına, yazılmadan aktarılır|Yalnızca başlıklara ayrılır ve kaynaklara geri gönderilir|Gazetecilik bu dört işlemi içerir.|Dağıtılırken düzenleme ve yazma aşamaları atlanır
4|3|Tanım|Ünitedeki tanıma göre gazeteci kişileri neye sevk eder?|Düşünmeye|Satın almaya|Oy vermeye|Eğlenmeye|Gazeteci kişileri bilgilendirerek düşünmeye sevk eder.
4|4|İşlevler|Aşağıdakilerden hangisi haber vermenin yanında araçların yerine getirdiği işlevlerden biridir?|Kamuoyu oluşturma ve ikna|Vergi toplama|Yasa yapma|Yargılama|Kamuoyu oluşturma, eğitim, eğlendirme ve reklam bu işlevlerdendir.
4|4|İşlevler|Fikir ve değerlerin aktarımı hangi işlevle bütünleşir?|Eğitim|Reklam|Oyalama|Satış|Fikir ve değer aktarımı eğitim işleviyle bütünleşir.
4|4|İşlevler|Haber vermenin toplumsallaşmada oynadığı rol hangi işlevle ilgilidir?|Eğitim işlevi|Reklam işlevi|Oyalama işlevi|Satış işlevi|Değer aktarımı ve eğitim, toplumsallaşmadaki rolü gösterir.
4|4|Reklam|Malların tanıtımına ne ad verilir?|Reklam|Haber|Röportaj|Makale|Malların tanıtımı reklamdır.
4|4|Eğlence|Haber vermenin belki en önemli işlevi olarak hangisi gösterilir?|Eğlendirme ve dinlendirme|Reklam|Vergi|Propaganda|Ünitede en önemli işlev olarak eğlendirme ve dinlendirme gösterilir.
4|4|Eğlence|Eğlendirme işlevi yazılı basında ilk kez neyle görüldü?|Sansasyonel habercilikle|Haber ajanslarıyla|Radyoyla|Köşe yazılarıyla|Bu işlev ilk kez sansasyonel habercilikle görüldü.
4|4|Sarı|Sansasyonel haberlerin ilk kez aşırı ölçüde yer aldığı akım hangisidir?|Sarı gazetecilik|Araştırmacı gazetecilik|Barış gazeteciliği|Veri gazeteciliği|Bu akım sarı gazeteciliktir.
4|4|Sarı|Sarı gazetecilik bugün hangi gazetelerle sürer?|Bulvar ve magazin gazeteleri|Bilim dergileri|Resmi gazete|Ekonomi gazeteleri|Sarı gazetecilik bulvar ve magazin gazeteleriyle sürer.
4|4|Sarı|Bulvar gazetelerinin özelliği hangisidir?|Bol resim, az yazı ve iri başlık|Uzun makaleler|Resimsiz sayfalar|Küçük başlıklar|Bu gazeteler bol resimli, az yazılı ve iri başlıklıdır.
4|4|Gündem|Sorunları gündeme getirerek kişilerin düşünmesini sağlayan işlev hangisidir?|Gündem koyma ve saptama|Oyalama|Reklam|Eğlendirme|Bu işlev gündem koyma ve saptamadır.
4|4|Serbest|Hiçbir basın kuruluşuna bağlı olmadan çalışan gazeteciye ne denir?|Serbest gazeteci|Kaşeli gazeteci|Kadrolu muhabir|Editör|Bağımsız çalışan gazeteci serbest gazetecidir.
4|4|Serbest|Birçok serbest gazeteci kariyerine nasıl başlamıştır?|Yerel gazetelere mektup yazarak|Televizyonda sunuculukla|Ajans müdürlüğüyle|Matbaada çalışarak|Birçoğu yerel gazetelere mektup yazarak başlamıştır.
4|4|Serbest|Rhondda Cox’a göre serbest gazetecilikte başarının sırrı nedir?|Cesaret|Şans|Para|Tanıdık|Cox başarısının sırrının cesaret olduğunu söyler.
4|5|Kaşeli|Bir veya birkaç gazeteye bağlı, haber başına ücret ya da maaş alan muhabire ne denir?|Kaşeli gazeteci|Serbest gazeteci|Köşe yazarı|Okur temsilcisi|Bu muhabir kaşeli, yani kadrolu gazetecidir.
4|5|Kaşeli|Kaşeli muhabirlerin ulaşım ve telefon giderlerini kim karşılar?|Gazete|Muhabirin kendisi|Haber ajansı|Okurlar|Bu giderler gazete tarafından karşılanır.
4|5|Kaşeli|Yerel ve ulusal gazeteler için çalışan muhabirlerin çoğu nasıldır?|Kadrolu|Serbest|Gönüllü|Ücretsiz|Bu muhabirlerin çoğu kadroludur.
`;
