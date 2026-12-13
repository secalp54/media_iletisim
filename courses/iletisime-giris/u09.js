// Ünite 9 · İletişim Engellerini Aşma Yolları. Kaynak: iletisime-giris/pdf/unite9.pdf ("p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'İletişim Engellerini Aşma Yolları',
  short: 'Engelleri aşma yöntemleri ve empati',
  color: '#B23A6B',
  e: '🌉',
  cards: [
    { id: '9-ilk', e: '🔍', t: 'Engeli aşmanın ilk adımı', p: 3,
      s: ['**İletişim engelleri**, iletişimin etkinliğini azaltan faktörlerdir.',
          'En etkin yol önce **engelin farkına varmak**, sonra onu ortadan kaldırmaktır.',
          'Önce engelin **türü ve kaynağı** tespit edilir.',
          'Sonra engele en uygun **aşma yöntemi** geliştirilir.'],
      x: ['Engellerin kaynakları:', 'Algılama ve dil farklılıkları', 'Gürültü ve duygusal tepkiler', 'Sözlü ve sözsüz iletişim uyuşmazlığı', 'Güvensizlik ve ağdalı ifadeler'],
      q: 'İletişim engellerini ortadan kaldırmanın en etkin yolu nedir?', a: 'Önce engelin farkına varmak, sonra onu ortadan kaldırmak',
      h: 'Görmediğin engeli aşamazsın.' },
    { id: '9-yontem', e: '🛠️', t: 'Genel yöntemler', p: 3,
      s: ['Kaynak mesajı alıcının **anlayacağı** biçimde vermelidir.',
          'Mesaj yalnız sözlü olmamalı. **Resim, çizim, işaret** gibi sembollerle de desteklenmelidir.',
          'Mesaj alıcının ilgisini çekecek **gerçek örneklerle** desteklenmelidir.',
          'Kaynağın ve alıcının fiziksel ve **psikolojik** rahatsızlıkları giderilmelidir.',
          'Mesajın anlaşılıp anlaşılmadığı **geri bildirimle** kontrol edilmelidir.'],
      q: 'Mesajın anlaşılıp anlaşılmadığı nasıl kontrol edilir?', a: 'Geri bildirimle',
      h: 'Anlattın mı? Anlaşıldı mı? Geri bildirim söyler.' },
    { id: '9-kisisel', e: '🧩', t: 'Kişisel engelleri aşmak', p: 3,
      s: ['**Algılama farkı**: Çözüm **empatik** iletişim kurmaktır.',
          '**Dil farkı**: **Jargon**, yani meslek dili az kullanılır. Doğal ve yalın bir dil seçilir.',
          '**Gürültü**: En iyi yol gürültüye neden olan faktörü ortadan kaldırmaktır.',
          '**Duygusal tepki**: Her insanın duygularının farklı olduğu kabul edilir.',
          '**Sözlü ve sözsüz uyuşmazlık**: Yanlış anlaşılacak söz ve davranışların farkına varılır.'],
      x: ['Dil engelinde gönderici alıcıyı **soru sormaya** teşvik etmelidir.'],
      q: 'Algılama farklılıklarından kaynaklanan engeli aşmanın yolu nedir?', a: 'Empatik iletişim kurmak',
      h: 'Her engelin kendi anahtarı var.' },
    { id: '9-guven', e: '🤝', t: 'Güven ve ağdalı ifade', p: 4,
      s: ['Güvensizliği ortadan kaldırmanın en etkin yolu **güven yaratmaktır**.',
          'Güvenilirlik **dürüstlük**, adalet duygusu ve iyi niyetten doğar.',
          '**Ağdalı ifade**, süslü ve ağır anlatımdır.',
          'Ağdalı ifadeden kaçınmak **belirsizliği** azaltır ve gürültüyü etkisiz kılar.'],
      x: ['Güvenilirliği oluşturan özellikler:', 'Dürüstlük ve adalet duygusu', 'İyi niyet ve yetenek', 'Sorumluluk duygusu', 'Başkalarınca iyi tanınmak'],
      q: 'Güvensizliği ortadan kaldırmanın en etkin yolu nedir?', a: 'Güven yaratmak',
      h: 'Güven söylenmez, gösterilir.' },
    { id: '9-tedbir', e: '📣', t: 'Diğer tedbirler', p: 4,
      s: ['**Alıcının duygu dünyasını ayarlamak**: Mesaj karşı tarafın duygusuna göre ayarlanır.',
          '**Geri bildirim**: Alıcının mesajı yorumlayıp **kaynağa geri iletmesidir**.',
          '**Pekiştirme**: Mesajı tekrarlamak ya da önemli yerlerin **altını çizmektir**.',
          'Yazılı iletişimde pekiştirme, sözlü iletişimdeki **beden dilinin** yerine geçer.',
          'Dilin gücü karmaşıklıkta değil, **herkesçe anlaşılmasındadır**.'],
      q: 'Yazılı iletişimde pekiştirme neyin yerine geçer?', a: 'Sözlü iletişimdeki beden dilinin',
      h: 'Tekrar et, altını çiz, sade konuş.' },
    { id: '9-yuzyuze', e: '👥', t: 'Yüz yüze iletişim ve farklı kanallar', p: 4,
      s: ['**Yüz yüze iletişim** en etkin iletişim biçimidir.',
          'Çünkü gönderici alıcıdan **doğrudan geri bildirim** alır.',
          'İnsanlar sözlü iletişimde kendini **daha açık** ifade eder.',
          'Sözler **davranışlarla** desteklenmelidir.',
          'Sözlü bir konu **yazılı kanıtlarla** pekiştirilirse yararlı olur.'],
      q: 'Yüz yüze iletişim neden en etkin iletişim biçimidir?', a: 'Gönderici alıcıdan doğrudan geri bildirim alabildiği için',
      h: 'Yüz yüze = anında geri bildirim.' },
    { id: '9-empati', e: '❤️', t: 'Empati nedir?', p: 5,
      s: ['**Empati**, kendini karşındakinin yerine koyup olaylara **onun gözüyle** bakmaktır.',
          'Empatide karşı tarafın duygularını **doğru** anlamak gerekir.',
          'Empati bir **fanatizm**, yani körü körüne bağlılık değildir.',
          '**Can kulağıyla dinlemek**, empatik dinlemenin tanımıdır.',
          'Empati için **ben-merkezcilikten** uzaklaşmak zorunludur.'],
      x: ['Can kulağı: gönlümüzün kulağı', 'Anlamak için dinlemek demektir.'],
      q: 'Empatik dinlemenin tanımı nedir?', a: 'Can kulağıyla dinlemek',
      h: 'Empati = onun ayakkabısıyla yürümek.' },
    { id: '9-empatiozel', e: '🌱', t: 'Empati kurabilmek için', p: 5,
      s: ['Karşımızdakinin **bizden farklı** değer ve inançları olduğu kabul edilir.',
          'Kişi iyi ya da kötü diye **yargılanmaz**. Sadece durumu anlaşılmaya çalışılır.',
          'Empatik kişi **iş birliğine** ve dayanışmaya açıktır.',
          'Pek çok sorunun temelinde **empatiyi geliştirememek** yatar.',
          'Evlilikte empati ilişkinin başarısını **büyük ölçüde** etkiler.'],
      q: 'Empati kurmak için karşımızdaki kişiye nasıl yaklaşmalıyız?', a: 'Yargılamadan, sadece durumunu anlamaya çalışarak',
      h: 'Yargılama, anla.' },
    { id: '9-basamak', e: '🪜', t: 'Empatinin dört basamağı', p: 5,
      s: ['Empatinin **dört** temel basamağı vardır.',
          'Her basamağın **düşünce ve duygu** olmak üzere iki alt boyutu vardır.',
          '**Onlar basamağı**: Dinlenmezsin. “Herkes böyle yapıyor” denir. Görünüşte empatidir.',
          '**Ben basamağı**: Cümleler “ben olsaydım” diye başlar. **Ben-merkezcidir**.'],
      x: ['1. Onlar basamağı', '2. Ben basamağı', '3. Sen basamağı', '4. Biz basamağı'],
      q: 'Cümlelerin “ben olsaydım” diye başladığı empati basamağı hangisidir?', a: 'Ben basamağı',
      h: 'Onlar, Ben, Sen, Biz.' },
    { id: '9-sen', e: '🫶', t: 'Sen ve biz basamakları', p: 6,
      s: ['**Sen basamağı** empatinin **kurulduğu** basamaktır.',
          'Bu basamakta amaç çözüm bulmak değil, **doğru anlamaktır**.',
          'Bir insana en büyük yardım onu **dinleyebilmektir**.',
          '**Biz basamağında** çözüm yolları araştırılır. Duygudaşlık burada gerçekleşir.',
          'Çözüme **danışan** karar verir. Bizim görevimiz ona yardım etmektir.'],
      x: ['Sen basamağı örneği:', 'Ali: Çok üzgünüm Ayşe.', 'Ayşe: Demek çok üzgünsün, anlatmak ister misin?'],
      q: 'Empatinin kurulduğu basamak hangisidir?', a: 'Sen basamağı',
      h: 'Sen = anla. Biz = birlikte çöz.' },
    { id: '9-oge', e: '🔄', t: 'Empatik iletişimin öğeleri', p: 6,
      s: ['Kişinin rolüne **kısa bir süre** girilir, sonra kendi yerimize döneriz.',
          'Karşımızdakinin duygu ve düşüncelerini **doğru** anlamamız gerekir.',
          'Son öğe: Anladığımızı karşı tarafa **iletmektir**.',
          'Anladığımızı **ifade edemezsek** empati süreci tamamlanmaz.',
          'Örgütlerde empatik iletişim **verimliliği** artırır.'],
      x: ['Empatinin üç öğesi:', '1. Karşındakinin yerine geçmek', '2. Duygu ve düşüncesini doğru anlamak', '3. Bu anlayışı ona iletmek, yani **feed-back**'],
      q: 'Empati tanımındaki son öğe nedir?', a: 'Empatik anlayışın karşıdaki kişiye iletilmesi',
      h: 'Yerine geç, doğru anla, söyle.' }
  ],
  pairs: [
    ['Algılama farkı', 'Empatik iletişim'], ['Dil farkı', 'Yalın dil'], ['Güvensizlik', 'Güven yaratmak'], ['Pekiştirme', 'Tekrar ve altını çizme'],
    ['Yüz yüze iletişim', 'En etkin biçim'], ['Can kulağı', 'Empatik dinleme'], ['Ben basamağı', 'Ben olsaydım'], ['Sen basamağı', 'Empatinin kurulduğu yer'],
    ['Biz basamağı', 'Çözüm araştırma'], ['Onlar basamağı', 'Görünüşte empati']
  ]
};

export const rows = `
9|3|Giriş|İletişimin etkinliğini engelleyen faktörlere ne denir?|İletişim engelleri|Geri bildirim|Pekiştirme|Empati|Bunlar iletişim engelleridir.
9|3|Giriş|İletişim engellerini ortadan kaldırmanın en etkin yolunun ilk adımı nedir?|Engelin farkına varmak|Konuşmayı kesmek|Sesi yükseltmek|Konuyu değiştirmek|Önce engelin farkına varmak gerekir.
9|3|Yöntem|Kaynağın mesajları yalnız sözlü olmamalıdır. Başka hangi biçimde olmalıdır?|Resim, çizim ve işaret gibi sembollerle|Yalnızca ses düzeyi ve vurgu değişiklikleriyle|Yalnızca açıklayıcı cümleleri daha hızlı söyleyerek|Yalnızca başka bir dilde sözel tekrar yaparak|Mesaj resim, çizim ve işaretlerle de desteklenmelidir.|Sözlü anlatımı yalnızca telaffuz alıştırmasına çevirerek
9|3|Yöntem|Mesajın anlaşılıp anlaşılmadığı neyle kontrol edilir?|Geri bildirimle|Gürültüyle|Jargonla|Statüyle|Geri bildirim anlaşılmayı kontrol eder.
9|3|Kişisel|Algılama farklılıklarından doğan engeli aşmanın yolu nedir?|Empatik iletişim kurmak|Daha hızlı konuşmak|Teknik terim kullanmak|Yazışmayı kesmek|Çözüm empatik iletişimdir.
9|3|Kişisel|Dil farklılığını ortadan kaldırmaya ne yardımcı olur?|Doğal ve yalın bir dil|Yoğun jargon|Yabancı kelimeler|Uzun cümleler|Doğal ve yalın dil dil engelini azaltır.
9|3|Kişisel|Dil engeli ortaya çıktığında gönderici ne yapmalıdır?|Alıcıyı soru sormaya teşvik etmeli|Konuşmayı bitirmeli|Sesini yükseltmeli|Konuyu değiştirmeli|Gönderici alıcıyı soru sormaya teşvik etmelidir.
9|3|Kişisel|Gürültü engelini aşmanın en iyi yolu nedir?|Gürültüye neden olan faktörü ortadan kaldırmak|Daha yüksek sesle konuşmak|Mesajı kısaltmak|Kulak tıkacı takmak|En iyi yol gürültünün nedenini kaldırmaktır.
9|3|Kişisel|Duygusal engelleri aşmanın en iyi yolu nedir?|Her insanın farklı duygusal özellikleri olduğunu kabul etmek|Duyguları yok saymak|Karşıyı suçlamak|Tartışmayı kazanmak|Duyguları anlamak ve farklılığı kabul etmek gerekir.
9|4|Güven|Güvensizliği ortadan kaldırmanın en etkin yolu nedir?|Güven yaratmak|Sessiz kalmak|Tehdit etmek|Gizli konuşmak|En etkin yol güven yaratmaktır.
9|4|Güven|Aşağıdakilerden hangisi güvenilirliği oluşturan özelliklerdendir?|Dürüstlük|Kibir|Bencillik|Sabırsızlık|Güvenilirlik dürüstlükten doğar.
9|4|Ağdalı|Ağdalı ifadeden kaçınmak neyi azaltır?|Mesajdaki belirsizliği|Mesajın uzunluğunu artırır|Güveni|Empatiyi|Ağdalı ifadeden kaçınmak belirsizliği azaltır.
9|4|Tedbir|Kaynağın gönderdiği mesajı alıcının yorumlayıp kaynağa geri iletmesine ne denir?|Geri bildirim|Pekiştirme|Gürültü|Jargon|Bu, geri bildirimdir.
9|4|Tedbir|Mesajın birkaç kez tekrarlanmasına ya da önemli yerlerinin altının çizilmesine ne denir?|Pekiştirme|Süzgeç|Ağdalı ifade|Gürültü|Buna pekiştirme denir.
9|4|Tedbir|Yazılı iletişimde pekiştirme neyin yerine geçer?|Beden dilinin|Sesin|Kâğıdın|Kalemin|Yazılı iletişimde pekiştirme beden dilinin yerine geçer.
9|4|Tedbir|Dilin gücü nerededir?|Herkesçe kolay anlaşılmasında|Karmaşık kullanımında|Yabancı kelimelerde|Uzun cümlelerde|Dilin gücü kolay anlaşılmasındadır.
9|4|Yüz yüze|En etkin iletişim biçimi hangisidir?|Yüz yüze iletişim|Mektup|E-posta|Duyuru panosu|En etkin biçim yüz yüze iletişimdir.
9|4|Yüz yüze|Yüz yüze iletişimin en etkin olmasının nedeni nedir?|Doğrudan geri bildirim alınması|Daha ucuz olması|Daha uzun sürmesi|Kayıt altına alınması|Gönderici doğrudan geri bildirim alır.
9|4|Kanal|Sözlü bir konuyu sunarken ne yapmak yararlı olur?|Yazılı kanıtlarla pekiştirmek|Sözlü içeriğin kanıtlarını yalnızca sunum bitince hatırlamak|Örnek vermeden görüşleri birbirinin ardına sıralamak|Yazılı kanıtı konuyla ilişkilendirmeden ayrı bir yerde sunmak|Sözlü konu yazılı kanıtlarla pekiştirilmelidir.|Anlatımı yazılı iz bırakmadan yalnızca sözlü tekrarlarla sürdürmek
9|5|Empati|Kendini karşındakinin yerine koyup olaylara onun bakış açısıyla bakmaya ne denir?|Empati|Sempati|Fanatizm|Ben-merkezcilik|Bu tanım empatiye aittir.
9|5|Empati|Empatinin en önemli noktası olarak vurgulanan kelime hangisidir?|Doğru|Hızlı|Gizli|Güçlü|Empatide duyguları doğru anlamak esastır.
9|5|Empati|Empati için hangisi söylenebilir?|Körü körüne bağlılık değildir|Fanatizmdir|Ben-merkezciliktir|Yargılamaktır|Empati bir fanatizm değildir.
9|5|Empati|Empatik dinlemenin tanımı nedir?|Can kulağıyla dinlemek|Yarım kulakla dinlemek|Hiç dinlememek|Not almak|Empatik dinleme can kulağıyla dinlemektir.
9|5|Empati|Empatik anlayışın gelişmesi için neden uzaklaşmak zorunludur?|Ben-merkezcilikten|Dinlemekten|İş birliğinden|Dayanışmadan|Ben-merkezcilikten uzaklaşmak zorunludur.
9|5|Empati|Empatinin hangi ilişkide başarıya büyük etkisi olduğu belirtilir?|Evlilikte|Trafikte|Sporda|Ticarette|Evlilikte empati ilişkinin başarısını etkiler.
9|5|Basamak|Empatinin kaç temel basamağı vardır?|Dört|İki|Üç|Beş|Empatinin dört basamağı vardır.
9|5|Basamak|Empati basamaklarının her biri hangi iki alt boyuttan oluşur?|Düşünce ve duygu|Ses ve görüntü|Zaman ve mekân|Kaynak ve alıcı|Her basamak düşünce ve duygu boyutundan oluşur.
9|5|Basamak|“Herkes böyle yapıyor, yapacak bir şey yok” sözü hangi basamağa aittir?|Onlar basamağı|Ben basamağı|Sen basamağı|Biz basamağı|Bu söz onlar basamağına aittir.
9|5|Basamak|“Ben olsaydım” diye başlayan cümleler hangi basamağa aittir?|Ben basamağı|Onlar basamağı|Sen basamağı|Biz basamağı|Bu ben basamağıdır.
9|6|Basamak|Empatinin kurulduğu basamak hangisidir?|Sen basamağı|Ben basamağı|Onlar basamağı|Biz basamağı|Empati sen basamağında kurulur.
9|6|Basamak|Sen basamağında amaç nedir?|Doğru anlamak|Çözüm dayatmak|Yargılamak|Konuyu kapatmak|Amaç doğru anlamaktır.
9|6|Basamak|Çözüm yollarının araştırıldığı basamak hangisidir?|Biz basamağı|Sen basamağı|Ben basamağı|Onlar basamağı|Biz basamağında çözüm araştırılır.
9|6|Basamak|Biz basamağında çözüme kim karar vermelidir?|Danışan|Dinleyen|Aile|Yönetici|Çözüme danışan karar verir.
9|6|Öğe|Empati tanımındaki son öğe nedir?|Anlaşılanın karşı tarafa iletilmesi|Karşıyı yargılamak|Konuyu değiştirmek|Susmak|Son öğe anlayışı karşı tarafa iletmektir.
9|6|Öğe|Empati kuran kişi karşısındakinin rolüne ne kadar süre girmelidir?|Kısa bir süre|Sürekli|Hiç|Bir yıl|Kişinin rolüne kısa bir süre girilir.
`;
