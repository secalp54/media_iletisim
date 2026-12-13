// Ünite 10 · Performans Değerlendirmesi. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite10.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Performans Değerlendirmesi',
  short: 'Performans süreci, kriterler ve yöntemler',
  color: '#5B4B8A',
  e: '📊',
  cards: [
    { id: '10-performans', e: '📈', t: 'Performans nedir?', p: 3,
      s: ['**Performans**, çalışanın istenen zamanda verilen görevleri **yerine getirme ölçüsüdür**.',
          'Yöneticinin çalışanı sadece gözlemlemesi adil karar için **yeterli değildir**.',
          'İşletmelerde **biçimsel ve sistematik** değerlendirme sistemlerine ihtiyaç vardır.',
          'Rekabet üstünlüğü **insan kaynaklarının gelişimine** bağlıdır.'],
      q: 'Bir çalışanın istenen zamanda verilen görevleri yerine getirme ölçüsüne ne denir?', a: 'Performans',
      h: 'Performans = işi zamanında ve istenen düzeyde yapmak.' },
    { id: '10-yonetim', e: '🗂️', t: 'Performans yönetimi ve değerleme', p: 3,
      s: ['**Performans yönetimi**, hedef koyma, izleme, ölçme ve geliştirmeyi içeren **geniş** bir süreçtir.',
          '**Performans değerleme**, çalışanın başarısının ve gelişme yeteneğinin **sistematik** değerlemesidir.',
          'Performans değerleme, performans yönetiminin **bir parçasıdır**.',
          'Değerleme performans yönetiminin **en önemli aşamasıdır**.'],
      q: 'Performans değerleme ile performans yönetimi arasındaki ilişki nedir?', a: 'Performans değerleme, performans yönetiminin bir parçasıdır',
      h: 'Yönetim büyük çatı, değerleme onun bir odası.' },
    { id: '10-tarih', e: '📜', t: 'Performans değerlemenin tarihi', p: 5,
      s: ['İlk örneği **Robert Owen** **1800’lerin başında** kullandı.',
          'Owen, İskoçya’nın **New Lanark** şehrinde bir pamuk tesisi işletiyordu.',
          'Yöntem önce **askerî ve kamu** kurumlarında yaygınlaştı.',
          'Türkiye’de ilk kez **1948**’de **Karabük Demir Çelik** fabrikalarında uygulandı.',
          '**Taylor**’un iş ölçümü çalışmaları değerlemenin **bilimsel** kullanımını sağladı.'],
      x: ['Türkiye’de sonraki uygulamalar:', 'Sümerbank ve Devlet Demir Yolları', '1960’tan itibaren bazı özel sektör kuruluşları'],
      q: 'Türkiye’de performans değerleme ilk kez nerede uygulandı?', a: '1948’de Karabük Demir Çelik fabrikalarında',
      h: 'Owen 1800’ler, Karabük 1948.' },
    { id: '10-amac', e: '🎯', t: 'Performans yönetiminin amaçları', p: 6,
      s: ['Performans değerlemesinin **iki** temel amacı vardır.',
          'Birincisi **performansı geliştirmektir**.',
          'İkincisi sonuçlara göre **idari kararlar** vermektir.',
          'Değerleme yoksa çalışkan çalışanın **morali bozulur**.',
          'Performans görüşmeleri genelde **yılda iki kez** yapılır.'],
      x: ['Diğer amaçlar:', 'Ücret standartlarını saptamak', 'Başarıyı ödüllendirmek, terfiyi belirlemek', 'Eğitim ihtiyacını saptamak', 'Yönetici ile çalışan iletişimini artırmak'],
      q: 'Performans değerlemesinin iki temel amacı nedir?', a: 'Performansı geliştirmek ve idari kararlar vermek',
      h: 'Geliştir ve karar ver.' },
    { id: '10-surec', e: '🔄', t: 'Performans değerleme süreci', p: 10,
      s: ['Süreç genellikle **bir yıllık** bir çember hâlinde gerçekleşir.',
          'Süreç **altı** aşamadan oluşur.',
          'Değerlemede **İK yöneticilerine** büyük görev düşer.'],
      x: ['1. Kriterleri ve sıklığı belirlemek', '2. Standartları belirlemek', '3. Değerleyicileri belirlemek', '4. Değerleyicileri eğitmek', '5. Yöntemi belirlemek', '6. Sonuçları personele iletmek'],
      q: 'Performans değerleme süreci genellikle hangi periyodu kapsar?', a: 'Bir yıllık periyodu',
      h: 'Kriter, standart, kişi, eğitim, yöntem, geri bildirim.' },
    { id: '10-hata', e: '⚠️', t: 'Sık yapılan değerleme hataları', p: 8,
      s: ['**Aşırı hoşgörü**: Herkese yüksek puan vermek. İngilizcede **leniency** denir.',
          '**Katılık**: Herkese düşük puan vermek. İngilizcede strictness denir.',
          '**Hale etkisi**: Tek bir özellikten etkilenip **her şeyi** ona göre puanlamak.',
          '**Merkezi eğilim**: Herkese **orta** puan vermek.',
          '**Yakın zaman etkisi**: Sadece **son olaylara** göre değerlendirmek.'],
      q: 'Değerleyicinin sadece son olaylara göre puan vermesi hangi hatadır?', a: 'Yakın zaman etkisi',
      h: 'Hoşgörü, katılık, hale, orta, son olay.' },
    { id: '10-kriter', e: '📐', t: 'Performans kriterleri', p: 12,
      s: ['Ölçülen şey örgütün **misyonu ve stratejik amaçlarıyla** ilgili olmalıdır.',
          'Kriterler belirlenirken **personelin katılımı** sağlanmalıdır.',
          'Kriterler **gözlemlenebilir** ve objektif ölçülebilir olmalıdır.',
          'Kriterler birbiriyle **çakışmamalıdır**.',
          'Kriter “Performansın **en önemli unsuru** nedir?” sorusuna yanıt verir.'],
      x: ['Dört kriter türü:', 'Kişilik özellikleri: dürüstlük, nezaket', 'Davranışlar: inisiyatif, takım ruhu', 'Yetkinlikler: liderlik, sorun çözme', 'Çıktılar: satış miktarı, müşteri sayısı'],
      q: 'Satış miktarı hangi tür performans kriteridir?', a: 'Çıktılara dayalı kriter',
      h: 'Kişilik, davranış, yetkinlik, çıktı.' },
    { id: '10-siklik', e: '📅', t: 'Değerleme sıklığı', p: 14,
      s: ['Değerleme **uzun ve zahmetli** olduğu için çok sık yapılmaz.',
          'Sık yapmak **zaman kaybına** ve maliyet artışına yol açar.',
          'Çok uzun ara vermek de **sorun** yaratır.',
          'En uygun periyot **altı ay** ya da **bir yıldır**.'],
      q: 'Uygulamada kabul gören en uygun değerleme periyodu nedir?', a: 'Altı aylık ya da bir yıllık',
      h: 'Ne çok sık, ne çok seyrek: altı ay ya da bir yıl.' },
    { id: '10-smart', e: '✅', t: 'SMART standartlar', p: 15,
      s: ['Standart, kişinin başarısını ölçen **ölçüttür**.',
          'Standardın altında kalmak **yetersiz** başarıyı gösterir.',
          'Önce **iş analizi** yapılmalı ve görev tanımları çıkarılmalıdır.',
          'Performans standartları **SMART** özelliklere sahip olmalıdır.'],
      x: ['S: Specific, yani belirli ve somut', 'M: Measurable, yani ölçülebilir', 'A: Achievable, yani ulaşılabilir', 'R: Reasonable, yani gerçekleşebilir', 'T: Time-Bound, yani zaman sınırlı'],
      q: 'SMART kısaltmasındaki M harfi neyi ifade eder?', a: 'Measurable, yani ölçülebilir',
      h: 'Belirli, ölçülebilir, ulaşılabilir, gerçekçi, süreli.' },
    { id: '10-kim', e: '👥', t: 'Değerlemeyi kim yapar?', p: 16,
      s: ['Değerleyici çalışanın **işini bilmeli** ve örgütü tanımalıdır.',
          'Değerleyici **önyargısız** ve objektif olmalıdır.',
          'Değerleme farklı kişiler tarafından yapılabilir.'],
      x: ['İlk amir', 'Kişinin kendisi', 'İş arkadaşları ve astlar', 'Müşteriler', 'Danışmanlar ve uzmanlar'],
      q: 'Değerleme yapacak kişide hangi özellik bulunmalıdır?', a: 'Önyargıdan uzak ve objektif olmak',
      h: 'Değerlendiren de işi bilmeli.' },
    { id: '10-karsilastirma', e: '🔢', t: 'Karşılaştırmaya dayalı yöntemler', p: 18,
      s: ['**Sıralama yöntemi**: Personel **en iyiden en kötüye** sıralanır.',
          '**Alternatif sıralama**: En iyi başa, en kötü sona yazılır ve ortaya doğru ilerlenir.',
          '**İkili karşılaştırma**: Her personel diğeriyle **tek tek** karşılaştırılır.',
          '**Zorunlu dağılım**: Sadece belli bir **yüzde** belli kategoriye girebilir.'],
      q: 'Her personelin tek tek diğerleriyle karşılaştırıldığı yöntem hangisidir?', a: 'İkili karşılaştırma',
      h: 'Sırala, eşleştir, yüzdeye böl.' },
    { id: '10-yontem', e: '🧰', t: 'Diğer değerleme yöntemleri', p: 19,
      s: ['**Kritik olay yöntemi**: Amir iş sırasındaki **başarı ve başarısızlıkları** kaydeder.',
          '**Kontrol listesi**: Hazır bir değerleme listesi kontrol edilir.',
          '**Amaçlara göre yönetim**: Kişilik değil, **amaçlara ulaşma** derecesi değerlenir.',
          '**Psikolojik değerleme**: Endüstriyel psikologlar personelin **potansiyelini** araştırır.',
          '**Direkt indeks**: Standartları yönetici ya da yönetici ile ast **birlikte** belirler.'],
      q: 'Amirin iş sırasındaki başarı ve başarısızlıkları kaydettiği yöntem hangisidir?', a: 'Kritik olay yöntemi',
      h: 'Olayı kaydet, listeyi işaretle, amaca bak.' },
    { id: '10-gorusme', e: '🗣️', t: 'Değerleme görüşmesi', p: 21,
      s: ['Görüşmenin amacı yetersizliği göstermek değil, **gelişimi sağlamaktır**.',
          'Çalışanın **zayıf ve güçlü** yanları tartışılır.',
          'Çalışana **duygularını ifade** etme şansı verilir.',
          'Görüşme gelecekteki **ücret ve terfi** kararlarına temel oluşturur.'],
      q: 'Değerleme görüşmesinin temel amacı nedir?', a: 'Değerlenen kişinin gelişimini sağlamak',
      h: 'Görüşme = suçlama değil, gelişme.' },
    { id: '10-cikti', e: '📤', t: 'Değerleme sonuçları nerede kullanılır?', p: 22,
      s: ['Süreç sonuçların **iletilmesi** ve İK işlevlerinde kullanılmasıyla tamamlanır.',
          '**Ücret yönetimi**: Ücret artışları bu sonuçlara göre belirlenir.',
          '**Eğitim ihtiyacı**: Yetersiz olunan alanlar eğitim konusu olur.',
          'Verimsiz çalışan **başka bir işe** kaydırılabilir.',
          'Sonuçlar **sözleşme yenileme** ya da işten çıkarma kararında da kullanılır.'],
      x: ['Diğer kullanım alanları:', 'Stratejik planlama', 'Rotasyon, iş genişletme, iş zenginleştirme', 'Kariyer yönetimi'],
      q: 'Değerleme sonuçlarında yetersiz olunan alanlar neye dönüşür?', a: 'Eğitim gereksinimine',
      h: 'Sonuç = ücret, eğitim, kariyer kararı.' }
  ],
  timeline: [
    [1805, '1800’lerin başı', 'Robert Owen New Lanark’ta ilk liyakat değerlemesini yaptı'],
    [1890, '1800’lerin sonu', 'Fiziksel ve zihinsel özellikler ölçülmeye başlandı'],
    [1900, '1900’ler', 'Özel sektör de performans değerlemeyi kullanmaya başladı'],
    [1948, '1948', 'Türkiye’de ilk uygulama Karabük Demir Çelik’te'],
    [1960, '1960', 'Türkiye’de bazı özel sektör kuruluşlarına yayıldı']
  ],
  pairs: [
    ['Robert Owen', 'İlk liyakat değerlemesi'], ['Karabük', '1948'], ['Taylor', 'İş ölçümü'], ['Leniency', 'Aşırı hoşgörü'],
    ['Hale etkisi', 'Tek özellikten etkilenmek'], ['Merkezi eğilim', 'Herkese orta puan'], ['SMART', 'Standart özellikleri'], ['Kritik olay', 'Başarı ve başarısızlık kaydı'],
    ['Zorunlu dağılım', 'Belli yüzdeler'], ['Amaçlara göre yönetim', 'Sonuca bakar']
  ]
};

export const rows = `
10|2|Giriş|Örgütlerin rekabet üstünlüğü neye bağlıdır?|İnsan kaynaklarının gelişimine|Bina sayısına|Logo tasarımına|Reklam bütçesine|Rekabet üstünlüğü insan kaynaklarının gelişimine bağlıdır.
10|3|Tanım|Bir çalışanın istenen zamanda verilen görevleri yerine getirme ölçüsüne ne denir?|Performans|Kariyer|Ücret|Motivasyon|Bu performanstır.
10|3|Tanım|Hedef koyma, izleme, ölçme, ücret ve kariyer yönetimini içeren geniş süreç hangisidir?|Performans yönetimi|Performans değerleme|Seçim|Tedarik|Bu geniş süreç performans yönetimidir.
10|4|Tanım|Personelin işindeki başarısının ve gelişme yeteneğinin sistematik değerlemesine ne denir?|Performans değerleme|İş analizi|Kariyer planlama|Oryantasyon|Bu performans değerlemedir.
10|4|Tanım|Performans değerleme ile performans yönetimi arasındaki ilişki nedir?|Değerleme yönetimin bir parçasıdır|Yönetim değerlemenin parçasıdır|İkisi ilgisizdir|İkisi aynı şeydir|Performans değerleme, performans yönetiminin bir parçasıdır.
10|5|Tarih|Ticari işletmelerde liyakata dayalı performans değerlemesinin ilk örneğini kim kullandı?|Robert Owen|Frederick Taylor|Henri Fayol|Max Weber|İlk örnek Robert Owen’a aittir.
10|5|Tarih|Robert Owen hangi şehirde pamuk işleme tesisi işletiyordu?|New Lanark|Londra|Manchester|Paris|Owen New Lanark’ta faaliyet gösteriyordu.
10|5|Tarih|Performans değerleme önce hangi kurumlarda sıklıkla kullanıldı?|Askerî ve kamu kurumlarında|Ticari bankalarda ve sigorta şirketlerinde|Özel okullarda ve kolejlerde|Üniversite hastanelerinde ve özel kliniklerde|Önce askerî ve kamu kurumlarında kullanıldı.|Sendikalar ve meslek odalarında
10|6|Tarih|Türkiye’de performans değerleme ilk kez hangi yıl uygulandı?|1948|1923|1960|1980|İlk uygulama 1948’dedir.
10|6|Tarih|Türkiye’de ilk performans değerlemesi nerede uygulandı?|Karabük Demir Çelik fabrikalarında|Sümerbank’ta|DDY’de|Bir özel bankada|İlk uygulama Karabük Demir Çelik’tedir.
10|6|Tarih|Türkiye’de özel sektör kuruluşlarında performans değerleme hangi yıldan itibaren uygulandı?|1960|1948|1923|1990|1960’tan itibaren özel sektörde uygulandı.
10|9|Tarih|Performans değerlemenin örgütlerde bilimsel olarak kullanılmasını kimin çalışmaları sağladı?|Frederick Winslow Taylor|Robert Owen|Elton Mayo|Abraham Maslow|Taylor’un iş ölçümü çalışmaları bunu sağladı.
10|7|Amaç|Performans görüşmeleri genelde yılda kaç kez yapılır?|İki|Bir|Dört|On iki|Performans görüşmeleri genelde yılda iki kez yapılır.
10|7|Amaç|Aşağıdakilerden hangisi performans yönetiminin amaçlarındandır?|Çalışanın eğitim ihtiyacını saptamak|Çalışanı cezalandırmak|Reklam yapmak|Fiyat belirlemek|Eğitim ihtiyacını saptamak bir amaçtır.
10|9|Amaç|Performans değerlemenin olmadığı işletmelerde çalışkan işgören ne yaşar?|Moral bozukluğu|Ödül|Terfi|Ücret artışı|Çalışkan işgören moral bozukluğu yaşar.
10|10|Amaç|Performans değerlemesinin iki temel amacından biri hangisidir?|İdari kararlar vermek|Rakibi izlemek|Ürün tasarlamak|Vergi hesaplamak|Amaçlardan biri idari kararlar vermektir.
10|10|Süreç|Performans değerleme süreci genellikle hangi periyodu içerir?|Bir yıl|Bir hafta|Bir gün|On yıl|Süreç genellikle bir yıllık çemberdir.
10|11|Süreç|Performans değerleme sürecinin son aşaması nedir?|Sonuçların personele iletilmesi|Kriterlerin belirlenmesi|Standartların belirlenmesi|Değerleyicilerin eğitilmesi|Son aşama sonuçların personele iletilmesidir.
10|8|Hata|Herkese gereğinden yüksek puan verme hatası hangisidir?|Aşırı hoşgörü|Katılık|Merkezi eğilim|Yakın zaman etkisi|Bu aşırı hoşgörü, yani leniency hatasıdır.
10|8|Hata|Herkese orta puan verme hatası hangisidir?|Merkezi eğilim|Hale etkisi|Katılık|Aşırı hoşgörü|Bu merkezi eğilim hatasıdır.
10|8|Hata|Tek bir özellikten etkilenip her şeyi ona göre puanlama hatası hangisidir?|Hale etkisi|Merkezi eğilim|Yakın zaman etkisi|Katılık|Bu hale etkisidir.
10|8|Hata|Sadece son olaylara göre değerlendirme yapma hatası hangisidir?|Yakın zaman etkisi|Hale etkisi|Aşırı hoşgörü|Merkezi eğilim|Bu yakın zaman etkisidir.
10|12|Kriter|Performans kriterleri saptanırken hangisine dikkat edilmelidir?|Personelin katılımının sağlanmasına|Kriterlerin gizli tutulmasına|Kriterlerin çakışmasına|Ölçülemez olmasına|Kriterlerde personelin katılımı sağlanmalıdır.
10|13|Kriter|Performans kriteri hangi soruya yanıt verir?|Performansın en önemli unsuru nedir?|Maaş ne kadar?|Kim terfi alacak?|Mesai kaçta biter?|Kriter performansın en önemli unsurunu gösterir.
10|13|Kriter|Doğruluk, dürüstlük ve nezaket hangi tür kriterlerdir?|Kişilik özelliklerine dayalı|Çıktılara dayalı|Yetkinliklere dayalı|Davranışlara dayalı|Bunlar kişilik özelliklerine dayalı kriterlerdir.
10|13|Kriter|Takım ruhunu hissetmek ve ortak çalışma hangi tür kriterlerdir?|Davranışlara dayalı|Çıktılara dayalı|Kişilik özelliklerine dayalı|Yetkinliklere dayalı|Bunlar davranışlara dayalı kriterlerdir.
10|14|Kriter|Liderlik ve sorun çözme hangi tür kriterlerdir?|Yetkinliklere dayalı|Çıktılara dayalı|Kişilik özelliklerine dayalı|Davranışlara dayalı|Bunlar yetkinliklere dayalı kriterlerdir.
10|14|Kriter|Hizmet edilen müşteri sayısı hangi tür kriterdir?|Çıktılara dayalı|Kişilik özelliklerine dayalı|Davranışlara dayalı|Yetkinliklere dayalı|Bu çıktılara dayalı kriterdir.
10|14|Sıklık|Uygulamada kabul gören değerleme periyodu nedir?|Altı ay ya da bir yıl|Her gün|Her hafta|On yılda bir|En uygun periyot altı ay ya da bir yıldır.
10|15|Standart|Personelin standardın altında kalması neyi gösterir?|Gereken başarı düzeyini yakalayamadığını|Yüksek başarıyı|Terfi alacağını|Hiçbir şeyi|Standardın altında kalmak yetersiz başarıdır.
10|15|Standart|Performans değerleme sisteminin başarısı için önce ne yapılmalıdır?|Görev ve iş analizi|Reklam|Maaş artışı|Bina yenileme|Önce görev ve iş analizi yapılmalıdır.
10|16|Standart|SMART kısaltmasındaki T harfi neyi ifade eder?|Time-Bound, yani zaman sınırlı|Team, yani takım|Target, yani hedef|Test|T harfi zaman sınırlı olmayı ifade eder.
10|16|Standart|SMART’taki A harfine göre standartlar nasıl olmalıdır?|Zorlayıcı ama ulaşılabilir|İmkânsız|Çok kolay|Belirsiz|Achievable, ulaşılabilir demektir.
10|17|Kişi|Aşağıdakilerden hangisi değerlemeyi yapabilecek kişilerden biridir?|Müşteriler|Rakip firmalar|Tedarikçinin ailesi|Yabancı turistler|Müşteriler de değerleme yapabilir.
10|18|Yöntem|Personelin en iyiden en kötüye doğru sıralandığı yöntem hangisidir?|Sıralama yöntemi|Kritik olay yöntemi|Kontrol listesi|Psikolojik değerleme|Bu sıralama yöntemidir.
10|18|Yöntem|Her seferinde bir kritere göre her personelin tek tek karşılaştırıldığı yöntem hangisidir?|İkili karşılaştırma|Alternatif sıralama|Puan verme|Zorunlu dağılım|Bu ikili karşılaştırmadır.
10|18|Yöntem|Bireylerin sadece belli bir yüzdesinin bir kategoriye girmesine izin veren yöntem hangisidir?|Zorunlu dağılım yöntemi|Kritik olay yöntemi|Direkt indeks|Kontrol listesi|Bu zorunlu dağılım yöntemidir.
10|19|Yöntem|Amirin astlarının başarı ve başarısızlıklarını kaydettiği yöntem hangisidir?|Kritik olay yöntemi|Sıralama yöntemi|Psikolojik değerleme|Zorunlu dağılım|Bu kritik olay yöntemidir.
10|20|Yöntem|Başarıyı kişilik yerine amaçlara ulaşma derecesine göre değerleyen yöntem hangisidir?|Amaçlara göre yönetim|Kontrol listesi|Sıralama|Kritik olay|Bu amaçlara göre yönetimdir.
10|20|Yöntem|Personelin potansiyelini endüstriyel psikologların araştırdığı yöntem hangisidir?|Psikolojik değerleme yöntemi|Sıralama yöntemi|Kontrol listesi|Direkt indeks|Bu psikolojik değerleme yöntemidir.
10|21|Görüşme|Değerleme görüşmesinin amacı nedir?|Değerlenen kişinin gelişimini sağlamak|Kişiyi cezalandırmak|Kişiyi işten çıkarmak|Kişiyi suçlamak|Amaç kişinin gelişimini sağlamaktır.
10|22|Çıktı|Ücret artışlarının belirlenmesinde değerleme çıktıları hangi alanda kullanılır?|Ücret yönetimi|Stratejik planlama|Kariyer yönetimi|Rotasyon|Bu ücret yönetimidir.
10|22|Çıktı|Değerleme sonuçlarında yetersiz olunan alanlar neyin konusudur?|Eğitim gereksiniminin|Ücret kesintisinin|Reklamın|Satışın|Yetersiz alanlar eğitim gereksinimi konusudur.
10|23|Çıktı|Değerleme çıktıları gelecekteki başarıyı tahmin etmek için hangi alanda kullanılır?|Kariyer yönetimi|Ücret yönetimi|Rotasyon|Muhasebe|Bu kariyer yönetimidir.
`;
