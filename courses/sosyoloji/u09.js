// Ünite 9 · Toplumsal Sapma ve Suç. Kaynak: sosyoloji/pdf/unite9.pdf ("p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'Toplumsal Sapma ve Suç',
  short: 'Sapma, toplumsal kontrol ve suç kuramları',
  color: '#2E6E73',
  e: '⚖️',
  cards: [
    { id: '9-sapma', e: '↪️', t: 'Sapma nedir?', p: 3,
      s: ['**Sapma**, toplumsal kuralların **ihlal edilmesidir**.',
          'Sapma **toplumdan topluma** değişir.',
          'Bir grubun sapma dediğine başka bir grup **yaşam biçimi** diyebilir.',
          'Sapma **evrenseldir**. Her ülkede kurallar vardır ve zaman zaman çiğnenir.'],
      x: ['Örnek: Gençler arasında flört', 'Bir toplumda sapma sayılır.', 'Başka bir toplumda normal sayılır.'],
      q: 'Toplumsal kuralların ihlal edilmesine ne denir?', a: 'Sapma',
      h: 'Sapma = kuraldan çıkmak. Ama kural her yerde aynı değil.' },
    { id: '9-kontrol', e: '🛡️', t: 'Toplumsal kontrol', p: 3,
      s: ['**Toplumsal kontrol**, sapkın davranışı önleme ya da **düzeltme** çabasıdır.',
          'Toplumsal kontrolün en etkili aracı **toplumsallaşmadır**.',
          'Uyan davranış **ödüllendirilir**, sapma **cezalandırılır**.',
          'Toplumsallaşma her zaman istendiği gibi sonuçlanmaz. İnsanlar **robot değildir**.'],
      q: 'Toplumsal kontrolün en etkili aracı nedir?', a: 'Toplumsallaşma',
      h: 'Kontrol = sapmanın öbür yüzü.' },
    { id: '9-formel', e: '👮', t: 'Formel ve informel kontrol', p: 3,
      s: ['**İnformel kontrol**, dolaylı ve **resmî olmayan** baskılardır.',
          '**Dedikodu**, informel kontrolün en yaygın örneğidir.',
          'İnformel kontrol **küçük gruplarda** yaygındır.',
          '**Formel kontrol**, kanunlaşmış ve **kurumlaşmış** kamu mekanizmalarıdır.',
          'Kalabalık ve karmaşık toplumlarda **formel** kontrole ihtiyaç duyulur.'],
      x: ['İnformel kontrol örnekleri:', 'Gülümsemek, baş sallamak, göz kaçırmak', 'Dedikodu', 'Formel kontrol örnekleri:', 'Polis, mahkeme, hapishane', 'Psikiyatrist ve psikolog'],
      q: 'İnformel toplumsal kontrolün en yaygın örneklerinden biri nedir?', a: 'Dedikodu',
      h: 'İnformel = dedikodu. Formel = polis.' },
    { id: '9-olumsuz', e: '🧩', t: 'Olumsuz sapma tipleri', p: 3,
      s: ['**Zihinsel ve psikolojik uyumsuzlar** ruhsal yetersizlik yüzünden kalıplara uyamaz.',
          '**Fiziksel engelliler** aklen normaldir ama fiziksel özür yüzünden uyamaz.',
          '**Bağımlı sapkınlar** toplumsal yapının **dışında** kalmış kişilerdir.',
          '**Suçlular** kültürün normlarını **bile bile** bozar.',
          'Toplum suçlulara **ceza** vererek en ağır yaptırımı uygular.'],
      x: ['Bağımlı sapkın örnekleri:', 'Terk edilmişler ve sürgünler', 'Dilenciler', 'Kimsesiz çocuklar'],
      q: 'Sapmaları isteyerek ve bile bile yapılan grup hangisidir?', a: 'Suçlular',
      h: 'Suçlu bilerek sapar, diğerleri elinde olmadan.' },
    { id: '9-suc', e: '🚨', t: 'Toplum ve suç', p: 4,
      s: ['**Suç**, ceza yasasında yer alan **özel bir sapma** durumudur.',
          'Suçun ne olduğu toplumdaki **kurumlara** bağlıdır.',
          'Bir alt kültürde normal olan davranış dışarıda **sapkınlık** sayılabilir.',
          'Hırsızlık çoğunlukla **yoksul** kesimde görülür.',
          '**Zimmete para geçirme** ve vergi kaçırma ise varlıklı kesimle sınırlıdır.'],
      x: ['Aynı eylem farklı yorumlanabilir:', 'Adam öldürme normal zamanda suçtur.', 'Savaş hâlinde farklı yorumlanır.'],
      q: 'Ceza yasasında yer alan özel sapma durumuna ne denir?', a: 'Suç',
      h: 'Her suç sapmadır, her sapma suç değildir.' },
    { id: '9-kultur', e: '🌐', t: 'Suç kültürden kültüre değişir', p: 4,
      s: ['Suç ve sapkınlık **kültürden kültüre** değişir.',
          '**1960’larda** ABD’de komünistlik sapkınlık sayıldı. Sovyetler Birliği’nde tersiydi.',
          'Özgürlükler arttıkça **marjinal gruplara**, yani kenardaki gruplara tutum değişir.',
          'Postmodern kültürle farklılıklara **hoşgörü** de artmaktadır.'],
      q: '1960’larda ABD’de sapkınlık sayılan ama Sovyetler Birliği’nde tersi değerlendirilen şey nedir?', a: 'Komünistlik',
      h: 'Bir yerin suçu başka yerin normali.' },
    { id: '9-altkultur', e: '🏚️', t: 'Alt kültürel sapma kuramı', p: 5,
      s: ['Sapma konusunda **dört** sosyolojik kuram vardır.',
          '**Alt kültürel sapma kuramı** sapmanın toplumda eşit dağılmadığını söyler.',
          'Şiddet suçları **alt tabakalarda** daha çok görülür.',
          'Bunun nedeni **yoksulluktur**.',
          'Kuramın temsilcisi **Albert Cohen**’dir.'],
      x: ['Dört kuram:', '1. Alt kültürel sapma kuramı', '2. Merton’un anomi kuramı', '3. Olumsuz toplumsallaşma kuramı', '4. Toplumsal ekoloji kuramları'],
      q: 'Alt kültürel sapma kuramının temsilcisi kimdir?', a: 'Albert Cohen',
      h: 'Cohen: yoksulluk sapmayı besler.' },
    { id: '9-merton', e: '🎯', t: 'Merton’un anomi kuramı', p: 5,
      s: ['**Robert Merton**’a göre sapma hasta kişiliklerden değil, toplumun **yapısından** doğar.',
          'Değerler herkesçe paylaşılır. Ama farklı **sınıflar** bu değerlere eşit ulaşamaz.',
          'Toplumsal **hedefler** ile bu hedeflere ulaşma **araçları** arasında kopukluk vardır.',
          'Bu boşluk çeşitli türde **sapmalar** doğurur.'],
      q: 'Merton’a göre sapma nereden kaynaklanır?', a: 'Toplumun kültür ve yapısından',
      h: 'Hedef var, araç yok: sapma çıkar.' },
    { id: '9-olumsuztop', e: '👥', t: 'Olumsuz toplumsallaşma kuramı', p: 5,
      s: ['Bu kuram sapmaya **öğrenme süreci** açısından bakar.',
          'Bireyler sapma davranışını **çevresindeki insanlardan** öğrenir.',
          'Birey bunları **sapma gruplarıyla** birlikte bulunarak öğrenir.',
          'Süreç normal öğrenmeyle aynıdır. Ama **olumsuz** bir toplumsallaşmadır.'],
      q: 'Sapma davranışının çevredeki insanlardan öğrenildiğini savunan kuram hangisidir?', a: 'Olumsuz toplumsallaşma kuramı',
      h: 'Sapma da öğrenilir.' },
    { id: '9-ekoloji', e: '🏙️', t: 'Toplumsal ekoloji kuramları', p: 5,
      s: ['Ekoloji kuramları sapmayı **çevrenin değişimiyle** açıklar.',
          'Sanayileşmeyle göçmen işçiler kentlere geldi. ABD’de **Chicago** böyle bir bölge oldu.',
          '**Park ve Burgess** suçluyu değil, **bölgenin özelliklerini** inceledi.',
          'Merkezdeki yoksul bölgelerde suç **yüksek**, çevreye gidildikçe **düşüktür**.',
          'Kentleşmenin suç oranlarını **artırdığı** ortaya çıktı.'],
      x: ['Kentleşme ve suç ilişkisini inceleyenler:', 'Durkheim', 'Sutherland', 'Cressy'],
      q: 'Yüksek suç oranlarını açıklamak için suçlu yerine bölgenin özelliklerini inceleyenler kimlerdir?', a: 'Park ve Burgess',
      h: 'Suçu kişide değil, mahallede ara.' },
    { id: '9-marx', e: '⚒️', t: 'Marx ve suç', p: 6,
      s: ['**Marx**’a göre rekabet, işçiye **asgari ücret** ödenmesini gerektirir.',
          'İşçi giderek **yoksullaşır**.',
          'Yoksulluk ve **sömürü** her türlü toplumsal sorunu üretir.',
          'Marx’a göre suçu **kapitalist sistemin** ilişkileri üretir.'],
      q: 'Marx’a göre suçu ne üretir?', a: 'Kapitalist sistemin ekonomik ve toplumsal ilişkileri',
      h: 'Marx: sömürü suçu doğurur.' },
    { id: '9-yafta', e: '🏷️', t: 'Yaftalama kuramı', p: 6,
      s: ['**Yaftalama kuramı** sapkınlığı bir **etkileşim süreci** olarak görür.',
          'Önemli soru: Bazı insanlara neden **sapkın yaftası** yapıştırılır?',
          'Yaftalar toplumdaki **güç yapısını** yansıtır.',
          'Kurallar varlıklılar tarafından **yoksullar** için konur.',
          'Yafta yiyen çocuk zamanla **suça daha çok itilir**.'],
      x: ['Örnek: Bahçeden meyve çalan çocuk', 'Varlıklı semtte: masum çocuk oyunu', 'Yoksul semtte: hırsızlık eğilimi'],
      q: 'Yaftalama kuramına göre yaftalar neyi yansıtır?', a: 'Toplumdaki güç yapısını',
      h: 'Aynı davranış, farklı etiket.' },
    { id: '9-lemert', e: '2️⃣', t: 'Birincil ve ikincil sapkınlık', p: 6,
      s: ['Kavramlar **Edwin Lemert**’e aittir.',
          '**Birincil sapkınlık**, başlangıçtaki sınırı aşma davranışıdır.',
          '**İkincil sapkınlık**, birey yaftayı **kabullenince** ortaya çıkar.',
          'Hapishane gibi kurumlar “sapkın olmayı öğrenmeyi” **güçlendirebilir**.'],
      x: ['Örnek: Luke bir gece dükkân camını kırar.', 'Uyarı ve küçük cezayla kalırsa: **birincil** sapkınlık', 'Uzun cezaya çarptırılırsa: **ikincil** sapkınlığa ilk adım'],
      q: 'Bireyin yaftayı kabullenip kendini sapkın görmeye başlamasına ne denir?', a: 'İkincil sapkınlık',
      h: 'Birincil = yaptın. İkincil = öyle olduğuna inandın.' }
  ],
  pairs: [
    ['Albert Cohen', 'Alt kültürel sapma'], ['Robert Merton', 'Anomi kuramı'], ['Park ve Burgess', 'Suç bölgeleri'], ['Edwin Lemert', 'Birincil ve ikincil sapkınlık'],
    ['Marx', 'Kapitalizm suçu üretir'], ['Dedikodu', 'İnformel kontrol'], ['Polis ve mahkeme', 'Formel kontrol'], ['Chicago', 'Göçmen ve suç bölgesi'],
    ['Yaftalama', 'Güç yapısı']
  ]
};

export const rows = `
9|3|Sapma|Toplumsal kuralların ihlal edilmesine ne denir?|Sapma|Kontrol|Toplumsallaşma|Uyum|Bu tanım sapmaya aittir.
9|3|Sapma|Sapma için hangisi doğrudur?|Toplumdan topluma değişir|Her yerde aynıdır|Sadece köylerde görülür|Hiç cezalandırılmaz|Sapma toplumdan topluma değişir.
9|3|Sapma|Sapma için “evrenseldir” denmesinin nedeni nedir?|Her ülkede kurallar vardır ve zaman zaman ihlal edilir|Farklı toplumlar aynı davranışları aynı yoğunlukta ihlal eder|Toplumlar yalnızca aynı yazılı hukuk kurallarını benimser|Sapma tanımları toplum ve tarih değişse de hiç değişmez|Her ülkede kurallar çiğnenir, bu yüzden sapma evrenseldir.|İhlaller yalnızca sanayi toplumları ortaya çıkınca görülür
9|3|Kontrol|Sapkın davranışı önleme ya da düzeltme çabasına ne denir?|Toplumsal kontrol|Sapma|Anomi|Yaftalama|Bu toplumsal kontroldür.
9|3|Kontrol|Toplumsal kontrolün en etkili aracı nedir?|Toplumsallaşma|Hapishane|Para cezası|Göç|En etkili araç toplumsallaşmadır.
9|3|Kontrol|Toplumsallaşma neden her zaman istendiği gibi sonuçlanmaz?|İnsanlar robot olmadığı için|Okullar olmadığı için|Kanun olmadığı için|Aile olmadığı için|İnsanlar robot değildir.
9|3|Kontrol|Dolaylı ve resmî olmayan baskılara ne denir?|İnformel toplumsal kontrol|Formel toplumsal kontrol|Suç|Anomi|Bunlar informel toplumsal kontroldür.
9|3|Kontrol|İnformel toplumsal kontrolün en yaygın örneklerinden biri hangisidir?|Dedikodu|Mahkeme|Polis|Hapishane|Dedikodu informel kontroldür.
9|3|Kontrol|Kanunlaşmış ve kurumlaşmış kamu mekanizmalarına ne denir?|Formel toplumsal kontrol|İnformel toplumsal kontrol|Alt kültür|Yafta|Bunlar formel toplumsal kontroldür.
9|3|Kontrol|Hangisi formel toplumsal kontrol kurumudur?|Mahkeme|Dedikodu|Gülümseme|Baş sallama|Mahkeme formel kontrol kurumudur.
9|3|Kontrol|Formel kontrole nerede daha çok ihtiyaç duyulur?|Kalabalık ve karmaşık toplumlarda|Küçük köylerde|Ailede|Arkadaş grubunda|Karmaşık toplumlarda formel kontrol gerekir.
9|4|Tip|Aklen normal olup fiziksel özür nedeniyle normal davranışları başaramayanlar hangi gruptadır?|Fizik ya da organik engelliler|Suçlular|Bağımlı sapkınlar|Psikolojik uyumsuzlar|Bunlar fiziksel engellilerdir.
9|4|Tip|Dilenciler ve kimsesiz çocuklar hangi grupta yer alır?|Bağımlı sapkınlar|Suçlular|Psikolojik uyumsuzlar|Fiziksel engelliler|Bunlar bağımlı sapkınlardır.
9|4|Tip|Kültürün normlarını kasten bozan grup hangisidir?|Suçlular|Fiziksel engelliler|Bağımlı sapkınlar|Zihinsel engelliler|Suçlular normları kasten bozar.
9|4|Suç|Ceza yasasında yer alan özel sapma durumuna ne denir?|Suç|Anomi|Alt kültür|Dedikodu|Bu suçtur.
9|4|Suç|Zimmete para geçirme ve vergi kaçırma hangi kesimle sınırlıdır?|Varlıklı kesimle|Yoksul kesimle|Çocuklarla|Köylülerle|Bu suçlar varlıklı kesimle sınırlıdır.
9|4|Suç|Hırsızlık ve soygun esas olarak hangi kesimde görülür?|Yoksul kesimde|Varlıklı kesimde|Sadece yöneticilerde|Sadece öğrencilerde|Hırsızlık esas olarak yoksul kesimde görülür.
9|4|Suç|Normal zamanda suç olan adam öldürme hangi durumda farklı yorumlanır?|Savaş hâlinde|Bayramda|Seçimde|Tatilde|Savaş hâlinde farklı yorumlanır.
9|4|Kültür|1960’larda ABD’de sapkınlık sayılan ama Sovyetler’de tersi değerlendirilen şey nedir?|Komünistlik|Kapitalizm|Liberalizm|Milliyetçilik|Bu komünistliktir.
9|4|Kültür|Postmodern kültürün gelişmesiyle ne artmaktadır?|Farklılıklara hoşgörü|Ceza sayısı|Göç yasağı|Sansür|Farklılıklara hoşgörü artmaktadır.
9|5|Kuram|Sapma konusunda kaç sosyolojik kuramdan söz edilir?|Dört|İki|Üç|Altı|Dört kuramdan söz edilir.
9|5|Alt kültür|Alt kültürel sapma kuramının temsilcisi kimdir?|Albert Cohen|Robert Merton|Edwin Lemert|Park|Temsilci Albert Cohen’dir.
9|5|Alt kültür|Alt kültürel sapma kuramı şiddet suçlarını neyle açıklar?|Yoksullukla|Zenginlikle|İklimle|Genlerle|Bu kuram şiddeti yoksullukla açıklar.
9|5|Merton|Anomi kuramının sahibi kimdir?|Robert Merton|Albert Cohen|Marx|Lemert|Anomi kuramı Robert Merton’a aittir.
9|5|Merton|Merton’a göre sapma nereden kaynaklanır?|Toplumun kültür ve yapısından|Patolojik kişiliklerden|Genetikten|İklimden|Sapma toplumun yapısından kaynaklanır.
9|5|Merton|Merton’a göre sapmayı doğuran kopukluk nerededir?|Hedefler ile araçlar arasında|Aile ile okul arasında|Köy ile kent arasında|Genç ile yaşlı arasında|Hedefler ile araçlar arasında kopukluk vardır.
9|5|Öğrenme|Sapmaya öğrenme süreci açısından bakan kuram hangisidir?|Olumsuz toplumsallaşma kuramı|Anomi kuramı|Ekoloji kuramı|Yaftalama kuramı|Bu olumsuz toplumsallaşma kuramıdır.
9|5|Öğrenme|Olumsuz toplumsallaşma kuramına göre birey sapmayı nereden öğrenir?|Sapma gruplarıyla birlikte bulunarak|Kitaplardan|Okuldan|Televizyondan|Birey sapmayı sapma gruplarından öğrenir.
9|5|Ekoloji|Sapmayı çevrenin değişimiyle açıklayan kuramlar hangileridir?|Toplumsal ekoloji kuramları|Anomi kuramı|Yaftalama kuramı|Alt kültür kuramı|Bunlar toplumsal ekoloji kuramlarıdır.
9|5|Ekoloji|Sanayileşmeyle göçmen işçilerin geldiği ve sapmanın arttığı ABD kenti hangisidir?|Chicago|New York|Boston|Miami|Bu kent Chicago’dur.
9|5|Ekoloji|Suçlu yerine bölgenin özelliklerini inceleyen araştırmacılar kimlerdir?|Park ve Burgess|Marx ve Engels|Merton ve Cohen|Lemert ve Giddens|Park ve Burgess bölgeyi incelemiştir.
9|5|Ekoloji|Park ve Burgess’e göre suç oranı nerede yüksektir?|Merkezdeki düşük gelirli yörelerde|Kent dışındaki zengin semtlerde|Köylerde|Üniversitelerde|Suç merkezdeki yoksul yörelerde yüksektir.
9|5|Ekoloji|Kentleşmenin suç oranlarını artırdığını ortaya koyanlardan biri kimdir?|Sutherland|Merton|Cohen|Lemert|Durkheim, Sutherland ve Cressy bu ilişkiyi incelemiştir.
9|6|Marx|Marx’a göre suçu ne üretir?|Kapitalist sistemin ilişkileri|Aile|Din|Eğitim|Marx’a göre suçu kapitalizm üretir.
9|6|Marx|Marx’ın yazıları sapmayı neyin ürünü olarak görür?|Toplumsal çatışmanın|Bireysel hastalığın|Genetiğin|İklimin|Marx sapmayı toplumsal çatışmanın ürünü görür.
9|6|Yafta|Sapkınlığı sapkınlar ile sapkın olmayanlar arasındaki etkileşim süreci olarak gören kuram hangisidir?|Yaftalama kuramı|Anomi kuramı|Ekoloji kuramı|Alt kültür kuramı|Bu yaftalama kuramıdır.
9|6|Yafta|Yaftalama kuramına göre yaftalar neyi dile getirir?|Toplumdaki güç yapısını|İklimi|Nüfusu|Dili|Yaftalar güç yapısını dile getirir.
9|6|Yafta|Meyve çalan çocuk varlıklı bir semtte nasıl görülebilir?|Masum çocuk oyunu olarak|Hırsızlık eğilimi olarak|Ağır suç olarak|Terör olarak|Varlıklı semtte masum oyun sayılabilir.
9|6|Lemert|Birincil ve ikincil sapkınlık kavramları kime aittir?|Edwin Lemert|Robert Merton|Albert Cohen|Marx|Bu kavramlar Edwin Lemert’e aittir.
9|6|Lemert|Başlangıçtaki sınırları aşma davranışına ne denir?|Birincil sapkınlık|İkincil sapkınlık|Anomi|Alt kültür|Buna birincil sapkınlık denir.
9|6|Lemert|Birey yaftayı kabullendiğinde ortaya çıkan sapkınlık hangisidir?|İkincil sapkınlık|Birincil sapkınlık|Formel kontrol|İnformel kontrol|Bu ikincil sapkınlıktır.
`;
