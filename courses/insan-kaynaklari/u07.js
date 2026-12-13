// Ünite 7 · Seçim ve Yerleştirme. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite7.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 7,
  title: 'Seçim ve Yerleştirme',
  short: 'Seçim süreci, testler, mülakat',
  color: '#5B4B8A',
  e: '🎯',
  cards: [
    { id: '7-tanim', e: '🎯', t: 'İşgören seçimi nedir?', p: 3,
      s: ['Firmanın başarısı **doğru yerde, doğru zamanda, doğru insanlara** sahip olmasına bağlıdır.',
          '**Tedarik** başvuruları sağlar. **Seçim** ise en nitelikli adayı belirler.',
          '**İşgören seçimi**, aday havuzundan en iyi uyum gösterecek kişileri belirleme sürecidir.',
          'Seçimdeki hataları sonradan düzeltmek **zordur**. Büyük para ve zaman kaybı yaratır.'],
      q: 'Aday havuzundan örgüte ve pozisyona en iyi uyum gösterecek kişileri belirleme sürecine ne denir?', a: 'İşgören seçimi',
      h: 'Tedarik havuzu doldurur, seçim en iyisini alır.' },
    { id: '7-onem', e: '🏆', t: 'Seçimin önemi', p: 5,
      s: ['Doğru işgöreni bulmak işletmeye **rekabet avantajı** sağlar.',
          'Ama bu adım **gerekli ama yeterli değildir**.',
          'Örgütün doğru yapı, sistem ve süreçlere de sahip olması gerekir.',
          'Seçimde adayın **değerleri, tutumları** ve potansiyeli de belirlenir.'],
      q: 'Doğru işgöreni bulmak rekabet avantajı açısından nasıl bir adımdır?', a: 'Gerekli ama yeterli olmayan bir adım',
      h: 'Doğru kişi şart, ama doğru sistem de şart.' },
    { id: '7-uyum', e: '🧩', t: 'Kişi-çevre uyumu', p: 8,
      s: ['**Kişi-çevre uyumu**, çalışanın değerleri ve becerileri ile çalışma ortamı arasındaki uygunluktur.',
          'Bu uyumun **üç** unsuru vardır.',
          '**Kişi-iş uyumu**: Kişinin bilgi ve becerisi işin gerekleriyle uyumlu olmalıdır.',
          '**Kişi-grup uyumu**: Kişi takım arkadaşlarıyla etkileşim kurabilmelidir.',
          '**Kişi-örgüt uyumu**: Esnek ve **örgütsel bağlılığı** olan çalışanları kazanmaktır.'],
      q: 'Kişi-çevre uyumunun üç unsuru nelerdir?', a: 'Kişi-iş, kişi-grup ve kişi-örgüt uyumu',
      h: 'İşe uy, ekibe uy, şirkete uy.' },
    { id: '7-faktor', e: '⚙️', t: 'Seçimi etkileyen faktörler', p: 10,
      s: ['Seçim işlevini **altı** faktör etkiler.',
          'Herkesçe kabul görmüş **tek bir** seçim yöntemi yoktur.',
          'Aşama sayısı örgütün **çapına**, işin düzeyine ve türüne göre değişir.'],
      x: ['1. Yasal düzenlemeler', '2. Karar alma hızı', '3. Örgütsel hiyerarşi', '4. Aday havuzu', '5. Örgütün türü', '6. Deneme dönemi'],
      q: 'Aşağıdakilerden hangisi işgören seçimini etkileyen faktörlerden biridir?', a: 'Karar alma hızı',
      h: 'Yasa, hız, hiyerarşi, havuz, tür, deneme.' },
    { id: '7-surec', e: '🪜', t: 'Seçim sürecinin aşamaları', p: 13,
      s: ['Seçim süreci adaylar hakkında **anlamlı bilgi** toplamayı amaçlar.',
          'Bu bilgiler **iş şartnamesindeki** gereklerle karşılaştırılır.',
          'Süreç **on** aşamadan oluşur.'],
      x: ['1. Başvuruların kabulü', '2. Ön görüşme', '3. Başvuru formu', '4. İşe giriş testleri', '5. Görüşme', '6. Sosyal medya, geçmişin araştırılması', '7. Ön seçim', '8. İlk amirin onayı', '9. Sağlık muayenesi', '10. Son seçim ve yerleştirme'],
      q: 'İşgören seçim sürecinin ilk aşaması hangisidir?', a: 'Başvuruların kabulü',
      h: 'Başvuru ile başlar, yerleştirme ile biter.' },
    { id: '7-test', e: '📝', t: 'Psikolojik testler', p: 14,
      s: ['**I. Dünya Savaşı**’nda ABD ordusu için **Army Alpha** adlı kısa bir zekâ testi hazırlandı.',
          'Testlerin en yaygın kullanım alanı **işgören seçimidir**.',
          'Testler iş görüşmesine göre **daha nesneldir**.',
          'Testler terfi, mesleğe yöneltme ve **eğitim ihtiyacını** belirlemede de kullanılır.'],
      x: ['İyi bir testin özellikleri:', 'İş analiziyle bağlantı', 'Standardizasyon, **güvenilirlik**, **geçerlilik**', 'Homojenlik, kullanım ve yorum'],
      q: 'I. Dünya Savaşı’nda ABD ordusu için hazırlanan zekâ testinin adı nedir?', a: 'Army Alpha',
      h: 'Test = mülakattan daha nesnel bir ölçü.' },
    { id: '7-testturu', e: '🧪', t: 'Test türleri', p: 19,
      s: ['**Zekâ testleri**: İdrak, mantık, algılama hızı gibi zihinsel yetenekleri ölçer.',
          '**Yetenek testleri**: Bir işi öğrenme kapasitesini ve **gelecekteki** başarıyı ölçer.',
          '**Başarı testleri**: Adayın şu anki bilgi ve beceri düzeyini ölçer.',
          '**İlgi testleri**: Adayın hobilerini, zevklerini ve tercihlerini ortaya çıkarır.'],
      x: ['Başarı testlerinin diğer adları: yetkinlik, iş bilgisi, iş ustalığı, meslek testleri', 'Yetenek testi örneği: mekanik, müzik, motor koordinasyon, ses tonu ayırma'],
      q: 'Adayın şu anda sahip olduğu bilgi ve beceri düzeyini ölçen test hangisidir?', a: 'Başarı testi',
      h: 'Yetenek = ne öğrenebilirsin. Başarı = şu an ne biliyorsun.' },
    { id: '7-testturu2', e: '💻', t: 'Diğer testler', p: 21,
      s: ['**Simülasyonlar**: Adaydan temsilî bir işin görevlerini yapması istenir.',
          'Simülasyonlar **bilgisayarla** da yapılabilir.',
          '**Kişilik testleri**: Doğru sonuç için adayın **içten** yanıt vermesi gerekir.',
          '**Uyuşturucu ve alkol testi**: Adayın bu alışkanlıkları olup olmadığını belirler.',
          '**Genetik testler**: Bir hastalığa sahip olma **eğilimini** tahmin eder.'],
      x: ['Simülasyon: taklit testi'],
      q: 'Adaydan temsilî bir işin görevlerini yapmasını isteyen test türü hangisidir?', a: 'Simülasyon, yani taklit testi',
      h: 'Simülasyon = işin provası.' },
    { id: '7-mulakat', e: '🗣️', t: 'İş görüşmesi, yani mülakat', p: 23,
      s: ['**İş görüşmesi**, görüşmeci ile aday arasında amaca yönelik bir konuşmadır.',
          'Temel düşünce: Adayın **geçmişteki davranışı** geleceğini tahmin etmede yol gösterir.'],
      x: ['Görüşmenin üç amacı:', '1. Adayın uygun olup olmadığını anlamak için **bilgi almak**', '2. Adaya örgüt ve iş hakkında **bilgi vermek**', '3. Firmaya karşı **iyi niyet** yaratmak'],
      q: 'İş görüşmesinde adayın geçmişi neden araştırılır?', a: 'Geçmişteki davranış geleceği tahmin etmede yol gösterici olduğu için',
      h: 'Geçmiş, geleceğe ışık tutar.' },
    { id: '7-gsurec', e: '🔄', t: 'İş görüşmesi süreci', p: 26,
      s: ['**Hazırlık**: Görüşmenin amaçları ve yöntemi belirlenir.',
          'Belirlenen gün ve saatte sonradan **değişiklik yapılmamalıdır**.',
          '**Yürütme**: Görüşmeci önce **güven** duygusu oluşturur.',
          '**Sona erdirme**: Görüşmeci bitişi gösteren **açık bir işaret** kullanır.',
          '**Değerlendirme**: Aday çıkınca, izlenimler tazeyken **hemen** yapılır.'],
      x: ['Görüşmenin ilkeleri: adayın motivasyonu, iletişim engelleri, görüşmecinin önyargısı, görüşmecinin bilgi ve becerisi'],
      q: 'Görüşme sonrası değerlendirme ne zaman yapılmalıdır?', a: 'Aday çıktıktan hemen sonra, izlenimler tazeyken',
      h: 'Hazırla, yürüt, bitir, hemen değerlendir.' },
    { id: '7-gyontem', e: '🎙️', t: 'İş görüşmesi yöntemleri', p: 32,
      s: ['**Kalıplı görüşme**: **Standart** sorular kullanılır. Adaylar nesnel karşılaştırılır.',
          '**Dolaylı görüşme**: Hazırlık yapılmadan **açık uçlu** sorular sorulur.',
          '**Grup görüşmesi**: Birkaç aday **aynı anda** görüşülür. Zaman kazandırır.',
          '**Kurul görüşmesi**: Birden fazla firma temsilcisi adaylarla görüşür.',
          '**Baskılı görüşme**: Bilinçli olarak **gerilimli** bir ortam yaratılır.'],
      x: ['Baskılı görüşmede görüşmeci ansızın saldırgan olur.', 'Amaç adayın stres altındaki tepkisini görmektir.'],
      q: 'Adayın gerilim durumlarına nasıl tepki vereceğini görmek için yapılan görüşme hangisidir?', a: 'Baskılı görüşme',
      h: 'Kalıplı = standart soru. Baskılı = stres testi.' },
    { id: '7-elektronik', e: '🌐', t: 'Elektronik seçim ve değerlendirme merkezi', p: 35,
      s: ['**E-işgören seçiminde** aşamalar internet üzerinden yapılır.',
          'Amaç **maliyeti** en aza indirmektir.',
          '**Değerlendirme merkezleri**, fiili işe benzer faaliyetlerle adayın **potansiyelini** belirler.',
          'Görüşme, test, simülasyon, **oyun** ve gözlem birlikte kullanılır.',
          'Genellikle **1-5 günlük** bir dönem boyunca çok sayıda değerleyici çalışır.'],
      q: 'Değerlendirme merkezi yöntemi genellikle kaç günlük bir dönemi kapsar?', a: '1-5 gün',
      h: 'Değerlendirme merkezi = birkaç günlük iş provası.' },
    { id: '7-referans', e: '📞', t: 'Geçmişin araştırılması ve ön seçim', p: 40,
      s: ['Bazı adaylar sabırsızlıktan bilgileri **çarpıtabilir** ya da asılsız bilgi verebilir.',
          'Bu yüzden **referans kontrolü** yapılır.',
          'Ön seçim kararı **İK birimine** aittir.',
          'Ama İK birimi önce adayı yönetecek **ilk amirin onayını** almak zorundadır.'],
      x: ['Bilgi alınan kişiler:', 'Önceki işverenler', 'Mezun olduğu okulun yönetimi ve öğretmenleri', 'Adayı tanıyan diğer kişiler'],
      q: 'İK biriminin ön seçim kararı verebilmesi için kimin onayı şarttır?', a: 'Adayı doğrudan yönetecek ilk amirin',
      h: 'Referans kontrol, ilk amir onaylar.' },
    { id: '7-saglik', e: '🩺', t: 'Sağlık muayenesi', p: 43,
      s: ['Bedensel muayene **masraflıdır**. Bu yüzden son aşamalardan biridir.',
          'Adayın işe **uygunluğu** değerlendirilir.',
          'İleride kaza olursa **tazminat** isteğine karşı başlangıç sağlık durumu belgelenir.',
          '**Bulaşıcı hastalık** taşıyanların istihdamı önlenir.'],
      q: 'Bedensel muayene neden seçim sürecinin son aşamalarından biridir?', a: 'Masraflı olduğu ve işe almadan hemen önce yapıldığı için',
      h: 'Pahalı olduğu için en sona saklanır.' },
    { id: '7-karar', e: '✅', t: 'Son karar ve yerleştirme', p: 45,
      s: ['Genel uygulama: İK departmanı **veto hakkıyla** karar verir. **Firma başkanı** son onayı verir.',
          'Bazen İK ile adayın çalışacağı bölüm **ortak karar** verir.',
          '**İşe yerleştirme**, yeni çalışanın örgüte sunulmasıyla ilgilidir.',
          'Bu aşamada yönlendirme ve **iş başında eğitim** başlar.',
          'Amir, seçim **dosyasını** inceleyerek işe alıştırma programını yürütür.'],
      q: 'Genel uygulamada işe alma kararında nihai onayı kim verir?', a: 'Firma başkanı',
      h: 'İK karar verir, başkan onaylar, amir yerleştirir.' }
  ],
  pairs: [
    ['Army Alpha', 'İlk zekâ testi'], ['Başarı testi', 'Şu anki bilgi'], ['Yetenek testi', 'Öğrenme kapasitesi'], ['Simülasyon', 'Taklit testi'],
    ['Kalıplı görüşme', 'Standart sorular'], ['Baskılı görüşme', 'Gerilimli ortam'], ['Grup görüşmesi', 'Birkaç aday aynı anda'], ['Değerlendirme merkezi', '1-5 gün'],
    ['Kişi-örgüt uyumu', 'Örgütsel bağlılık']
  ]
};

export const rows = `
7|3|Tanım|Bir firmanın başarısı neye bağlıdır?|Doğru yerde, doğru zamanda, doğru insanlara sahip olmasına|Fiziksel yatırımların kısa sürede ve tek bir yerde toplanmasına|Pazarın en yüksek ücretlerini herkese aynı anda sunmasına|Personel sayısını görev ihtiyacından bağımsız sürekli artırmasına|Başarı doğru yerde, doğru zamanda doğru insanlara bağlıdır.|Bütün işlerde aynı yetkinliğe sahip insanları görevlendirmesine
7|4|Tanım|Başvuran adaylar arasından en nitelikli olanı belirlemeyi öngören süreç hangisidir?|Seçim süreci|Tedarik süreci|Ücretlendirme|Emeklilik|Seçim süreci en nitelikli adayı belirler.
7|5|Önem|Seçimde yapılan hataların sonucu nedir?|Sonradan düzeltilmesi güçtür ve para ile zaman kaybı yaratır|Hiçbir sonucu yoktur|Kolayca düzeltilir|Kâr getirir|Hataları düzeltmek güçtür ve büyük kayıp yaratır.
7|6|Önem|Doğru işgöreni bulmak rekabet avantajı açısından nasıldır?|Gerekli ama yeterli değildir|Tek başına yeterlidir|Gereksizdir|Zararlıdır|Doğru işgören bulmak gerekli ama yeterli değildir.
7|8|Uyum|Kişi-çevre uyumunun kaç unsuru vardır?|Üç|İki|Dört|Beş|Kişi-iş, kişi-grup ve kişi-örgüt olmak üzere üç unsur vardır.
7|9|Uyum|Kişinin bilgi ve becerisinin işin gerektirdiği özelliklerle uyumlu olmasına ne denir?|Kişi-iş uyumu|Kişi-grup uyumu|Kişi-örgüt uyumu|Kişi-aile uyumu|Bu, kişi-iş uyumudur.
7|9|Uyum|Esnekliğe ve örgütsel bağlılığa sahip çalışanları kazanmak hangi uyumdur?|Kişi-örgüt uyumu|Kişi-iş uyumu|Kişi-grup uyumu|Kişi-çevre uyumu|Bu, kişi-örgüt uyumudur.
7|10|Faktör|Aşağıdakilerden hangisi işgören seçim işlevini etkileyen faktörlerden biridir?|Deneme dönemi|Ofis rengi|Logo|Kahve makinesi|Deneme dönemi seçimi etkileyen faktörlerdendir.
7|12|Süreç|Tüm işletmelerce genel kabul görmüş bir seçim yöntemi var mıdır?|Hayır, yoktur|Evet, tek bir yöntem vardır|Sadece kamuda vardır|Yasayla belirlenmiştir|Genel kabul görmüş bir seçim yöntemi ve süreci yoktur.
7|13|Süreç|İşgören seçim sürecinin son aşaması hangisidir?|Son seçim, işe alma kararı ve yerleştirme|Başvuruların kabulü|Ön görüşme|İşe giriş testleri|Son aşama son seçim ve yerleştirmedir.
7|14|Test|I. Dünya Savaşı’nda ABD ordusu için oluşturulan kısa zekâ testi hangisidir?|Army Alpha|IQ Beta|Stanford|Rorschach|Bu test Army Alpha’dır.
7|14|Test|Psikolojik testlerin en yaygın kullanım alanı nedir?|İşgören seçimi|Ücret belirleme|Muhasebe|Pazarlama|Testlerin en yaygın kullanım alanı işgören seçimidir.
7|14|Test|Psikolojik testler iş görüşmesine göre nasıldır?|Daha nesneldir|Daha önyargılıdır|Daha az güvenilirdir|Hiç kullanılmaz|Testler iş görüşmesine göre daha nesneldir.
7|16|Test|Aşağıdakilerden hangisi psikolojik testlerin seçim dışındaki kullanım amaçlarındandır?|Eğitim ihtiyaçlarını belirlemek|Maaş ödemek|Vergi hesaplamak|Reklam yapmak|Testler eğitim ihtiyacını belirlemede de kullanılır.
7|18|Test|Aşağıdakilerden hangisi testlerde bulunması gereken özelliklerden biridir?|Geçerlilik|Pahalılık|Uzunluk|Gizlilik|Testlerin geçerli olması gerekir.
7|19|Tür|İdrak, mantık ve algılama hızını ölçen test hangisidir?|Zekâ testi|İlgi testi|Başarı testi|Kişilik testi|Zihinsel yetenekleri zekâ testleri ölçer.
7|19|Tür|Bir işi öğrenme kapasitesini ve gelecekteki başarıyı ölçen test hangisidir?|Yetenek testi|Başarı testi|İlgi testi|Alkol testi|Bu test yetenek testidir.
7|20|Tür|Adayın sahip olduğu bilgi ve beceri düzeyini ölçen test hangisidir?|Başarı testi|Yetenek testi|Zekâ testi|Genetik test|Bu, başarı testidir.
7|20|Tür|Adayın hobilerini ve zevklerini ortaya çıkaran test hangisidir?|İlgi testi|Başarı testi|Zekâ testi|Yetenek testi|Hobileri ve tercihleri ilgi testleri ortaya çıkarır.
7|21|Tür|Adaydan temsilî bir işin görevlerini yapmasını isteyen test hangisidir?|Simülasyon|İlgi testi|Genetik test|Zekâ testi|Bu test simülasyondur.
7|21|Tür|Kişilik testlerinde doğru sonuç almak için ne önemlidir?|Adayın içten yanıt vermesi|Testin kısa olması|Adayın genç olması|Testin pahalı olması|Kişinin doğru ve içten yanıt vermesi önemlidir.
7|22|Tür|Bir hastalığa sahip olma eğilimini tahmin eden test hangisidir?|Genetik test|Başarı testi|İlgi testi|Zekâ testi|Gen testleri hastalık eğilimini tahmin eder.
7|23|Mülakat|Görüşmeci ile aday arasında bilgi alışverişinin sağlandığı amaca yönelik konuşmaya ne denir?|İş görüşmesi|Simülasyon|Referans kontrolü|Sağlık muayenesi|Bu konuşma iş görüşmesidir.
7|24|Mülakat|Aşağıdakilerden hangisi seçim görüşmesinin amaçlarından biridir?|Firmaya karşı iyi niyet yaratmak|Adayı korkutmak|Maaşı düşürmek|Rakibi öğrenmek|Amaçlardan biri firmaya karşı iyi niyet yaratmaktır.
7|27|Süreç|Görüşmenin günü ve saati bildirildikten sonra ne yapılmamalıdır?|Değişiklik yapılmamalıdır|Hatırlatma yapılmamalıdır|Aday karşılanmamalıdır|Soru sorulmamalıdır|Belirlenen gün ve saatte sonradan değişiklik yapılmamalıdır.
7|28|Süreç|Görüşmeci görüşmenin başında ne oluşturmalıdır?|Güven ve itimat duygusu|Korku|Gerilim|Sessizlik|Görüşmeci önce güven duygusu oluşturmalıdır.
7|30|Süreç|Görüşme sonrası değerlendirme ne zaman yapılmalıdır?|Aday çıkınca hemen|Bir ay sonra|Yıl sonunda|Hiçbir zaman|İzlenimler tazeyken hemen değerlendirilmelidir.
7|31|İlke|Aşağıdakilerden hangisi iş görüşmesinin ilkelerinden biridir?|Geçmiş geleceğe ışık tutar|Görüşmeci her zaman haklıdır|Aday konuşmamalıdır|Süre sınırsızdır|Geçmiş geleceğe ışık tutar bir ilkedir.
7|32|Yöntem|Standart soruların kullanıldığı ve adayların nesnel karşılaştırıldığı görüşme hangisidir?|Kalıplı görüşme|Dolaylı görüşme|Baskılı görüşme|Grup görüşmesi|Bu, kalıplı görüşmedir.
7|33|Yöntem|Hazırlık yapmadan açık uçlu sorularla bilgi alınan görüşme hangisidir?|Dolaylı görüşme|Kalıplı görüşme|Kurul görüşmesi|Baskılı görüşme|Bu, dolaylı görüşmedir.
7|33|Yöntem|Bir ya da daha fazla görüşmecinin birkaç adayla aynı anda görüştüğü yöntem hangisidir?|Grup görüşmesi|Kurul görüşmesi|Kalıplı görüşme|Dolaylı görüşme|Bu, grup görüşmesidir.
7|34|Yöntem|Birden fazla firma temsilcisinin adaylarla tek tek görüştüğü yöntem hangisidir?|Kurul görüşmesi|Grup görüşmesi|Dolaylı görüşme|Baskılı görüşme|Bu, kurul ya da komisyon görüşmesidir.
7|34|Yöntem|Görüşmecinin ansızın saldırganlaşıp adayı savunmaya ittiği yöntem hangisidir?|Baskılı görüşme|Kalıplı görüşme|Grup görüşmesi|Dolaylı görüşme|Bu, baskılı görüşmedir.
7|35|Elektronik|Elektronik işgören seçiminin amacı nedir?|Maliyetleri en aza indirmek|Maliyeti artırmak|Adayları azaltmak|Mülakatı kaldırmak|Amaç maliyetleri en aza indirmektir.
7|38|Merkez|Fiili işe benzer faaliyetlerle adayların potansiyelini belirleyen teknik hangisidir?|Değerlendirme merkezleri|Referans kontrolü|Sağlık muayenesi|İlan|Bu teknik değerlendirme merkezleridir.
7|39|Merkez|Değerlendirme merkezleri genellikle kaç günlük bir dönemi kapsar?|1-5 gün|1 saat|1 ay|1 yıl|Genellikle 1-5 günlük dönem boyunca kullanılır.
7|40|Referans|Adayın verdiği bilgilerin doğruluğunu araştırmaya ne denir?|Referans kontrolü|Simülasyon|Kalıplı görüşme|Yerleştirme|Bu, geçmişin araştırılması yani referans kontrolüdür.
7|42|Ön seçim|Ön seçim kararı hangi birime aittir?|İnsan kaynakları birimine|Muhasebeye|Pazarlamaya|Hukuk birimine|Ön seçim kararı İK birimine aittir.
7|42|Ön seçim|İK biriminin ön seçim için onayını alması gereken kişi kimdir?|Adayı yönetecek ilk amir|Rakip firma|Sendika başkanı|Adayın ailesi|İlk amirin onayı şarttır.
7|43|Sağlık|Bedensel muayene neden seçim sürecinin son aşamalarındandır?|Masraflı olduğu için|Gereksiz olduğu için|Kolay olduğu için|Yasak olduğu için|Masraflı olduğu ve işe almadan hemen önce yapıldığı için son aşamalardandır.
7|44|Sağlık|Aşağıdakilerden hangisi istihdam öncesi muayenenin amaçlarından biridir?|Bulaşıcı hastalık taşıyanların istihdamını önlemek|Maaşı belirlemek|Terfi vermek|Reklam yapmak|Amaçlardan biri bulaşıcı hastalık taşıyanların istihdamını önlemektir.
7|45|Karar|Genel uygulamada işe alma kararına nihai onayı kim verir?|Firma başkanı|Sendika|Aday|Rakip firma|Nihai onay firma başkanınındır.
7|46|Yerleştirme|İşe yerleştirme aşamasında ne başlar?|Yönlendirme ve iş başında eğitim|Emeklilik|İşten çıkarma|Ücret kesintisi|Bu aşamada yönlendirme ve iş başında eğitim başlar.
`;
