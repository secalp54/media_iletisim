// Ünite 7 · İletişim Engelleri. Kaynak: iletisime-giris/pdf/MI101_unite7.pdf ("p" = PDF sayfası).

export const unit = {
  n: 7,
  title: 'İletişim Engelleri',
  short: 'Yapıcı ve bozucu engeller',
  color: '#B23A6B',
  e: '🚧',
  cards: [
    { id: '7-giris', e: '🔗', t: 'İletişim ve kalitesi', p: 3,
      s: ['İletişim, insanlar, örgütler ve toplum arasındaki **ilişkileri** sağlayan araçtır.',
          'İletişimin olmazsa olmaz unsurları **kaynak, mesaj ve alıcıdır**.',
          'Sosyal psikologlara göre mükemmel bir iletişim **ütopyadır**.',
          'Çünkü iletişim bilinçli ya da bilinçsiz **eğilimlerle** bozulur.'],
      x: ['Ütopya: gerçekleşmesi imkânsız, hayal olan düzen'],
      q: 'Sosyal psikologlara göre mükemmel ve kaliteli bir iletişim nedir?', a: 'Bir ütopya',
      h: 'Kusursuz iletişim yok. Engelleri azaltmaya çalışırız.' },
    { id: '7-neden', e: '❓', t: 'Engeller nereden kaynaklanır?', p: 3,
      s: ['İletişimi engelleyen iki engel türü vardır: **yapıcı** ve **bozucu**.',
          'En önemli engellerden biri, mesajı **anlamadan önce yargılamaktır**.',
          'Mesajı sürekli **reddetmek** bir engeldir.',
          'Mesajı sürekli **kabul edip** katkı yapmamak da bir engeldir.'],
      x: ['Engellerin kaynakları:', 'İletişim ihtiyacının farkında olmamak', 'İletişimin önemini kavrayamamak', 'Etkin iletişim yöntemlerini bilmemek'],
      q: 'İnsanlar arasında etkin iletişimin en önemli engellerinden biri nedir?', a: 'Mesajı anlamadan önce yargılamaya kalkmak',
      h: 'Önce anla, sonra yargıla.' },
    { id: '7-yapici', e: '🛣️', t: 'Yapıcı engeller', p: 3,
      s: ['**Yapıcı engeller**, yol kenarındaki **bariyerler** gibidir.',
          'Yoldan çıkmayı, yani **yanlış yapmayı** önlerler.',
          'Örgütte tamamen serbest iletişim **karışıklık** yaratır.',
          'Bilgi aktarımında **seçicilik** iletişimi etkin kılabilir.'],
      x: ['Örnek: toplumsal kurallar, okul ve sınıf kuralları', 'Yatay iletişimde: nezaket', 'Aşağıdan yukarıya: saygı ve nezaket', 'Yukarıdan aşağıya: **şefkat** ve nezaket'],
      q: 'Ünitede yapıcı engeller neye benzetilir?', a: 'Yol kenarındaki bariyerlere',
      h: 'Bariyer seni durdurmaz, uçurumdan korur.' },
    { id: '7-bozucu', e: '💥', t: 'Bozucu engeller', p: 3,
      s: ['Bozucu engellerin bazıları **insan psikolojisinden** kaynaklanır.',
          'İnsanlar genelde **duymak istediklerini** duyar, görmek istediklerini görür.',
          'Üstlerin mesajına astlarınkinden **daha çok önem** verilir.',
          '**Güven eksikliği** ve **ifade güçlükleri** de bozucu engeldir.'],
      x: ['Diğer bozucu engeller: tutarsızlık, isteksizlik, yetersiz dinleme', 'Aşırı bilgi yükleme, statü, yaş ve cinsiyet uyuşmazlığı, gürültü'],
      q: 'İnsanların duymak istediklerini duyması nasıl bir iletişim engelidir?', a: 'Bozucu engel',
      h: 'Bozucu engel = mesajı yolda bozan şey.' },
    { id: '7-mesaj', e: '✉️', t: 'Mesaj ve kanal engelleri', p: 4,
      s: ['Fiziksel ve teknik engeller, **kanallar** ve çevre koşullarıyla ilgilidir.',
          'Mesaj engelinde en büyük faktör **belirsizliktir**.',
          'Semboller alıcının anlayacağı biçimde düzenlenmezse mesaj **eksik** ulaşır.',
          'Kanal ve araçların **kötü seçimi** önemli bir teknik engeldir.'],
      x: ['Kanal sorunları: kanalın yetersizliği, güçlerinin üstünde yük taşıması', 'Örgütlerin hızlı gelişen teknolojiye ayak uyduramaması'],
      q: 'Bir mesajın kaliteli iletişime engel olmasındaki en büyük faktör nedir?', a: 'Belirsizlikler içermesi',
      h: 'Belirsiz mesaj = yanlış anlaşılan mesaj.' },
    { id: '7-gurultu', e: '🔊', t: 'Gürültü ve dil engelleri', p: 4,
      s: ['Kodlamadan çözümlemeye kadar iletişimi bozan **her şey gürültüdür**.',
          'Gürültü sadece ses değildir. **Önyargı** ve dargınlık da gürültüdür.',
          'Dil karmaşık kullanılırsa **engele** dönüşür.',
          'İşaretler **düz anlam** ve **yan anlam** olarak iki şekilde anlaşılabilir.',
          'Dil ne kadar **basit ve yalın** olursa iletişim o kadar sağlıklı olur.'],
      x: ['Gürültü örnekleri: mikrofon arızası, işitme bozukluğu, çevre sesi', 'Yanlış anlama, inanç ve değer yargıları, görüş farkı'],
      q: 'Kaliteli iletişim için nasıl bir dil kullanılmalıdır?', a: 'Basit, yalın ve açıklayıcı bir dil',
      h: 'Gürültü = mesajı bozan her şey, sesli ya da sessiz.' },
    { id: '7-psiko', e: '🧠', t: 'Psikolojik ve sosyal engeller', p: 4,
      s: ['Bu engeller bireylerin **kişisel özelliklerinden** kaynaklanır.',
          'İletişim **amacı belirlenmezse** engel oluşur.',
          'Doğru mesaj, doğru zamanda, **doğru araçla**, doğru kişiye iletilmelidir.',
          '**Önyargılar**, kafadaki katılaşmış ve sınanmamış kesin düşüncelerdir.',
          'Görüş farkı **inanç ve değerlerle** ilgiliyse sağlıklı iletişim kurulamaz.'],
      q: 'İnsanların kafalarında farkında olmadan taşıdığı katılaşmış kesin düşüncelere ne denir?', a: 'Önyargılar, yani kalıplaşmış düşünceler',
      h: 'Önyargı = denemeden verilmiş karar.' },
    { id: '7-algi', e: '👓', t: 'Algılama farklılıkları', p: 5,
      s: ['Kişiler aynı olayı **farklı düzeyde** algılar.',
          'İletişimin başarısı **algılayanın ne algıladığına** bağlıdır.',
          '**Algıda seçicilik**, insanın algıda **aktif** olduğunu söyler.',
          'İnsan nesneyi fotoğraf gibi değil, **görmek istediği gibi** görür.'],
      x: ['Algıda seçicilikte insan:', 'Yeni bilgiyi eski kategorilerine uydurur.', 'Önyargı ve **stereotiplerden** etkilenir.', 'Stereotip: kalıp yargı'],
      q: 'İnsanın algı sürecinde pasif olmadığını ve görmek istediğini gördüğünü anlatan kavram hangisidir?', a: 'Algıda seçicilik',
      h: 'Göz kamera değil, filtreli bir mercektir.' },
    { id: '7-tutum', e: '🎭', t: 'Tutumlar, bilgi düzeyi, kültür', p: 5,
      s: ['Kişi **kendine güveniyorsa** mesajı iletme şansı yüksektir.',
          'Konuya **ilgi duymayan** kişi iletişimde başarısız olur.',
          'Tutum ne kadar **güçlüyse** değiştirmek o kadar zordur.',
          '**Yetersiz bilgi** alıcı ile gönderici arasında engel olur.',
          'Sosyo-kültürel farklar **kodlama ve çözümlemede** hata yaratır.'],
      x: ['Tutumun üç yönü:', '1. Kişinin kendine karşı tutumu', '2. Kişinin konuya karşı tutumu', '3. Tarafların birbirine karşı tutumu'],
      q: 'Tutumların yarattığı iletişim engellerinden biri hangisidir?', a: 'Kişinin konuya karşı tutumu',
      h: 'Kendine, konuya, karşındakine bak.' },
    { id: '7-cinsiyet', e: '⚧️', t: 'Cinsiyet farklılığı engelleri', p: 5,
      s: ['Kadın ve erkekler çocukluktan beri **farklı eğitim** alarak büyür.',
          'Geleneksel toplumlarda kadınların **beden dili** kullanması sınırlanır.',
          'Kadınlar konuşmada **samimi** bir dile duyarlıdır.',
          'Erkekler dilde **statü ve bağımsızlık** öğelerine önem verir.'],
      q: 'Erkekler konuşmada dilin hangi öğelerine daha çok önem verir?', a: 'Statü ve bağımsızlık öğelerine',
      h: 'Kadın: yakınlık. Erkek: statü.' },
    { id: '7-hatali', e: '🧩', t: 'Hatalı tamamlama', p: 5,
      s: ['Sürekli **yakın dostluk** ilişkisi iletişimi olumsuz etkileyebilir.',
          'Nedeni, kişinin **geri besleme sistemini** hatalı kullanmasıdır.',
          '**Aşırı samimiyet**, mesajın yeterince dinlenmemesine yol açar.',
          'Beklenen davranış gelmezse olumlu bir mesaj bile **istenmeyen sonuç** doğurur.'],
      q: 'Hatalı tamamlama engeli hangi ilişkide ortaya çıkar?', a: 'Sürekli yakın dostluk ya da arkadaşlık ilişkisinde',
      h: 'Çok yakın dostu dinlemeyiz, cümlesini biz bitiririz.' }
  ],
  pairs: [
    ['Yapıcı engel', 'Yol bariyeri'], ['Bozucu engel', 'Güven eksikliği'], ['Gürültü', 'Mesajı bozan her şey'], ['Algıda seçicilik', 'Görmek istediğini görmek'],
    ['Önyargı', 'Katılaşmış düşünce'], ['Hatalı tamamlama', 'Aşırı samimiyet'], ['Yukarıdan aşağıya', 'Şefkat ve nezaket'], ['Aşağıdan yukarıya', 'Saygı ve nezaket']
  ]
};

export const rows = `
7|3|Giriş|İletişimin olmazsa olmaz unsurları hangileridir?|Kaynak, mesaj ve alıcı|Gürültü, kanal, ses|Yazı, resim, ses|Gazete, radyo, TV|Olmazsa olmaz unsurlar kaynak, mesaj ve alıcıdır.
7|3|Giriş|Sosyal psikologlara göre mükemmel bir iletişim nedir?|Ütopya|Kolay bir hedef|Her zaman mümkün|Gereksiz|Mükemmel iletişim bir ütopyadır.
7|3|Neden|İletişimi engelleyen iki temel engel türü hangileridir?|Yapıcı ve bozucu|Sesli ve sessiz|Yazılı ve sözlü|İç ve dış|Temel olarak yapıcı ve bozucu engeller vardır.
7|3|Neden|Aşağıdakilerden hangisi iletişim engellerinin kaynaklarından biridir?|Etkin iletişim yöntemlerini bilmemek|Çok iyi dinlemek|Açık dil kullanmak|Geri bildirim vermek|Etkin iletişim yöntemlerini bilmemek bir kaynaktır.
7|3|Neden|Etkin iletişimin en önemli engellerinden biri nedir?|Mesajı anlamadan yargılamak|Mesajı dinlemek|Soru sormak|Not almak|Mesajı anlamadan yargılamak önemli bir engeldir.
7|3|Neden|Mesajı sürekli kabul etmek ve katkı yapmamak nasıl değerlendirilir?|Bir iletişim engelidir|Mükemmel iletişimdir|Geri bildirimdir|Yapıcı davranıştır|Sürekli kabul edip katkı yapmamak da bir engeldir.
7|3|Yapıcı|Yol kenarındaki bariyerlere benzetilen engeller hangileridir?|Yapıcı engeller|Bozucu engeller|Gürültü engelleri|Dil engelleri|Yapıcı engeller yol bariyerlerine benzetilir.
7|3|Yapıcı|Okul ve sınıf kuralları hangi tür engellere örnektir?|Yapıcı engeller|Bozucu engeller|Teknik engeller|Psikolojik engeller|Toplumsal ve okul kuralları yapıcı engellerdir.
7|3|Yapıcı|Yukarıdan aşağıya iletişimde hangi kurallara dikkat edilmelidir?|Şefkat ve nezaket|Sertlik ve tek yönlü emir|Gizlilik ve ulaşımı kısıtlama|Korku yaratma ve tehdit|Yukarıdan aşağıya iletişimde şefkat ve nezaket kurallarına dikkat edilir.|İçeriği açıklamama ve geri bildirimi engelleme
7|3|Yapıcı|Aşağıdan yukarıya iletişimde hangi kurallara dikkat edilmelidir?|Saygı ve nezaket|Şefkat ve nezaket|Sadece hız|Sadece yazı|Aşağıdan yukarıya saygı ve nezaket gerekir.
7|3|Bozucu|Aşağıdakilerden hangisi bozucu bir iletişim engelidir?|Güven eksikliği|Sınıf kuralları|Nezaket|Bilgi seçiciliği|Güven eksikliği bozucu engeldir.
7|3|Bozucu|Üstlerin mesajına astlarınkinden daha çok önem verilmesi hangi farklılıktan kaynaklanır?|Statü farklılığı|Dil farklılığı|Kanal farklılığı|Yaş benzerliği|Bu durum statü farklılıklarından kaynaklanır.
7|4|Teknik|İletişim kanalları ve kanalları etkileyen çevre koşullarına ne denir?|Fiziksel ve teknik engeller|Psikolojik engeller|Sosyal engeller|Yapıcı engeller|Bunlar fiziksel ve teknik engellerdir.
7|4|Mesaj|Bir mesajın engel olmasındaki en büyük faktör nedir?|Belirsizlik içermesi|Kısa olması|Yazılı olması|Doğru olması|Mesaj engelinin en büyük faktörü belirsizliktir.
7|4|Kanal|Kanal ve araçların kötü seçimi ve kötü kullanımı nasıl bir engeldir?|Önemli bir teknik engel|Yapıcı engel|Psikolojik engel|Engel değildir|Kanal ve aracın kötü seçimi önemli bir teknik engeldir.
7|4|Gürültü|Mesajın kodlanmasından çözümlenmesine kadar iletişimi bozan her şeye ne denir?|Gürültü|Kanal|Geri bildirim|Kod|Bunların hepsine gürültü denir.
7|4|Gürültü|Aşağıdakilerden hangisi gürültü kaynağı olarak sayılabilir?|Önyargı|Açık dil|İyi dinleme|Nezaket|Önyargı da gürültü engelleri içinde sayılır.
7|4|Dil|İşaretlerin anlamlandırılması hangi iki şekilde olabilir?|Düz anlam ve yan anlam|Sesli ve sessiz|Kısa ve uzun|Yazılı ve sözlü|İşaretler düz ve yan anlam olarak seçilebilir.
7|4|Dil|Kaliteli iletişim için nasıl bir dil kullanılmalıdır?|Basit, yalın ve açıklayıcı|Karmaşık ve süslü|Yabancı kelimeli|Teknik ve kapalı|Dil ne kadar basit ve yalınsa iletişim o kadar sağlıklıdır.
7|4|Psikolojik|Psikolojik ve sosyal engeller neden kaynaklanır?|Bireylerin kişisel özelliklerinden|Mikrofon arızasından|Kablo kopmasından|Kâğıt kalitesinden|Bu engeller bireylerin kişisel özelliklerinden kaynaklanır.
7|4|Psikolojik|Kafada katılaşmış, sınanmamış kesin düşüncelere ne denir?|Önyargı|Geri bildirim|Kodlama|Kanal|Bunlar önyargılardır.
7|4|Psikolojik|Görüş ayrılıkları hangi konuda olursa sağlıklı iletişim kurulamaz?|İnanç ve değer sistemleri|Hava durumu|Yemek tercihi|Renk zevki|İnanç ve değerlerle ilgili ciddi ayrılıkta sağlıklı iletişim kurulamaz.
7|5|Algı|İletişimin toplam başarısı neye bağlıdır?|Algılayanın ne algıladığına|Göndericinin sesine|Kanalın rengine|Mesajın uzunluğuna|Başarı algılayanın ne algıladığına bağlıdır.
7|5|Algı|İnsanın algıda aktif olduğunu ve görmek istediğini gördüğünü anlatan kavram hangisidir?|Algıda seçicilik|Hatalı tamamlama|Yapıcı engel|Gürültü|Bu kavram algıda seçiciliktir.
7|5|Tutum|Aşağıdakilerden hangisi tutumların yarattığı iletişim engellerinden biridir?|Kişinin konuya karşı tutumu|Kişinin boyu|Kanalın türü|Mikrofon kalitesi|Kişinin konuya karşı tutumu bir engel olabilir.
7|5|Tutum|Bir tutum ne kadar güçlüyse ne olur?|Değiştirmek o kadar zorlaşır|Kolayca değişir|Yok olur|İletişimi hızlandırır|Güçlü tutumları değiştirmek zordur.
7|5|Bilgi|Gönderici bilgi eksikliği yüzünden mesajda boşluk bırakırsa ne olur?|Alıcının algıladığı mesaj farklı olur|Mesaj daha iyi anlaşılır|Hiçbir şey olmaz|Geri bildirim artar|Alıcının algıladığı mesaj gönderilenden farklı olur.
7|5|Kültür|Sosyo-kültürel farklar iletişimde neye yol açabilir?|Kodlama ve çözümlemede hatalara|Daha iyi anlamaya|Gürültünün azalmasına|Hiçbir şeye|Sosyo-kültürel farklar kodlama ve çözümlemede hata yaratabilir.
7|5|Cinsiyet|Geleneksel toplumlarda kadınların hangi iletişim biçimi sınırlandırılır?|Beden dili kullanımı|Yazılı iletişim|Telefon|Okuma|Geleneksel toplumlarda kadınların beden dili kullanımı sınırlandırılır.
7|5|Cinsiyet|Erkekler konuşmada dilin hangi öğelerine daha çok önem verir?|Statü ve bağımsızlık|Samimiyet|Duygusallık|Nezaket|Erkekler statü ve bağımsızlık öğelerine önem verir.
7|5|Hatalı|Sürekli yakın dostluk ilişkisinin iletişimi olumsuz etkilemesine ne denir?|Hatalı tamamlama|Algıda seçicilik|Yapıcı engel|Gürültü|Bu engel hatalı tamamlamadır.
7|5|Hatalı|Aşırı samimiyet iletişimde neye yol açar?|Mesajın yeterince dinlenmemesine|Daha iyi dinlemeye|Daha fazla geri bildirime|Hiçbir şeye|Aşırı samimiyet mesajın yeterince dinlenmemesine neden olur.
`;
