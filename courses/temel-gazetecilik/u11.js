// Ünite 11 · Haberin Öğeleri. Kaynak: temel-gazetecilik/pdf/unite11.pdf ("p" = PDF sayfası).

export const unit = {
  n: 11,
  title: 'Haberin Öğeleri',
  short: 'Gerçeklik, yenilik, ilginçlik, önemlilik, anlaşılırlık, bağımsızlık',
  color: '#7A5C2E',
  e: '🧱',
  cards: [
    { id: '11-gerceklik', e: '✔️', t: 'Gerçeklik, yani doğruluk', p: 3,
      s: ['**Gerçeklik**, haberin **en temel ilkesidir**.',
          'Haber gerçeklere ve **doğru verilere** dayanmalıdır.',
          'Haber **objektif** bir tavırla yazılmalıdır.',
          'Bir şeyin doğruluğu ile ona duyulan **özlem** karıştırılmamalıdır.',
          'Hiçbir haberin **tek biçimi** yoktur. Gerçeğe yakın farklı biçimleri vardır.'],
      q: 'Haberin en temel ilkesi hangisidir?', a: 'Gerçeklik',
      h: 'Önce doğru, sonra güzel.' },
    { id: '11-dogruluk', e: '📏', t: 'Doğruluğun dört kuralı', p: 3,
      s: ['Önemli gerçekleri **çıkaran** anlatım doğru değildir.',
          'Önemsiz ve **ilgisiz** bilgiyle gerçeği bozan anlatım doğru değildir.',
          'Okuru **yanlış yönlendiren** anlatım doğru değildir.',
          'Muhabirin **önyargısını** yansıtan sözcükler doğruluğu bozar.',
          'Doğruluk gösteriş değil, **basit ve açık** anlatım ister.'],
      x: ['Önyargı taşıyan sözcükler:', 'İleri sürdü, iddia etti, itiraf etti', 'Buna karşın, olağanüstü'],
      q: '“İddia etti” ve “itiraf etti” gibi sözcükler neden sakıncalıdır?', a: 'Muhabirin önyargısını ortaya çıkarır',
      h: 'Eksik, fazla, yanıltan, taraflı anlatım doğru değildir.' },
    { id: '11-ilke', e: '📜', t: 'Basın Meslek İlkeleri', p: 3,
      s: ['Basın ahlak yasaları olayların **gerçekliğinden emin olmayı** ister.',
          'Kesin bilgi olmadan **iddiada bulunulmamalıdır**.',
          '**Şüpheli bilgileri** yayımlamaktan kaçınılmalıdır.',
          'Türkiye’de bu konu Basın Meslek İlkeleri’nin **6. maddesinde** yer alır.'],
      x: ['6. madde özeti:', 'Soruşturulabilen haber soruşturulmadan yayımlanamaz.', 'Doğruluğundan emin olunmayan haber yayımlanamaz.'],
      q: 'Türkiye’de doğru haber konusu Basın Meslek İlkeleri’nin kaçıncı maddesindedir?', a: '6. madde',
      h: 'Emin değilsen yayımlama.' },
    { id: '11-tur', e: '🗂️', t: 'Eylem ve söylem haberleri', p: 3,
      s: ['Haberler genelde **üç** türe ayrılır.',
          '**Eylem haberlerinde** çoğunlukla eylem, çok az söylem vardır.',
          '**Söylem haberlerinde** çoğunlukla söylem, çok az eylem vardır.',
          '**Eylem-söylem haberlerinde** ikisi de hemen hemen **eşittir**.'],
      x: ['Eylem haberi: trafik kazası, cinayet', 'Söylem haberi: basın toplantısı, konferans', 'Eylem-söylem haberi: tören haberleri'],
      q: 'Basın toplantısı haberi hangi tür habere örnektir?', a: 'Söylem haberi',
      h: 'Eylem = olan, söylem = söylenen.' },
    { id: '11-yenilik', e: '🆕', t: 'Yenilik, yani güncellik', p: 3,
      s: ['Haberin yeni olması **iki** biçimde görülür.',
          'Olay ya da söz **henüz meydana gelmiştir**. Bunlar rutin haberlerdir.',
          'Ya da eski bir bilgi **yeni ortaya çıkarılmıştır**.',
          'Unutulmuş bilgiyi gün yüzüne çıkarmak **araştırmacı gazeteciliğin** ürünüdür.',
          'Bunun için gazetecinin **ilişkiler ağı** çok güçlü olmalıdır.'],
      q: 'Unutulmuş bir bilgiyi gün yüzüne çıkaran haberler hangi gazeteciliğin ürünüdür?', a: 'Araştırmacı gazeteciliğin',
      h: 'Yeni olay ya da yeni ortaya çıkan eski bilgi.' },
    { id: '11-ilginc', e: '🐕', t: 'İlginçlik', p: 4,
      s: ['İlgi çekmek, bireysel ya da toplumsal **gereksinimlere** karşılık vermektir.',
          'İlginçlik **sıradanlıktan uzaklaşmaktır**.',
          '**John Bogart** bunu **1880**’de New York Sun’da tanımladı.',
          'Olay ile iletilmesi arasındaki süre **kısaldıkça** ilgi büyür.'],
      x: ['Bogart’ın sözü:', 'Köpek insanı ısırırsa haber değil.', 'İnsan köpeği ısırırsa haberdir.'],
      q: '“İnsan köpeği ısırırsa haberdir” sözünü 1880’de kim söyledi?', a: 'John Bogart',
      h: 'Bogart, 1880, New York Sun.' },
    { id: '11-yer', e: '📍', t: 'İlginçlikte yer', p: 4,
      s: ['İlginçliğin bir tarafını **yer**, yani yakınlık ya da uzaklık oluşturur.',
          '**Coğrafi yakınlık**: Olay bireye fiziki olarak yakın bir yerde olmuştur.',
          '**Psikolojik yakınlık**: Olay uzakta olsa da insanlar oraya **duygusal bağlıdır**.'],
      q: 'Uzakta olan bir olayın duygusal bağ nedeniyle ilgi çekmesine ne denir?', a: 'Psikolojik yakınlık',
      h: 'Yakınlık hem haritada hem kalpte.' },
    { id: '11-onem', e: '⭐', t: 'Önemlilik', p: 4,
      s: ['Toplumsal, siyasi ya da ekonomik yaşamı **doğrudan etkileyen** olay önemlidir.',
          'Bu tür haberlere **hard news**, yani ciddi haber denir.',
          '**Atilla Girgin**: “Devalüasyon ilginç değil, **önemlidir**.”',
          'Yeni yasalar, yasaklar ve **ünlü kişiler** hakkındaki haberler önemlidir.'],
      x: ['Girgin’e göre önemliliğin iki alt başlığı:', 'Olayın ölçüsü: çok ölülü kaza, doğal afet', 'Olayın sonuçları: yeni yasanın yurttaşa etkisi'],
      q: '“Devalüasyon ilginç değil, önemlidir” örneği kime aittir?', a: 'Atilla Girgin',
      h: 'İlginç merak uyandırır, önemli hayatı değiştirir.' },
    { id: '11-anlasilir', e: '🔤', t: 'Anlaşılırlık', p: 5,
      s: ['**Anlaşılırlık**, haberin en önemli özelliklerinden biridir.',
          'Haber dili **kısa ve açık** olmalıdır.',
          'Terim kullanılmamalı, zorunluysa **anlamı açıklanmalıdır**.',
          'Uzun cümle, konuya hâkim olmayan gazetecinin **kaçış aracıdır**.',
          '**Devrik cümle** haberde hiç kullanılmamalıdır.'],
      q: 'Haberin anlaşılmasının önündeki en büyük engellerden biri hangisidir?', a: 'Devrik cümle',
      h: 'Kısa cümle, bilinen kelime, devrik yok.' },
    { id: '11-bagimsiz', e: '🗽', t: 'Bağımsızlık', p: 5,
      s: ['Sansüre uğramayan medya **özgürlükçü demokrasinin** yapı taşıdır.',
          'Devletten **maddi yardım** alan medya bağımsız sayılamaz.',
          'Medya her şeyden önce **hedef kitlesine** bağımlıdır.',
          'Bu yüzden tarafsızlık ancak **göreceli** olabilir.'],
      x: ['Ölçüyü belirleyen dört etken:', '1. Anayasa’daki koruyucu maddeler', '2. Yasalar', '3. Tüzük ya da yönetmelikler', '4. Teamüllere uygunluk'],
      q: 'Kitle iletişim araçları en çok kime bağımlıdır?', a: 'Hedef kitlelerine',
      h: 'Tam bağımsız medya yok, göreceli bağımsızlık var.' },
    { id: '11-bagimli', e: '⛓️', t: 'Medyanın bağımlı olduğu yapılar', p: 5,
      s: ['Medya devlet yardımı almasa da **başka yapılara** bağımlıdır.',
          'Patron ve patronun **çevresi** bu yapılardandır.',
          'Sermaye, yani **reklam verenler** de bu yapılardandır.',
          'Medya sistemi **demokratikleştirilmeli** ve sahte objektiflik maskesi kaldırılmalıdır.'],
      x: ['Diğer bağımlı yapılar:', 'Ülkenin genel çıkarları', 'Yöneticilerin politikaları', 'Çeşitli baskı grupları'],
      q: 'Sermaye olarak hangi kesim medyanın bağımlı olduğu yapılardandır?', a: 'Reklam verenler',
      h: 'Patron, reklamcı, baskı grubu, okur.' }
  ],
  pairs: [
    ['Gerçeklik', 'En temel ilke'], ['6. madde', 'Doğru haber'], ['Eylem haberi', 'Trafik kazası'], ['Söylem haberi', 'Basın toplantısı'],
    ['Eylem-söylem haberi', 'Tören'], ['John Bogart', '1880 New York Sun'], ['Atilla Girgin', 'Devalüasyon önemlidir'], ['Hard news', 'Ciddi haber'],
    ['Devrik cümle', 'Anlaşılırlık engeli'], ['Reklam verenler', 'Sermaye']
  ]
};

export const rows = `
11|3|Gerçeklik|Haberin en temel ilkesi hangisidir?|Gerçeklik|İlginçlik|Yenilik|Bağımsızlık|Gerçeklik haberin en temel ilkesidir.
11|3|Gerçeklik|Haberin toplumsal işlevi nedeniyle hangi tavırla yazılması önemlidir?|Objektif|Taraflı|Duygusal|Abartılı|Haber objektif yazılmalıdır.
11|3|Doğruluk|İçinden önemli gerçeklerin çıkarıldığı anlatım için ne söylenir?|Doğru olduğu söylenemez|Doğrudur|Daha anlaşılırdır|Daha ilginçtir|Önemli gerçekleri çıkaran anlatım doğru değildir.
11|3|Doğruluk|Doğruluk okuyucuya karşı neyi gerekli kılar?|Dürüst olmayı|Gizli kalmayı|Abartmayı|Kısa yazmayı|Doğruluk okura dürüstlük gerektirir.
11|3|Doğruluk|“İleri sürdü, iddia etti, itiraf etti” gibi sözcükler neyi ortaya çıkarır?|Muhabirin önyargısını|Haberin kaynağını|Haberin tarihini|Haberin yerini|Bu sözcükler muhabirin önyargısını gösterir.
11|3|Doğruluk|Doğruluk nasıl bir anlatımı zorunlu kılar?|Basit ve açık|Gösterişli|Abartılı|Uzun ve süslü|Doğruluk basit ve açık anlatım ister.
11|3|Doğruluk|Hangi iki kavram birbiriyle karıştırılmamalıdır?|Bir şeyin doğruluğu ve ona duyulan özlem|Haber ve gazete|Muhabir ve editör|Başlık ve giriş|Doğruluk ile özlem karıştırılmamalıdır.
11|3|İlke|Türkiye’de doğru haber konusu Basın Meslek İlkeleri’nin kaçıncı maddesindedir?|6. madde|1. madde|10. madde|3. madde|Bu konu 6. maddededir.
11|3|İlke|Basın meslek ilkelerine göre hangisinden kaçınılmalıdır?|Şüpheli bilgileri yayımlamaktan|Araştırma yapmaktan|Kaynak kullanmaktan|Fotoğraf koymaktan|Şüpheli bilgileri yayımlamaktan kaçınılmalıdır.
11|3|Tür|Haberler genelde kaç türe ayrılır?|Üç|İki|Dört|Beş|Haberler eylem, söylem ve eylem-söylem olarak üçe ayrılır.
11|3|Tür|Trafik kazası haberi hangi tür habere örnektir?|Eylem haberi|Söylem haberi|Eylem-söylem haberi|Yorum haberi|Trafik kazası eylem haberidir.
11|3|Tür|Konferans haberi hangi tür habere örnektir?|Söylem haberi|Eylem haberi|Eylem-söylem haberi|Spor haberi|Konferans söylem haberidir.
11|3|Tür|Tören haberleri hangi tür habere örnektir?|Eylem-söylem haberi|Eylem haberi|Söylem haberi|Magazin haberi|Törende eylem ve söylem eşittir.
11|3|Yenilik|Henüz meydana gelmiş olayları anlatan haberler genelde nasıl haberlerdir?|Rutin ya da spontane|Derinlemesine araştırma ya da dosya|Geçmişe dönük derleme ya da arşiv|Editoryal yorum ya da eleştiri|Bunlar rutin ya da spontane haberlerdir.|Önceden hazırlanmış profil ya da portre
11|4|Yenilik|Unutulmuş bilgiyi gün yüzüne çıkaran haberler hangi gazeteciliğin ürünüdür?|Araştırmacı gazeteciliğin|Magazin gazeteciliğinin|Spor gazeteciliğinin|Ajans gazeteciliğinin|Bunlar araştırmacı gazeteciliğin ürünüdür.
11|4|Yenilik|Araştırmacı haber için gazetecinin temel koşulu nedir?|Güçlü bir ilişkiler ağı|Pahalı bir kamera|Büyük bir ofis|Çok sayıda takipçi|Gazetecinin ilişkiler ağı güçlü olmalıdır.
11|4|İlginçlik|İlginçlikten kasıt nedir?|Sıradanlıktan uzaklaşma|Olağan olanı anlatma|Kısa yazma|Resmî dil kullanma|İlginçlik sıradanlıktan uzaklaşmaktır.
11|4|İlginçlik|“İnsan köpeği ısırırsa haberdir” sözü kime aittir?|John Bogart|Walter Lippmann|Curtis McDougal|Atilla Girgin|Bu söz John Bogart’a aittir.
11|4|İlginçlik|John Bogart bu tanımı hangi yıl yaptı?|1880|1920|1850|1900|Bogart bu tanımı 1880’de yaptı.
11|4|İlginçlik|John Bogart hangi gazetede çalışıyordu?|New York Sun|New York Times|Washington Post|The Guardian|Bogart New York Sun’daydı.
11|4|Yer|Olayın bireye fiziki olarak yakın yerde olmasına ne denir?|Coğrafi yakınlık|Psikolojik yakınlık|Zamansal yakınlık|Kültürel uzaklık|Bu coğrafi yakınlıktır.
11|4|Yer|Uzaktaki olayın duygusal bağ nedeniyle ilgi çekmesine ne denir?|Psikolojik yakınlık|Coğrafi yakınlık|Zamanlılık|Önemlilik|Bu psikolojik yakınlıktır.
11|4|Yer|Olay ile iletilmesi arasındaki süre kısaldıkça ne olur?|Haberi haber yapan ilgi büyür|İlgi azalır|Haber geçersiz olur|Hiçbir şey değişmez|Süre kısaldıkça ilgi büyür.
11|4|Önem|Toplumsal ve ekonomik yaşamı doğrudan etkileyen haberlere ne denir?|Hard news|Soft news|Magazin|Feature|Bunlara hard news denir.
11|4|Önem|“Devalüasyon ilginç değil, önemlidir” örneği kime aittir?|Atilla Girgin|John Bogart|Curtis McDougal|Lippmann|Bu örnek Atilla Girgin’e aittir.
11|4|Önem|Atilla Girgin’e göre önemliliğin iki alt başlığı nelerdir?|Olayın ölçüsü ve olayın sonuçları|Zaman ve yer|Kişi ve kurum|Başlık ve giriş|İki alt başlık ölçü ve sonuçlardır.
11|4|Önem|Çok sayıda ölü ve yaralı olan kaza hangi alt başlığa örnektir?|Olayın ölçüsü|Olayın sonuçları|İlginçlik|Yenilik|Bu olayın ölçüsüne örnektir.
11|4|Önem|Yeni bir yasanın yurttaşlara etkisi hangi alt başlığa örnektir?|Olayın sonuçları|Olayın ölçüsü|Yakınlık|Yenilik|Bu olayın sonuçlarına örnektir.
11|5|Önem|Haberin genişliği neye bağlıdır?|Hedef kitlenin sayısal fazlalığına|Haberin uzunluğuna|Fotoğraf sayısına|Yazı tipine|Genişlik hedef kitlenin sayısına bağlıdır.
11|5|Anlaşılırlık|Haber dili nasıl olmalıdır?|Kısa ve açık|Uzun ve süslü|Teknik|Devrik|Haber dili kısa ve açık olmalıdır.
11|5|Anlaşılırlık|Haberde terim kullanmak zorunluysa ne yapılmalıdır?|Anlamı açıklanmalıdır|Büyük harfle yazılmalıdır|Tırnak içine alınmalıdır|Hiçbir şey|Zorunlu terimin anlamı açıklanmalıdır.
11|5|Anlaşılırlık|Gazetecilikte uzun cümleler neyin aracıdır?|Konuya hâkim olmayan gazetecinin kaçışının|Karmaşık bir konunun okunmasını her durumda kolaylaştırmanın|Kesinlik sağlamak için ana bilgiyi doğrudan aktarmanın|Haber girişini hızla ve somut ayrıntılarla kurmanın|Uzun cümle bir kaçış aracıdır.|Kaynağın görüşünü az sözcükle nesnel biçimde ayırmanın
11|5|Anlaşılırlık|Haberde hiç kullanılmaması gereken cümle türü hangisidir?|Devrik cümle|Kısa cümle|Basit cümle|Olumlu cümle|Devrik cümle haberde kullanılmamalıdır.
11|5|Bağımsızlık|Sansüre uğramayan medya neyin temel yapı taşıdır?|Özgürlükçü demokrasinin|Monarşinin|Diktatörlüğün|Feodalizmin|Bu medya özgürlükçü demokrasinin yapı taşıdır.
11|5|Bağımsızlık|Aşağıdakilerden hangisi medyanın bağımsızlık ölçüsünü belirleyen dört etkenden biridir?|Teamüllere uygunluk|Reklam geliri|Tiraj|Muhabir sayısı|Teamüllere uygunluk dört etkenden biridir.
11|5|Bağımsızlık|Kitle iletişim araçları en çok kime bağımlıdır?|Hedef kitlelerine|Sadece devlete|Sadece muhabirlere|Rakiplerine|Medya hedef kitlesine bağımlıdır.
11|5|Bağımsızlık|Medyanın tarafsızlığı için ne söylenebilir?|Ancak göreceli olabilir|Tamamen mutlaktır|Hiç yoktur|Yasayla garantilidir|Tarafsızlık ancak göreceli olabilir.
11|5|Bağımsızlık|Medyanın bağımlı olduğu sermaye kesimi kimlerdir?|Reklam verenler|Okurlar|Muhabirler|Dağıtımcılar|Sermaye reklam verenlerdir.
`;
