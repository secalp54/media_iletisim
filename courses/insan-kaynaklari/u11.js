// Ünite 11 · Ücret Yönetimi. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite11.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 11,
  title: 'Ücret Yönetimi',
  short: 'Ücret kavramları, sistemleri ve politikaları',
  color: '#5B4B8A',
  e: '💵',
  cards: [
    { id: '11-giris', e: '💵', t: 'Ücret nedir?', p: 4,
      s: ['**Ücret**, işverenin emek sahibine iş karşılığında ödediği **bedeldir**.',
          'Ücret **para ya da mal** olarak ödenebilir.',
          'Bu bedelin belirlenmesine **ücretlendirme** denir.',
          'Ücret baremin tabanını **asgari ücret** oluşturur.',
          'Herkesin kabul edeceği tek bir **ücret baremi yoktur**.'],
      q: 'Ücret bareminin tabanını ne oluşturur?', a: 'Asgari ücret',
      h: 'Taban asgari ücret, tavanı piyasa belirler.' },
    { id: '11-formul', e: '➕', t: 'Ücretin parçaları', p: 5,
      s: ['Ücret **dört** parçadan oluşan bir bütündür.',
          '**Ana-kök ücret**, birim zaman ya da birim üretim başına ödenen ücrettir.',
          '**Çıplak ücret**, nakit ödenen ana-kök ücrettir.',
          '**Giydirilmiş ücret**, çıplak ücrete ek olanaklar eklenerek hesaplanır.'],
      x: ['Ücret = Ana-kök ücret + Ek olanaklar + Sosyal yardımlar + Performans ücreti', 'Ek olanak: sağlık sigortası, lojman', 'Sosyal yardım: yemek, giyim', 'Performans ücreti: prim, ikramiye'],
      q: 'Çıplak ücrete ek olanaklar ve yardımlar eklenmiş ücrete ne denir?', a: 'Giydirilmiş ücret',
      h: 'Çıplak ücret giyinince giydirilmiş ücret olur.' },
    { id: '11-brut', e: '🧾', t: 'Brüt, net, nominal, reel', p: 7,
      s: ['**Brüt ücret**, personele tahakkuk ettirilen **toplam** ücrettir.',
          '**Net ücret**, kesintilerden sonra **ele geçen** ücrettir.',
          '**Nominal ücret**, para ile ifade edilen ücrettir.',
          '**Reel ücret**, ücretin **satın alma gücüdür**.',
          '**Ücret geliri**, bir yılda yapılan bütün ödemelerin toplamıdır.'],
      x: ['Net ücret için yapılan kesintiler:', 'Gelir ve damga vergisi', 'Sosyal güvenlik kesintisi', 'Varsa sendika aidatı'],
      q: 'Nominal ücretin fiyat düzeyine göre satın alma gücüne ne denir?', a: 'Reel ücret',
      h: 'Brüt yazılan, net ele geçen, reel alınabilen.' },
    { id: '11-duzey', e: '📊', t: 'Ücret düzeyi ve ücret yapısı', p: 8,
      s: ['**Ücret düzeyi**, işletmedeki ücretlerin **genel ortalamasıdır**.',
          '**Ücret yapısı**, bir işe diğerlerine göre ne kadar ödeneceğini gösterir.',
          'Ücret yapısı **ücret farklılıklarının** tümünü içerir.',
          '**Ücret sistemleri**, ücretin hesaplanma ve ödenme biçimidir.'],
      q: 'Bir işletmede ödenen ücretlerin genel ortalamasına ne denir?', a: 'Ücret düzeyi',
      h: 'Düzey = ortalama, yapı = farklar.' },
    { id: '11-onem', e: '👥', t: 'Ücret kimin için önemli?', p: 9,
      s: ['**Çalışan** için ücret çoğu zaman **tek gelir kaynağıdır**.',
          'Ücret çalışanın sosyal **statüsünü** de belirler.',
          '**İşveren** için ücret önemli bir **maliyet kalemidir**.',
          '**Sendikaların** başarısı sağladıkları **ücret artışıyla** ölçülür.',
          '**Devlet** için gelir dağılımında **adalet** temel hedeftir.'],
      q: 'Sendikaların başarısı çoğu durumda neyle ölçülür?', a: 'Toplu pazarlıkla sağladıkları ücret artışlarıyla',
      h: 'Çalışan geliri, işveren maliyeti, sendika başarısı, devlet adaleti.' },
    { id: '11-sistem', e: '⚙️', t: 'Ücret sistemleri', p: 14,
      s: ['Ücret sistemleri **üç** gruptur.',
          '**Piyasaya dayalı** sistem ilk bakışta kolay ve **cazip** görünür.',
          '**Zaman temelli** sistem en eski ve **en kolay** anlaşılan sistemdir.',
          '**Parça başı** sistemde ölçü üretilen **ürün miktarıdır**.',
          '**Götürü** sistemde ölçü bir **işin bütünüdür**.'],
      x: ['1. Doğrudan ücret piyasasına dayalı', '2. İşe dayalı: zaman, iş miktarı, performans', '3. İşi yapan bireye dayalı: bilgi, beceri, yetkinlik'],
      q: 'En eski ve anlaşılması en kolay ücret sistemi hangisidir?', a: 'Zaman temeline dayalı ücret sistemi',
      h: 'Saate göre, parçaya göre, işe göre.' },
    { id: '11-yetkinlik', e: '🧠', t: 'Yetkinliğe dayalı ücret', p: 18,
      s: ['Bireye dayalı sistemler **bilgi, beceri ve yetkinliğe** dayanır.',
          '**Stratejik ücret yönetimi** yetkinlik kavramını öne çıkardı.',
          'Yetkinliğe dayalı sistem **işin önemini azaltır**.',
          'Bu sistem **işi yapan bireye** odaklanır.',
          'Bireysel **ilerleme ve gelişmenin** önemli olduğu mesajını verir.'],
      q: 'Yetkinliğe dayalı ücret sisteminin en önemli özelliği nedir?', a: 'İşi yapan bireye odaklanması',
      h: 'İşe değil, kişiye ödeme.' },
    { id: '11-amac', e: '🎯', t: 'Ücret yönetiminin amaçları', p: 20,
      s: ['Nitelikli insanları **çekmek ve elde tutmak** temel amaçtır.',
          'Personelin **güvenlik ve saygı** ihtiyaçları karşılanmalıdır.',
          '**Adil ve dengeli** bir ücret sistemi kurulmalıdır.',
          '**Personel devir hızı** düşürülmelidir.',
          'Ücret yönetimiyle ilgili **yasal düzenlemelere** uyulmalıdır.'],
      x: ['Diğer amaçlar:', 'İş tatminini artırmak', 'Üst düzey performansı ödüllendirmek', 'Ücret şikâyetlerini azaltmak', 'Sendikalarla uyumlu çalışmak'],
      q: 'Ücret yönetimiyle hangi oranın düşürülmesi amaçlanır?', a: 'Personel devir hızının',
      h: 'Çek, tut, adil öde.' },
    { id: '11-yapi', e: '🔍', t: 'Ücret yapısını etkileyen unsurlar', p: 23,
      s: ['**İş analizi**, işler hakkında **sistematik bilgi** toplama tekniğidir.',
          '**İş tanımları** görevleri, sorumlulukları ve gereken nitelikleri yazar.',
          '**İş değerlemesi**, işlerin değerini **bilimsel yöntemle** belirler.',
          'İş değerlemesi **ücret adaletine** temel oluşturur.',
          'Adil yapı için **performans değerlemesi** sonuçları ücrete yansıtılmalıdır.'],
      q: 'İşlerin farklı değerlerini bilimsel yöntemlerle belirleyen çalışma hangisidir?', a: 'İş değerlemesi',
      h: 'Analiz et, tanımla, değerle, performansa bak.' },
    { id: '11-duzey-etken', e: '🌍', t: 'Ücret düzeyini etkileyen unsurlar', p: 25,
      s: ['İş gücü piyasasındaki **arz-talep dengesi** ücret düzeyini değiştirir.',
          'Rakiplerin ücretini bilmek için **piyasa ücret araştırması** zorunludur.',
          'Ücret **enflasyona** karşı periyodik olarak düzeltilmelidir.',
          '**Kıdem** ödüllendirilmelidir. Aynı işi yapan eski çalışan daha fazla almalıdır.',
          '**Toplu pazarlık**, işveren ile sendikanın çalışma koşullarını görüşmesidir.'],
      q: 'İşveren ile işçi sendikasının çalışma koşullarını görüştüğü sürece ne denir?', a: 'Toplu pazarlık',
      h: 'Piyasa, rakip, enflasyon, kıdem, pazarlık.' },
    { id: '11-asgari', e: '⚖️', t: 'Yasal düzenlemeler', p: 28,
      s: ['Devlet ödemelerde dikkate alınacak **yasal düzenlemeler** yapar.',
          '**Asgari ücret**, işçinin **en az düzeyde** ihtiyaçlarını karşılayan ücrettir.',
          'Asgari ücret **cari fiyatlar** üzerinden hesaplanır.',
          'Çalışanların haklarını **üç grup** kanun düzenler.'],
      x: ['Asgari ücretin karşılaması gereken ihtiyaçlar: yiyecek, barınma, giyim, sağlık, taşıt, kültür', 'Kanun grupları:', '1. İş ve çalışma yaşamı kanunları', '2. Personel kanunları', '3. Sosyal güvenlik kanunları'],
      q: 'İşçinin en az düzeydeki ihtiyaçlarını karşılamaya yeten ücrete ne denir?', a: 'Asgari ücret',
      h: 'Asgari = en az.' },
    { id: '11-politika', e: '🗺️', t: 'Ücret stratejisi ve politikası', p: 30,
      s: ['**İş amaçları**, ücret stratejisinin öncelikli belirleyicisidir.',
          '**Ücret politikası**, ücret yönetiminin **yol haritasıdır**.',
          'Politika işletmenin **vizyon ve misyonuna** göre belirlenir.',
          'Politika ücretin piyasanın **altında mı üstünde mi** olacağını belirler.'],
      q: 'Ücretlendirme kriterlerini düzenleyen yol haritasına ne denir?', a: 'Ücret politikası',
      h: 'Strateji yön, politika harita.' },
    { id: '11-kurulus', e: '🪜', t: 'Ücret sistemini kurmak', p: 34,
      s: ['Ücret sistemi **yedi** aşamada kurulur.',
          'İşler **tek tek** ücretlendirilirse iş sayısı kadar ücret düzeyi çıkar.',
          '**Ücret basamaklarında** aynı sınıftaki işler **aynı ücreti** alır.',
          '**Ücret bandı**, puan aralığına karşılık gelen **dikdörtgendir**.',
          'Gizli olan sadece **bireye özgü ücrettir**. Sistemin ilkeleri gizlenmemelidir.'],
      x: ['1. Politika ve stratejiyi belirlemek', '2. İşleri analiz etmek', '3. İş değerlemesi', '4. Piyasa verisi toplamak', '5. Ücret yapısını oluşturmak', '6. Personeli bilgilendirmek', '7. Uygulamak'],
      q: 'Aynı ücret sınıfındaki işlere aynı ücretin verildiği merdiven görünümlü yapı hangisidir?', a: 'Ücret basamakları',
      h: 'Tek tek, basamak, bant.' }
  ],
  pairs: [
    ['Çıplak ücret', 'Nakit ana-kök ücret'], ['Giydirilmiş ücret', 'Ek olanaklarla ücret'], ['Brüt ücret', 'Toplam ücret'], ['Net ücret', 'Ele geçen ücret'],
    ['Reel ücret', 'Satın alma gücü'], ['Ücret düzeyi', 'Genel ortalama'], ['Parça başı', 'Ürün miktarı'], ['Götürü', 'İşin bütünü'],
    ['Asgari ücret', 'Baremin tabanı'], ['Ücret bandı', 'Dikdörtgen'], ['Toplu pazarlık', 'İşveren ve sendika']
  ]
};

export const rows = `
11|3|Giriş|Ücret bareminin tabanını ne oluşturur?|Asgari ücret|Brüt ücret|Prim|İkramiye|Asgari ücret baremin tabanıdır.
11|3|Giriş|Ücret bareminin tavanını hangi faktörler belirler?|Ekonomik şartlar, maliyetler ve rakip fiyatları|Bireysel kıdem, eğitim ve yükselme hızı|İş tanımı, yetkinlik puanı ve görev sıralaması|Önceki ücret, prim oranı ve bireysel hedefler|Tavanı ekonomik şartlar ve rakipler belirler.|Yalnızca sendika üyeliği, unvan ve çalışma süresi
11|4|Kavram|İşverenin iş karşılığında emek sahibine ödediği bedele ne denir?|Ücret|Vergi|Kâr|Faiz|Bu bedel ücrettir.
11|4|Kavram|Ödenecek ücretin belirlenmesine ne ad verilir?|Ücretlendirme|Bütçeleme|Muhasebe|Denetim|Bu ücretlendirmedir.
11|5|Kavram|Prim ve ikramiye ücretin hangi parçasıdır?|Performans ücreti|Ana-kök ücret|Sosyal yardım|Ek olanak|Prim ve ikramiye performans ücretidir.
11|5|Kavram|Yemek ve giyim yardımı ücretin hangi parçasıdır?|Sosyal yardımlar|Performans ücreti|Ana-kök ücret|Net ücret|Bunlar sosyal yardımlardır.
11|6|Kavram|Bir personele işi karşılığında nakden ödenen ana-kök ücrete ne denir?|Çıplak ücret|Giydirilmiş ücret|Brüt ücret|Reel ücret|Bu çıplak ücrettir.
11|6|Kavram|Çıplak ücrete ek olanaklar, sosyal yardımlar ve performans ücreti eklenmiş ücrete ne denir?|Giydirilmiş ücret|Net ücret|Nominal ücret|Asgari ücret|Bu giydirilmiş ücrettir.
11|7|Kavram|Personele tahakkuk ettirilen toplam ücrete ne denir?|Brüt ücret|Net ücret|Reel ücret|Çıplak ücret|Bu brüt ücrettir.
11|7|Kavram|Vergi ve kesintilerden sonra personelin eline geçen ücrete ne denir?|Net ücret|Brüt ücret|Giydirilmiş ücret|Nominal ücret|Bu net ücrettir.
11|7|Kavram|Bir yıl içinde personele ödenen ayni ve nakdi bütün ödemelerin toplamına ne denir?|Ücret geliri|Ücret düzeyi|Ücret yapısı|Ana-kök ücret|Bu ücret geliridir.
11|8|Kavram|Para ile ifade edilen ücret miktarına ne denir?|Nominal ücret|Reel ücret|Net ücret|Ücret geliri|Bu nominal ücrettir.
11|8|Kavram|Nominal ücretin fiyat düzeyine göre satın alma gücüne ne denir?|Reel ücret|Brüt ücret|Çıplak ücret|Ücret düzeyi|Bu reel ücrettir.
11|8|Kavram|Bir işletmede çalışanlara ödenen ücretlerin genel ortalamasına ne denir?|Ücret düzeyi|Ücret yapısı|Ücret sistemi|Ücret bandı|Bu ücret düzeyidir.
11|8|Kavram|Bir işe diğerlerine göre ne kadar ödeneceğini gösteren kavram hangisidir?|Ücret yapısı|Ücret düzeyi|Ücret geliri|Net ücret|Bu ücret yapısıdır.
11|9|Önem|Çalışanlar açısından ücret neden çok önemlidir?|Tek temel gelir kaynağı olduğu için|Vergi olduğu için|Maliyet olduğu için|Reklam olduğu için|Ücret çalışanın temel gelir kaynağıdır.
11|10|Önem|İşverenler açısından ücret nedir?|Önemli bir maliyet kalemi|Gelir kaynağı|Vergi indirimi|Reklam aracı|Ücret işveren için maliyet kalemidir.
11|11|Önem|Sendikaların başarısı çoğu durumda neyle ölçülür?|Sağladıkları ücret artışlarıyla|Üye sayısıyla|Bina sayısıyla|Basın açıklamalarıyla|Sendika başarısı ücret artışıyla ölçülür.
11|12|Önem|Devlet açısından ücretle ilgili temel hedef nedir?|Kişisel gelir dağılımında adalet|Vergiyi kaldırmak|Ücretleri dondurmak|Sendikaları kapatmak|Devletin hedefi gelir dağılımında adalettir.
11|14|Sistem|Ücret sistemleri kaç grupta toplanır?|Üç|İki|Dört|Beş|Üç grup ücret sistemi vardır.
11|15|Sistem|Piyasaya dayalı ücret sistemi neden cazip görünür?|Karmaşık metodoloji gerektirmediği için|En pahalı olduğu için|Gizli olduğu için|Sendika istediği için|Bu sistem karmaşık yöntem gerektirmez gibi görünür.
11|16|Sistem|En eski ve anlaşılması en kolay ücret sistemi hangisidir?|Zaman temeline dayalı sistem|Parça başı sistem|Yetkinlik sistemi|Götürü sistem|Zaman temelli sistem en eski ve kolay olanıdır.
11|16|Sistem|Zaman temelli sistemde ücretin ölçüsü nedir?|İşte geçirilen zaman|Üretilen ürün|İşin bütünü|Yetkinlik|Bu sistemde ölçü zamandır.
11|17|Sistem|Parça başı ücret sisteminde ücretin ölçüsü nedir?|Üretilen ürün miktarı|Harcanan zaman|Kıdem|Eğitim düzeyi|Parça başında ölçü ürün miktarıdır.
11|17|Sistem|Götürü ücret sisteminde ücretin ölçüsü nedir?|Bir işin bütünü|Saat|Ürün adedi|Yaş|Götürü sistemde ölçü işin bütünüdür.
11|17|Sistem|Performansa dayalı sistemlerde hangi performans düzeyleri esas alınabilir?|Bireysel, grup ya da örgütsel|Yalnız bireysel sonuçlar ve rakiplerin bütçesi|Sadece takım çalışması, ancak bireysel ve örgütsel düzeyler hariç|Yalnız örgütsel sonuç ve kişisel kıdem|Bireysel, grup ya da örgütsel düzey esas alınabilir.|Sadece amir görüşü ve piyasa ücretleri
11|18|Sistem|İşi yapan bireye dayalı ücret sistemleri neye dayanır?|Bilgi, beceri ve yetkinliğe|Kıdem, çalışma süresi ve görev sırası|Üretim miktarı, birim maliyet ve çıktı fiyatı|Asgari ücret, dış rekabet ve sendika baremi|Bu sistemler bilgi, beceri ve yetkinliğe dayanır.|Unvan, işin göreli değeri ve örgüt hiyerarşisi
11|19|Sistem|Yetkinliğe dayalı ücret sisteminin en önemli özelliği nedir?|İşi yapan bireye odaklanması|İşin önemini artırması|Zamana bakması|Piyasaya bakması|Bu sistem bireye odaklanır.
11|20|Amaç|Aşağıdakilerden hangisi ücret yönetiminin amaçlarındandır?|Nitelikli insanları çekmek ve elde tutmak|Personeli işten çıkarmak|Sendikayla çatışmak|Yasaları atlamak|Nitelikli insanları çekmek bir amaçtır.
11|21|Amaç|Ücret yönetimiyle neyin düşürülmesi amaçlanır?|Personel devir hızının|İş tatmininin|Verimliliğin|Bağlılığın|Personel devir hızı düşürülmek istenir.
11|23|Unsur|İşler hakkında ayrıntılı ve sistematik bilgi toplama tekniğine ne denir?|İş analizi|İş değerlemesi|Toplu pazarlık|Kıdem|Bu iş analizidir.
11|23|Unsur|İşin görevlerini, sorumluluklarını ve gerekli nitelikleri yazılı olarak tanımlayan belge hangisidir?|İş tanımı|Bordro|Sözleşme|Fatura|Bu iş tanımıdır.
11|24|Unsur|İşlerin değerini bilimsel yöntemlerle belirleyen ve ücret adaletine temel olan çalışma hangisidir?|İş değerlemesi|İş analizi|Kıdem|Rotasyon|Bu iş değerlemesidir.
11|25|Unsur|Ücret düzeyi belirlenirken rakip işletmelerin ücretlerini öğrenmek için ne yapılmalıdır?|Piyasa ücret araştırması|Performans görüşmesi|Rotasyon|Oryantasyon|Piyasa ücret araştırması zorunludur.
11|25|Unsur|İş gücü arz-talep dengesinin bozulması neyi etkiler?|Ücret düzeylerini|Bina boyutunu|Logo rengini|Çalışma saatini|Bu denge ücret düzeyini değiştirir.
11|26|Unsur|Ülkemizde ücretlerin periyodik olarak düzeltilmesinin nedeni nedir?|Enflasyonun aşındırdığı satın alma gücü|Nüfus artışı|Hava koşulları|Rekabet yokluğu|Enflasyon satın alma gücünü aşındırır.
11|26|Unsur|Aynı işi yapan eski çalışanın daha fazla ücret alması hangi unsura bağlıdır?|Kıdem|Toplu pazarlık|Arz-talep|Asgari ücret|Bu kıdemin ödüllendirilmesidir.
11|27|Unsur|İşveren ile işçi sendikasının çalışma koşullarını görüştüğü sürece ne denir?|Toplu pazarlık|İş analizi|Performans değerleme|Rotasyon|Bu toplu pazarlıktır.
11|27|Unsur|Toplu pazarlıkta ele alınan konuların başında ne gelir?|Ücret|Mesai saati|Yemek menüsü|Kılık kıyafet|Pazarlığın başında ücret gelir.
11|28|Yasal|İşçinin en az düzeydeki ihtiyaçlarını cari fiyatlarla karşılamaya yeten ücrete ne denir?|Asgari ücret|Brüt ücret|Reel ücret|Giydirilmiş ücret|Bu asgari ücrettir.
11|29|Yasal|Aşağıdakilerden hangisi çalışanların haklarını düzenleyen kanun gruplarından biridir?|Sosyal güvenlik kanunları|Trafik kanunları|Vergi usul kanunu|Medeni kanun|Sosyal güvenlik kanunları bu gruplardandır.
11|30|Strateji|Ücret stratejisinin öncelikli belirleyicisi nedir?|İş amaçları|Sendika istekleri|Rakip logoları|Çalışan yaşları|İş amaçları stratejinin öncelikli belirleyicisidir.
11|32|Politika|Ücret yönetimi sistemine ilişkin yol haritasına ne denir?|Ücret politikası|Ücret bandı|Ücret geliri|Ücret düzeyi|Bu ücret politikasıdır.
11|34|Kuruluş|Ücret sisteminin kurulmasındaki ilk aşama nedir?|Ücret politikalarının ve stratejilerinin belirlenmesi|Sistemin uygulanması|Personelin bilgilendirilmesi|Ücret yapısının oluşturulması|İlk aşama politika ve stratejiyi belirlemektir.
11|36|Kuruluş|Aynı ücret sınıfındaki işlere aynı ücretin verildiği merdiven görünümlü yapı hangisidir?|Ücret basamakları|Ücret bantları|Tek tek ücretlendirme|Götürü ücret|Bu ücret basamaklarıdır.
11|37|Kuruluş|Puan aralığına karşılık gelen ücret aralığının grafikte oluşturduğu dikdörtgene ne denir?|Ücret bandı|Ücret basamağı|Ücret düzeyi|Ücret geliri|Bu dikdörtgene ücret bandı denir.
11|38|Kuruluş|Ücret sisteminde gizli olan konu nedir?|Sadece bireye özgü ücret|Sistemin işleyiş ilkeleri|Ücret politikası|Bütün ücretler|Gizli olan sadece bireye özgü ücrettir.
`;
