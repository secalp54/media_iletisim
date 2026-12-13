// Ünite 13 · İkna. Kaynak: iletisime-giris/pdf/unite13.pdf ("p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'İkna',
  short: 'İkna tanımı, Aristo ve beş ikna davranışı',
  color: '#B23A6B',
  e: '🧲',
  cards: [
    { id: '13-tanim', e: '🧲', t: 'İkna nedir?', p: 3,
      s: ['İletişimin ana amacı kaynak ile alıcı arasında **duygu ve fikir ortaklığıdır**.',
          '**Brembeck ve Howell**’a göre ikna, güdülerin yönlendirilmesiyle düşünceyi **değiştirme girişimidir**.',
          'Sade tanım: Hedefte **olumlu tutum** oluşturma ya da tutumu değiştirme çabasıdır.',
          'İkna, kanaat verme, razı etme ve **inandırmadır**.'],
      q: 'İknayı güdülerin yönlendirilmesiyle düşünce ve eylemi değiştirme girişimi olarak tanımlayanlar kimlerdir?', a: 'Brembeck ve Howell',
      h: 'İkna = tutumu yaratmak ya da değiştirmek.' },
    { id: '13-aristo', e: '🏛️', t: 'Aristo ve Rhetoric', p: 3,
      s: ['İknaya ilişkin ilk önemli çalışma **Aristo**’nun **Rhetoric** adlı eseridir.',
          'Aristo iknada **konuşmacının kişiliğinin** etkisinden söz etti.',
          'Hedefin ve **konuşmanın özelliklerinin** etkisini de anlattı.',
          'Aristo’nun bu bilgileri bilim **yeni yeni** kanıtlamaktadır.'],
      q: 'İknaya ilişkin ilk önemli çalışma hangisidir?', a: 'Aristo’nun Rhetoric adlı eseri',
      h: 'Aristo: konuşan, dinleyen, konuşma.' },
    { id: '13-tutum', e: '🧭', t: 'İkna ve tutum', p: 3,
      s: ['İkna **bilince** ya da **bilinçaltına** yönelik olabilir.',
          'İkna sözlü ya da **sözsüz** mesajlarla yapılabilir.',
          '**Tutum**, bireyin bir objeyle ilgili düşünce, duygu ve davranış **eğilimidir**.',
          'Tutumun duygusal, bilişsel ve **davranışsal** bileşenleri analiz edilmelidir.',
          'Çelişkilerden yola çıkmak kolaydır ama **önyargıları** tetiklememek gerekir.'],
      q: 'Bireyin bir objeyle ilgili düşünce, duygu ve davranışlarındaki eğilime ne denir?', a: 'Tutum',
      h: 'Tutum üç parçalı: duygu, bilgi, davranış.' },
    { id: '13-guc', e: '4️⃣', t: 'İknanın gücünü belirleyenler', p: 3,
      s: ['İknanın gücünü **dört** faktör belirler.',
          'İkna özellikle **II. Dünya Savaşı**’nda liderlerin **propagandasıyla** başladı.',
          'Bilim insanları **beş** davranış şeklinin iknada etkili olduğunu buldu.'],
      x: ['Mesajın kaynağı: kim', 'Mesajın kendisi: neyi', 'Hedef kitle: kime', 'Ortam: nasıl'],
      q: 'İkna çalışmaları özellikle hangi dönemde başladı?', a: 'II. Dünya Savaşı’nda',
      h: 'Kim, neyi, kime, nasıl.' },
    { id: '13-bes', e: '5️⃣', t: 'Beş ikna davranışı', p: 3,
      s: ['Bu beş eğilim ustalıkla kullanılırsa kişiye **büyük avantaj** sağlar.',
          'Bu eğilimler çalışma hayatını ve **toplumsal ilişkileri** yönlendirir.'],
      x: ['1. Karşılık verme', '2. Tutarlılık', '3. Toplumsal onay', '4. Otorite', '5. Zor bulunma'],
      q: 'Aşağıdakilerden hangisi beş ikna davranışından biridir?', a: 'Zor bulunma',
      h: 'Karşılık, tutarlılık, onay, otorite, azlık.' },
    { id: '13-karsilik', e: '🎁', t: 'Karşılık verme', p: 3,
      s: ['Karşılık vermek bir **nezaket** gereğidir.',
          'Küçük bir hediye alan insan **daha büyük** karşılık verir.',
          'Yardım kuruluşları küçük hediyelerle **yüklü bağışlar** alır.',
          'İlaç şirketlerinin doktorlara verdiği **eşantiyonlar** da bu yolla işler.'],
      x: ['Atasözü: Kaz gelecek yerden tavuk esirgenmez.'],
      q: '“Kaz gelecek yerden tavuk esirgenmez” sözü hangi ikna davranışını anlatır?', a: 'Karşılık verme',
      h: 'Küçük ver, büyük al.' },
    { id: '13-tutarlilik', e: '📞', t: 'Tutarlılık ve Sinclair örneği', p: 4,
      s: ['**1998**’de Chicago’da restoran sahibi **Gordon Sinclair** bir sorun yaşadı.',
          'Rezervasyon yapan müşteriler **haber vermeden** gelmiyordu.',
          'Görevli “Lütfen arayın” yerine “Lütfen **arar mısınız**?” demeye başladı.',
          'Müşteri cevap verirken **taahhütte** bulunmuş oluyordu.',
          'Gelmeyenlerin oranı **yüzde 30**’lardan **yüzde 10**’lara düştü.'],
      q: 'Sinclair’in yöntemiyle gelmeyen müşteri oranı ne oldu?', a: 'Yüzde 30’lardan yüzde 10’lara düştü',
      h: 'Söz veren sözünü tutar.' },
    { id: '13-guven', e: '🛡️', t: 'Güvenilirlik', p: 4,
      s: ['**Güvenilirlik**, ikna becerisinin **temel taşıdır**.',
          'Güvenilirlik olmazsa ikna edene **aldırış edilmez**.',
          'Çoğu yönetici kendi güvenilirliğini **abartır**.',
          'Güvenilirliğin **iki** kaynağı vardır: uzmanlık ve ilişkiler.'],
      x: ['Uzmanlık: insanların bilgi birikiminize değer vermesi', 'İlişki: başkalarının çıkarı için çalışacağınıza güvenilmesi'],
      q: 'Güvenilirliğin iki kaynağı nedir?', a: 'Uzmanlık ve ilişkiler',
      h: 'Bilgi ve dürüstlük güven yaratır.' },
    { id: '13-onay', e: '👥', t: 'Toplumsal onay', p: 4,
      s: ['İnsanlar nasıl davranacaklarını **başkalarına bakarak** kestirir.',
          'Bir fikri **çok kişi** destekliyorsa yeni gelen de onu benimser.',
          'Maçta tek kişi bağırırsa önemsenmez ama **bir grup** stadı harekete geçirir.',
          'Firmalar **koşan kalabalıkları** gösteren reklamlarla bunu kullanır.'],
      q: 'İnsanların başkalarının davranışına bakarak karar vermesi hangi ikna davranışıdır?', a: 'Toplumsal onay',
      h: 'Herkes alıyorsa iyidir sanırız.' },
    { id: '13-otorite', e: '🎖️', t: 'Otorite', p: 4,
      s: ['Alanında **otorite** olan birinin sözleri güven duygusu oluşturur.',
          '“Dün bu arabadan **Belediye Başkanı** da aldı” demek müşteriyi etkiler.',
          'İkna etmenin en kolay yolu **üstten talimat** gelmesini sağlamaktır.',
          'Üstlerden gelen emirlerin neredeyse tamamı **sorgulanmadan** kabul edilir.'],
      q: 'Araştırmalara göre üstlerden gelen emirler nasıl karşılanır?', a: 'Neredeyse tamamı sorgulanmadan kabul edilir',
      h: 'Otorite söyledi mi, inanılır.' },
    { id: '13-zor', e: '💎', t: 'Zor bulunma', p: 4,
      s: ['Ürün ve hizmetler **azaldıkça** değerlenir.',
          'Pazarlamacılar ürünün **özel ve az bulunur** olduğunu vurgular.',
          'Promosyonlar **süreyle** sınırlanır. Malların **tükenmek üzere** olduğu duyurulur.',
          'Az bulunurluk sadece ürüne değil, **kişiye özel bilgiye** de bağlıdır.'],
      x: ['Örnek: Hava koşulları yüzünden ürünün bittiğini az sayıda müşteriye özel söylemek'],
      q: 'Ürünün tükenmek üzere olduğunu duyurmak hangi ikna davranışıdır?', a: 'Zor bulunma',
      h: 'Az olan değerli görünür.' }
  ],
  pairs: [
    ['Brembeck ve Howell', 'İkna tanımı'], ['Rhetoric', 'Aristo'], ['Kaz ve tavuk', 'Karşılık verme'], ['Gordon Sinclair', 'Tutarlılık'],
    ['1998', 'Chicago restoranı'], ['Güvenilirlik', 'İknanın temel taşı'], ['Stat örneği', 'Toplumsal onay'], ['Belediye Başkanı', 'Otorite'],
    ['Tükenmek üzere', 'Zor bulunma'], ['II. Dünya Savaşı', 'Propaganda']
  ]
};

export const rows = `
13|3|Tanım|İletişimin ana amacı nedir?|Kaynak ile alıcı arasında duygu ve fikir ortaklığı yaratmak|Bilgi saklamak|Tartışma çıkarmak|Sadece eğlendirmek|İletişimin amacı duygu ve fikir ortaklığıdır.
13|3|Tanım|İknayı güdülerin yönlendirilmesiyle düşünce ve eylemi değiştirme girişimi olarak tanımlayanlar kimlerdir?|Brembeck ve Howell|Shaw ve McCombs|Sinclair ve Gürdal|Marx ve Engels|Bu tanım Brembeck ve Howell’a aittir.
13|3|Tanım|İkna sade bir tanımla nedir?|Hedefte olumlu tutum oluşturma ya da tutumu değiştirme çabası|Bilgiyi gizleme|Zorla yaptırma|Sessiz kalma|İkna tutum oluşturma ya da değiştirme çabasıdır.
13|3|Aristo|İknaya ilişkin ilk önemli çalışma hangisidir?|Aristo’nun Rhetoric’i|Platon’un Devlet’i|Marx’ın Kapital’i|Weber’in Ekonomi ve Toplum’u|İlk önemli çalışma Rhetoric’tir.
13|3|Aristo|Aristo iknada hangisinin etkisinden söz etmiştir?|Konuşmacının kişiliğinin|Hava durumunun|Kâğıt kalitesinin|Fiyatın|Aristo konuşmacının kişiliğinden söz etti.
13|3|Tutum|İkna girişimi nereye yönelik olabilir?|Bilince ya da bilinçaltına|Yalnız bilinçli değerlendirmeye|Yalnız bilinçaltındaki süreçlere|Sadece fiziksel tepkiye; düşünceye değil|İkna bilince ya da bilinçaltına yönelebilir.|Yalnız önceki davranışın kaydına; tutuma değil
13|3|Tutum|Bireyin bir objeyle ilgili düşünce, duygu ve davranışlarındaki eğilime ne denir?|Tutum|Güdü|Algı|Rol|Bu tutumdur.
13|3|Tutum|Aşağıdakilerden hangisi tutumun bileşenlerinden biridir?|Bilişsel bileşen|Ekonomik bileşen|Coğrafi bileşen|Teknik bileşen|Tutumun bilişsel bileşeni vardır.
13|3|Tutum|Çelişkiler kullanılırken neye dikkat edilmelidir?|Dinleyicinin önyargılarını tetiklememeye|Daha yüksek sesle konuşmaya|Daha çok rakam kullanmaya|Hızlı konuşmaya|Önyargıları tetiklememek gerekir.
13|3|Güç|Aşağıdakilerden hangisi iknanın gücünü belirleyen faktörlerden biridir?|Hedef kitle|Kâğıt rengi|Saat|Mevsim|Hedef kitle iknanın gücünü belirler.
13|3|Güç|İknada “nasıl” sorusu hangi faktöre karşılık gelir?|Ortam|Kaynak|Mesaj|Hedef kitle|Nasıl sorusu ortama karşılık gelir.
13|3|Güç|İkna çalışmaları özellikle hangi dönemde başladı?|II. Dünya Savaşı|Sanayi Devrimi|Rönesans|Soğuk Savaş sonrası|İkna II. Dünya Savaşı propagandasıyla başladı.
13|3|Beş|Bilim insanlarına göre iknada kaç davranış şekli etkilidir?|Beş|Üç|Dört|Yedi|Beş davranış şekli etkilidir.
13|3|Beş|Aşağıdakilerden hangisi beş ikna davranışından biri değildir?|Gizlilik|Karşılık verme|Otorite|Tutarlılık|Gizlilik beş davranış arasında yoktur.
13|3|Karşılık|“Kaz gelecek yerden tavuk esirgenmez” sözü hangi ikna davranışını anlatır?|Karşılık verme|Otorite|Toplumsal onay|Zor bulunma|Bu karşılık vermedir.
13|3|Karşılık|Yardım kuruluşlarının küçük hediyelerle yüklü bağış alması hangi davranışa örnektir?|Karşılık verme|Otorite|Tutarlılık|Zor bulunma|Bu karşılık vermeye örnektir.
13|3|Karşılık|İlaç şirketlerinin doktorlara eşantiyon vermesi hangi davranışa dayanır?|Karşılık verme|Toplumsal onay|Zor bulunma|Tutarlılık|Eşantiyon karşılık verme ilkesine dayanır.
13|4|Tutarlılık|Gordon Sinclair hangi şehirde restoran sahibiydi?|Chicago|New York|Londra|Paris|Sinclair Chicago’daydı.
13|4|Tutarlılık|Sinclair örneği hangi yılda yaşandı?|1998|1988|2008|1978|Bu örnek 1998’dedir.
13|4|Tutarlılık|Sinclair’in görevlisi hangi cümleyi kullanmaya başladı?|Lütfen bizi arar mısınız?|Lütfen arayın|Gelmezseniz ceza var|Rezervasyon iptal|Görevli soru cümlesi kullanmaya başladı.
13|4|Tutarlılık|Sinclair’in yöntemiyle gelmeyen müşteri oranı ne oldu?|Yüzde 30’lardan yüzde 10’lara düştü|Yüzde 10’dan 30’a çıktı|Değişmedi|Sıfıra indi|Oran yüzde 10’lara düştü.
13|4|Tutarlılık|Sinclair örneğinde müşteriyi bağlayan davranış neydi?|Taahhütte bulunmak|Ödeme yapmak|İmza atmak|Hediye almak|Taahhüt müşteriyi bağlar.
13|4|Güven|İkna becerisinin temel taşı nedir?|Güvenilirlik|Para|Güzellik|Hız|Güvenilirlik iknanın temel taşıdır.
13|4|Güven|Araştırmalara göre çoğu yönetici kendi güvenilirliğini nasıl değerlendirir?|Abartır|Küçümser|Doğru ölçer|Hiç düşünmez|Yöneticiler güvenilirliklerini abartır.
13|4|Güven|Güvenilirliğin iki kaynağı nedir?|Uzmanlık ve ilişkiler|Para ve güç|Yaş ve cinsiyet|Unvan ve makam|İki kaynak uzmanlık ve ilişkilerdir.
13|4|Onay|Bir fikri çok kişinin desteklemesiyle yeni bireyin onu benimsemesi hangi davranıştır?|Toplumsal onay|Otorite|Karşılık verme|Tutarlılık|Bu toplumsal onaydır.
13|4|Onay|Maçta bir grubun bağırmasının bütün stadı harekete geçirmesi neye örnektir?|Toplumsal onay|Zor bulunma|Karşılık verme|Tutarlılık|Bu toplumsal onaya örnektir.
13|4|Onay|Koşan kalabalıkları gösteren reklamların amacı nedir?|Geniş toplumsal onay olduğuna inandırmak|Ürünü pahalı göstermek|Ürünü gizlemek|Fiyatı düşürmek|Amaç toplumsal onay izlenimi vermektir.
13|4|Otorite|“Dün bu arabadan Belediye Başkanı da aldı” demek hangi ikna davranışıdır?|Otorite|Zor bulunma|Karşılık verme|Tutarlılık|Bu otoriteye dayanır.
13|4|Otorite|İnsanları ikna etmenin en kolay yolu nedir?|Üstlerinden talimat gelmesini sağlamak|Hediye vermek|Tehdit etmek|Susmak|En kolay yol üstten talimattır.
13|4|Otorite|Araştırmalara göre üstlerden gelen emirler nasıl karşılanır?|Neredeyse tamamı sorgulanmadan kabul edilir|Hepsi reddedilir|Yarısı kabul edilir|Hiç dikkate alınmaz|Emirler neredeyse sorgusuz kabul edilir.
13|4|Zor|Ürün ve hizmetler azaldıkça ne olur?|Değerlenir|Değersizleşir|Unutulur|Ucuzlar|Az olan değerlenir.
13|4|Zor|Promosyonların süreyle sınırlanması hangi ikna davranışıdır?|Zor bulunma|Otorite|Karşılık verme|Toplumsal onay|Bu zor bulunmadır.
13|5|Zor|Az bulunurluk sadece ürüne mi bağlıdır?|Hayır, kişiye özel bilgi de az bulunur olabilir|Evet, ancak ürün fiyatı sonradan artmış olmalıdır|Evet, yalnızca stok sayısı ile sınırlıdır|Hayır, ancak her erişilebilir bilgiye az bulunur denir|Kişiye özel bilgi de az bulunur sayılır.|Hayır, sadece bedeli olan bilgiler az bulunur sayılır
`;
