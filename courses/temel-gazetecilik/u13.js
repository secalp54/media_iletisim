// Ünite 13 · Gündem Belirleme. Kaynak: temel-gazetecilik/pdf/unite13.pdf ("p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'Gündem Belirleme',
  short: 'Gündem belirleme ve suskunluk sarmalı kuramları',
  color: '#7A5C2E',
  e: '📋',
  cards: [
    { id: '13-kavram', e: '📋', t: 'Gündem belirleme kavramı', p: 3,
      s: ['Gündem belirlemenin İngilizce karşılığı **agenda-setting**’dir.',
          'Türkçede **gündem kurma**, gündem koyma gibi karşılıklar da kullanılır.',
          'Kavram medyanın bir **işlevi** ya da **gündem oluşturma kapasitesi** olarak anılır.',
          'Gündem belirleme **medya etki araştırmaları** arasında yer alır.'],
      q: 'Gündem belirlemenin İngilizce karşılığı nedir?', a: 'Agenda-setting',
      h: 'Agenda = gündem, setting = belirleme.' },
    { id: '13-gundem', e: '🗒️', t: 'Gündem ve gündem maddesi', p: 3,
      s: ['**Gündem**, belirli bir anda **önem sırasına** dizilmiş konuların listesidir.',
          'Bu tanım **Dearing ve Rogers**’a aittir.',
          '“**Suni gündem**” ifadesindeki gündem bu anlamdan **farklıdır**.',
          'Gündem sıralamasına giren her konu bir **gündem maddesidir**.'],
      x: ['Gündem maddesi örnekleri:', 'Petrol fiyatları, özelleştirme', 'AIDS, trafik kazaları'],
      q: 'Gündem sıralamasına giren olayın ait olduğu konuya ne denir?', a: 'Gündem maddesi',
      h: 'Gündem liste, gündem maddesi listedeki satır.' },
    { id: '13-tanim', e: '🎯', t: 'Gündem belirleme nedir?', p: 3,
      s: ['Medyanın **öncelik verdiği** konular kamunun zihninde de öncelikli olur.',
          'Temel soru: Toplumun öncelik sıralamasında **medyanın payı** nedir?',
          'Medyada ve kamuda önemli görülen konulara **siyasiler de** duyarsız kalamaz.',
          'Bu yüzden **siyaset gündemi** de bu yaklaşımla ilişkilidir.'],
      q: 'Gündem belirleme yaklaşımının en temel araştırma sorusu nedir?', a: 'Toplumun öncelik sıralamasında medyanın payı nedir?',
      h: 'Medya önemli derse, halk da önemli sayar.' },
    { id: '13-olcum', e: '📏', t: 'Gündem nasıl ölçülür?', p: 3,
      s: ['Gazete için en önemli haber **manşet** haberidir.',
          'Televizyon için en önemli haber **ilk yayınlanan** haberdir.',
          'Medyada hangi konuya ne kadar yer verildiği **medya gündemini** gösterir.',
          'Kamu gündemi “Ülkenin **en önemli sorunu** nedir?” sorusuyla ölçülür.'],
      q: 'Televizyon için en önemli haber hangisidir?', a: 'İlk yayınlanan haber',
      h: 'Gazete manşet, TV ilk haber.' },
    { id: '13-shaw', e: '💡', t: 'Shaw ve McCombs’un sözü', p: 4,
      s: ['Dünya olaylarının çoğu bizden **uzakta** geçer.',
          'Bu yüzden bu olayları **medya aracılığıyla** öğreniriz.',
          'Medya dünyamızı bizim için **düşünsel olarak düzenler**.',
          'Medya **ne düşüneceğimizi** söylemekte başarılı olmayabilir.',
          'Ama **ne hakkında düşüneceğimizi** söylemekte çok başarılıdır.'],
      q: 'Shaw ve McCombs’a göre medya neyi söylemekte çok başarılıdır?', a: 'Ne hakkında düşüneceğimizi',
      h: 'Ne düşüneceğini değil, neyi düşüneceğini.' },
    { id: '13-kuram', e: '📚', t: 'Gündem belirleme kuramı', p: 4,
      s: ['Kuram **1972**’de **McCombs ve Shaw** tarafından ortaya atıldı.',
          'Medya haberlerin **önem sıralamasını** belirler.',
          'Medyada en çok yer alan konu kamuoyunda da **en önemli** sayılır.',
          'Gündeme alınmayan konular **önemsiz** kabul edilir.',
          'Bunun nedeni bireylerin kendilerine bir **dayanak** aramasıdır.'],
      q: 'Gündem belirleme kuramı hangi yıl ve kimler tarafından ortaya atıldı?', a: '1972, McCombs ve Shaw',
      h: '1972, McCombs ve Shaw.' },
    { id: '13-tanim2', e: '🔍', t: 'Diğer tanımlar', p: 4,
      s: ['**Kosicki**’ye göre gündem belirleme medya etkilerini açıklayan bir **modeldir**.',
          '**Rogers ve Dearing**’e göre medya konuların **görece önemini** bildirir.',
          'Özet tanım: Medya okurun **neyi önemli** algılayacağını zamanla etkiler.',
          '**Yüksek öğrenimli** kişilerde bu etki daha **azdır**.'],
      q: 'Gündem belirleme etkisi hangi kişilerde daha az görülür?', a: 'Yüksek öğrenim görmüş kişilerde',
      h: 'Eğitim arttıkça medya gündemine bağımlılık azalır.' },
    { id: '13-suskunluk', e: '🤐', t: 'Suskunluk sarmalı kuramı', p: 5,
      s: ['Kuram **1974**’te **Elisabeth Noelle-Neumann** tarafından ortaya atıldı.',
          'İnsanlar **dışlanma korkusuyla** fikirlerini açıklamaktan çekinir.',
          'Medyadaki görüş ne kadar **baskınsa**, karşıt görüş o kadar **susar**.',
          'Bunun nedeni **dışlanma korkusu** ve yönelim gereksinimidir.'],
      q: 'Suskunluk sarmalı kuramını kim ortaya attı?', a: 'Elisabeth Noelle-Neumann, 1974',
      h: 'Azınlıkta kalan susar, susan daha da azalır.' },
    { id: '13-sarmal', e: '🌀', t: 'Sarmal nasıl oluşur?', p: 5,
      s: ['Birey hangi görüşün kabul gördüğünü **medyadan** öğrenir.',
          'Medyada **çok yer bulan** görüş yeni taraftarlar kazanır.',
          'Az yer bulan görüşün sahipleri **suskun** kalır.',
          'Sustukça bu görüş daha az yaygın görünür ve bir **sarmal** oluşur.',
          'Sonunda medyadaki görüş **baskın ve doğru** kabul edilir.'],
      q: 'Suskunluk sarmalında medyada çok yer bulan görüş ne olur?', a: 'Yeni taraftarlar kazanır',
      h: 'Çok konuşulan büyür, susulan küçülür.' }
  ],
  pairs: [
    ['Agenda-setting', 'Gündem belirleme'], ['Dearing ve Rogers', 'Gündem tanımı'], ['Manşet', 'Gazetenin en önemli haberi'], ['İlk haber', 'TV’nin en önemli haberi'],
    ['McCombs ve Shaw', '1972'], ['Noelle-Neumann', '1974'], ['Kosicki', 'Etki modeli'], ['Suskunluk sarmalı', 'Dışlanma korkusu']
  ]
};

export const rows = `
13|3|Kavram|Gündem belirlemenin İngilizce karşılığı nedir?|Agenda-setting|Gatekeeping|Framing|Public opinion|Gündem belirleme agenda-setting’dir.
13|3|Kavram|Aşağıdakilerden hangisi gündem belirleme için kullanılan Türkçe karşılıklardan biridir?|Gündem kurma|Kapı bekçiliği|Çerçeveleme|Kamuoyu|Gündem kurma bir karşılıktır.
13|3|Kavram|Gündem belirleme hangi araştırmalar arasında tanımlanmıştır?|Medya etki araştırmaları|Pazar araştırmaları|Tıp araştırmaları|Tarih araştırmaları|Gündem belirleme medya etki araştırmalarındandır.
13|3|Gündem|Gündem belirleme yaklaşımına göre gündem nedir?|Belirli bir anda önem sırasına dizilmiş konuların listesi|Gazetenin reklam sayfası|Hükümet programı|Suni tartışmalar|Gündem önem sırasına dizilmiş konular listesidir.
13|3|Gündem|Gündem tanımı kime aittir?|Dearing ve Rogers|McCombs ve Shaw|Noelle-Neumann|Kosicki|Bu tanım Dearing ve Rogers’a aittir.
13|3|Gündem|“Suni gündem” ifadesindeki gündem ile yaklaşımdaki gündem aynı mıdır?|Hayır, farklıdır|Evet, aynıdır|Sadece TV’de aynıdır|Sadece gazetede aynıdır|İki anlam birbirinden farklıdır.
13|3|Gündem|Gündem sıralamasına giren olayın ait olduğu konuya ne denir?|Gündem maddesi|Manşet|Spot|Kamuoyu|Bu gündem maddesidir.
13|3|Gündem|Petrol fiyatları ve trafik kazaları neye örnektir?|Gündem maddesine|Suskunluk sarmalına|Kanaat önderine|Haber ajansına|Bunlar gündem maddeleridir.
13|3|Tanım|Gündem belirleme neyi açıklar?|Medyanın öncelik verdiği konuların kamuda da öncelikli olmasını|Kamunun çoğunluk görüşüyle çelişen kişilerin görüş açıklamaktan kaçınmasını|Uzun süreli televizyon izlemenin gerçeklik algısını biçimlendirmesini|Alıcıların medyayı farklı ihtiyaçlarına göre seçmesini|Gündem belirleme bu aktarımı açıklar.|Haber metnindeki vurguların olayın nasıl yorumlandığını değiştirmesini
13|3|Tanım|Medyada ve kamuoyunda önemli görülen konulara kim duyarsız kalamaz?|Siyasiler|Reklamcılar|Sporcular|Sanatçılar|Siyasiler bu konulara duyarsız kalamaz.
13|3|Ölçüm|Bir gazetenin en önemli gördüğü konu nerede yayınlanır?|Manşette|Son sayfada|Bulmaca köşesinde|İlan sayfasında|En önemli konu manşettedir.
13|3|Ölçüm|Bir televizyon kanalı için en önemli haber hangisidir?|İlk yayınlanan haber|Son haber|Hava durumu|Spor haberi|TV’de en önemli haber ilk yayınlanandır.
13|3|Ölçüm|Kamu gündemini anlamak için insanlara hangi soru sorulabilir?|Ülkenin en önemli sorunu nedir?|Hangi gazeteyi okuyorsunuz?|Kaç yaşındasınız?|Nerede oturuyorsunuz?|Bu soru kamu gündemini ölçer.
13|3|Ölçüm|İnsanlar dünya sorunlarını günümüzde nereden öğrenir?|Medyadaki haberlerden|Sadece komşulardan|Sadece okuldan|Rüyalardan|Dünya sorunlarını medyadan öğreniriz.
13|4|Shaw|Medya ne düşüneceğimizi söylemekte nasıldır?|Başarılı olmayabilir|Çok başarılıdır|Her zaman başarılıdır|İlgisizdir|Medya ne düşüneceğimizi söylemekte başarılı olmayabilir.
13|4|Shaw|Medya neyi söylemekte çok başarılıdır?|Ne hakkında düşüneceğimizi|Ne düşüneceğimizi|Kime oy vereceğimizi|Ne giyeceğimizi|Medya ne hakkında düşüneceğimizi söyler.
13|4|Shaw|Kitle iletişiminin belki de en önemli etkisi nedir?|Dünyamızı bizim için düşünsel olarak düzenlemesi|Bizi eğlendirmesi|Bize ürün satması|Bizi uyutması|Medya dünyamızı düşünsel olarak düzenler.
13|4|Kuram|Gündem belirleme kuramı hangi yıl ortaya atıldı?|1972|1974|1962|1982|Kuram 1972’de ortaya atıldı.
13|4|Kuram|Gündem belirleme kuramını kimler ortaya attı?|McCombs ve Shaw|Dearing ve Rogers|Noelle-Neumann|Lazarsfeld|Kuramı McCombs ve Shaw ortaya attı.
13|5|Kuram|Kitle iletişim araçlarının gündemine almadığı konular nasıl algılanır?|Önemsiz|Çok önemli|Gizli|Yasak|Gündeme alınmayan konular önemsiz sayılır.
13|5|Kuram|Medyanın gündemi belirleyebilmesinin temelinde ne vardır?|Bireylerin kendilerine bir dayanak araması|Medyanın zengin olması|Devletin baskısı|Reklam verenlerin isteği|Bireyler kendilerine dayanak arar.
13|4|Tanım|Gündem belirlemeyi medya etkilerini açıklayan bir model olarak gören kimdir?|Kosicki|Noelle-Neumann|Shaw|Atabek|Bu görüş Kosicki’ye aittir.
13|5|Kuram|Gündem belirleme etkisi hangi kişilerde daha az görülür?|Yüksek öğrenim görmüş kişilerde|Çocuklarda|Yaşlılarda|İşsizlerde|Yüksek öğrenimlilerde etki daha azdır.
13|5|Suskunluk|Suskunluk sarmalı kuramı hangi yıl ortaya atıldı?|1974|1972|1984|1964|Kuram 1974’te ortaya atıldı.
13|5|Suskunluk|Suskunluk sarmalı kuramını kim ortaya attı?|Elisabeth Noelle-Neumann|Maxwell McCombs|Donald Shaw|Everett Rogers|Kuramı Noelle-Neumann ortaya attı.|George Gerbner
13|5|Suskunluk|Suskunluk sarmalına göre insanlar neden fikirlerini açıklamaktan çekinir?|Toplum tarafından dışlanma korkusuyla|Vergi korkusuyla|Zaman kaybı korkusuyla|Yasak olduğu için|İnsanlar dışlanmaktan korkar.
13|5|Suskunluk|Medyadaki görüşler baskınlaştıkça karşıt görüş sahipleri ne yapar?|Sessiz kalır|Daha yüksek sesle konuşur|Medyayı satın alır|Hemen örgütlenir|Karşıt görüş sahipleri sessiz kalır.
13|5|Suskunluk|Suskunluk sarmalında medyada çok yer bulan görüş ne olur?|Yeni taraftarlar kazanır|Taraftar kaybeder|Unutulur|Yasaklanır|Çok yer bulan görüş taraftar kazanır.
13|5|Suskunluk|Suskunluk sarmalının sonunda medyadaki görüş nasıl kabul edilir?|Baskın ve doğru görüş olarak|Yanlış görüş olarak|Azınlık görüşü olarak|Önemsiz olarak|Medyadaki görüş baskın ve doğru sayılır.
`;
