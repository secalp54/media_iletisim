// Ünite 6 · Toplum ve Kültür. Kaynak: sosyoloji/pdf/unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'Toplum ve Kültür',
  short: 'Kültür ve ögeleri',
  color: '#2E6E73',
  e: '🎎',
  cards: [
    { id: '6-kultur', e: '🌐', t: 'Kültür nedir?', p: 3,
      s: ['Kültür kelimesi Latince **culture** kelimesinden gelir.',
          'Fransızcada “insanı insan yapan **bilgilerin bütünü**” anlamına gelir.',
          'Almanca ve İngilizcede ağır basan anlam “**sosyal yaşayış**”tır.',
          'Kültür, bir grubun **değerleri, normları** ve maddi eserlerinden oluşur.'],
      x: ['Kültür de medeniyet de **mükemmel insan ve toplumu** hazırlamayı hedefler.'],
      q: 'Kültür kelimesi hangi dilden gelir?', a: 'Latince culture kelimesinden',
      h: 'Kültür = bir grubun yaşama biçiminin tamamı.' },
    { id: '6-tanimlar', e: '📖', t: 'Kültürün tanımları', p: 3,
      s: ['Kültürün **çok sayıda** tanımı vardır.',
          'Bu tanımlar özde çelişmez. Ama alanın sınırlarını **farklı** çizer.',
          'En çok bilinen tanım **Tylor**’a aittir.'],
      x: ['**Tylor**: Bilgi, inanç, sanat, ahlak, hukuk, örf ve adetlerden oluşan karmaşık bütün', 'T. S. Eliot: Doğumdan ölüme bütün bir yaşama şekli', 'R. Linton: Bir topluma ait tüm hayat biçimi', 'Z. Gökalp: Halkın gelenekleri, örfleri, edebiyatı, estetik ve iktisadi ürünleri', 'M. Turhan: Bir toplumun maddi ve manevi değerlerinin bütünü'],
      q: 'Kültürü “bilgi, inanç, sanat, ahlak, hukuk, örf ve adetlerden oluşan karmaşık bütün” olarak tanımlayan kimdir?', a: 'Tylor',
      h: 'Tylor = karmaşık bütün. Linton = tüm hayat biçimi.' },
    { id: '6-islev', e: '⚙️', t: 'Kültürün işlevleri', p: 4,
      s: ['Kültür bir toplumu diğerlerinden **ayıran bir işarettir**.',
          'Kültür topluma özgü **değerleri** içerir ve yorumlar.',
          'Kültür **toplumsal dayanışmanın** temellerinden biridir.',
          'Kültür **toplumsal kişiliğin** gelişmesinde egemen bir etkendir.',
          'Kültür insan yapısıdır. İnsanın yaptığı **her şey** kültürün parçasıdır.'],
      q: 'Aşağıdakilerden hangisi kültürün işlevlerinden biridir?', a: 'Toplumsal dayanışmanın temellerinden birini oluşturmak',
      h: 'Kültür = toplumun kimlik kartı ve yapıştırıcısı.' },
    { id: '6-evrensel', e: '🧩', t: 'Kültürel evrensellikler ve ögeler', p: 4,
      s: ['Kültürler farklıdır ama aralarında **benzerlikler** de vardır.',
          'Neredeyse tüm kültürlerde **ensest** ve yamyamlık yasaktır.',
          'Buna **kültürel evrensellikler** denir.',
          'Tüm kültürlerde aile, ekonomi ve siyaset gibi **kurumlar** vardır.'],
      x: ['Kültürün beş ögesi:', '1. Değerler', '2. İnançlar', '3. Semboller', '4. Dil', '5. Normlar'],
      q: 'Hemen her kültürde ensest ve yamyamlığın yasak olmasına ne denir?', a: 'Kültürel evrensellikler',
      h: 'Kültürün ögeleri: Değer, İnanç, Sembol, Dil, Norm.' },
    { id: '6-deger', e: '💎', t: 'Değerler', p: 4,
      s: ['**Değerler**, neyin doğru neyin yanlış olduğunu söyleyen **standartlardır**.',
          'Değer sistemi toplumdaki **ödül ve cezanın** temelidir.',
          'Değerleri olmayan toplum en güçlü **toplumsal kontrol** aracını yitirir.',
          'Değerler kavramsal olarak bilinir, **coşkuyla** yaşanır, ortak paylaşılır.'],
      x: ['Örnek: Doğu toplumlarında **aileye bağlılık** çok önemli bir değerdir.', 'Vietnamlılarda üç, bazen dört kuşak bir arada yaşar.', 'Ailenin çıkarı kişisel çıkardan önce gelir.'],
      q: 'Değerleri olmayan bir toplum neyi yitirmiş olur?', a: 'En güçlü toplumsal kontrol aracını',
      h: 'Değer = pusula. Neyin iyi, neyin kötü olduğunu gösterir.' },
    { id: '6-inanc', e: '🙏', t: 'İnançlar', p: 5,
      s: ['**İnançlar**, gerçekliğin doğası hakkında paylaşılan fikirlerdir.',
          'Geçmişin yorumu, bugünün açıklaması ya da **geleceğin tahmini** olabilir.',
          'Sağduyuya, dine, bilime ya da bunların karışımına dayanabilir.',
          'Dinî doktrinler ve **siyasal ideolojiler** birer inanç sistemidir.'],
      x: ['İspatlanabilir inanç: “Sigara kanser riskini artırır.”', 'Makul temeli olmayan inanç: “Diğer gezegenlerde canlılar var.”', 'Maddi olmayan inanç: “Ölümden sonra hayat var.”'],
      q: 'Dünya hakkında paylaşılan, gerçekliğin doğasına ilişkin fikirlere ne denir?', a: 'İnançlar',
      h: 'İnanç = dünya böyledir dediğimiz şey.' },
    { id: '6-sembol', e: '🚩', t: 'Semboller', p: 5,
      s: ['**Sembol**, belli bir durumu ya da olayı **anlamlandıran** şeydir.',
          'Her kültür bayrak, marka, amblem gibi birçok sembol üretir.',
          '**İşaretler**, birbiriyle çelişen anlamlar taşıyan sembollerdir.',
          'Goffman’a göre “merhaba” bir **açılış**, “hoşça kal” bir **kapanıştır**.'],
      x: ['Örnek: Türkiye’nin siyasi kamplara bölündüğü yıllarda erkeklerin **bıyığına** bakarak siyasi görüşü tahmin edilebilirdi.', 'Saç, sakal, küpe ve kıyafetin de sembolik anlamı vardır.'],
      q: 'Goffman’a göre “merhaba” demek toplumsal karşılaşmada neyi ifade eder?', a: 'Açılışı',
      h: 'Merhaba = kapıyı aç. Hoşça kal = kapıyı kapat.' },
    { id: '6-norm', e: '📏', t: 'Normlar', p: 5,
      s: ['Değerler genel ilkelerdir. **Normlar** ise belli durumdaki **davranış beklentileridir**.',
          'Normlara uymamanın bir **yaptırımı** vardır.',
          'Normlar grup değerlerimizden çıkar. Genellikle **yazılı değildir**.',
          'Normları bilmemek kaygı yaratır. Üniversitedeki **ilk ders** tedirginliği buna örnektir.'],
      x: ['Örnek: Yurtseverlik bir **değerdir**. Bayrağa saygı bir **normdur**.', 'Dört grup norm: halk yordamı, örfler, tabular, kanunlar'],
      q: 'Yurtseverlik bir değer ise bayrağa saygı nedir?', a: 'Bir norm',
      h: 'Değer = genel fikir. Norm = o durumda ne yapılacağı.' },
    { id: '6-cesitlilik', e: '🌈', t: 'Kültürel çeşitlilik', p: 6,
      s: ['İnsan kültüründeki çeşitlilik **çarpıcıdır**.',
          'Kabul edilen davranışlar kültürden kültüre **çok değişir**.',
          'Bu farklar toplumları birbirinden **ayırır**.'],
      x: ['**Yahudiler** domuz yemez.', '**Hindular** domuz yer ama sığır yemez.', 'Batı’da öpüşme doğal görülür. Başka kültürlerde bilinmez ya da iğrenç bulunur.'],
      q: 'Ünitedeki örneğe göre domuz yiyip sığır yemeyen topluluk hangisidir?', a: 'Hindular',
      h: 'Senin normalin başkasının tuhafı olabilir.' },
    { id: '6-etno', e: '🔭', t: 'Etnosantrizm ve kültürel görecelik', p: 6,
      s: ['**Etnosantrizm**, başka kültürleri **kendi kültürünün ölçüsüyle** değerlendirmektir.',
          'Etnosantrizm, kendi kültürünü **üstün** tutmaktır. Hemen herkeste vardır.',
          'Biz duygusunu ve **toplumsal uyumu** güçlendirir. Ama dozu önemlidir.',
          '**Kültürel görecelik**, her kültürü **kendi koşulları** içinde değerlendirmektir.'],
      x: ['Aşırı etnosantrizm örneği: Yunanlılar Yunanlı olmayanlara “**barbar**” dedi.'],
      q: 'Her kültürün kendi koşulları içinde değerlendirilmesi gerektiğini savunan yaklaşım hangisidir?', a: 'Kültürel görecelik',
      h: 'Etnosantrizm = benim gözlüğüm. Görecelik = onun gözlüğü.' },
    { id: '6-altkultur', e: '🎸', t: 'Alt kültür ve karşıt kültür', p: 6,
      s: ['**Alt kültür**, toplumun belli bir kesiminin kültürel örüntüleridir.',
          'Alt kültür bir nitelik farkı değil, **derece farkıdır**.',
          '**Karşıt kültür**, toplumun temel değer ve normlarını **reddeder**.',
          'Karşıt kültür kendini egemen kültürün **alternatifi** olarak görür.'],
      x: ['Alt kültürün temelleri: yaş, meslek, cinsiyet, zenginlik, eğitim', 'Karşıt kültür örneği: **1968** gençlik olaylarındaki öğrenci ve hippi kültürleri'],
      q: 'Karşıt kültür kavramı en yaygın olarak hangi kültürler için kullanılmıştır?', a: '1968 gençlik olaylarındaki öğrenci ve hippi kültürleri',
      h: 'Alt kültür = farklı ama içinde. Karşıt kültür = karşısında.' },
    { id: '6-halk', e: '🪕', t: 'Halk kültürü ve popüler kültür', p: 7,
      s: ['**Halk kültürü**, folklora ilişkin kültürel pratiklerdir.',
          'Halk kültüründe kazanç için çalışan **profesyoneller yoktur**.',
          '**Popüler kültür** doğanın uzantısı değil, **kurgusaldır**.',
          'Popüler kültürün arkasında **profesyonel** üretim ve güçlü bir ekonomi vardır.'],
      x: ['Halk kültürü: halk oyunları, türküler, gelenekler, töreler', 'Örnek: **Güreş** halk kültürüdür. Popüler kültür onu kazanç odaklı bir gösteriye çevirir.'],
      q: 'Popüler kültürü halk kültüründen ayıran önemli bir fark nedir?', a: 'Arkasında profesyonel çalışma ve güçlü bir ekonomi olması',
      h: 'Halk kültürü = köy düğünü. Popüler kültür = konser endüstrisi.' },
    { id: '6-kitle', e: '🎤', t: 'Kitle kültürü ve seçkin kültür', p: 7,
      s: ['Popüler kültür ile **kitle kültürü** arasındaki sınır belirsizdir.',
          'Ayrım, kültürün **egemen ile tabi** olan arasındaki yerine göre yapılır.',
          'Popüler kültür egemenliğe karşı bir **itirazı** dile getirir.',
          '**Seçkin kültür**, elitlerin daha değerli saydığı pratiklerdir.',
          'Seçkin kültür kendini kitle kültürünü **olumsuz öteki** sayarak tanımlar.'],
      x: ['Örnek: **Arabesk** popüler kültürdür. Orhan Gencebay ve Ferdi Tayfur güçlüye karşı zayıfı destekler.'],
      q: 'Ünitede arabesk müzik hangi kültür alanına yerleştirilir?', a: 'Popüler kültür',
      h: 'Arabesk = popüler, çünkü zayıfın sesidir.' },
    { id: '6-degisme', e: '🔄', t: 'Kültürel değişme', p: 8,
      s: ['Hiçbir kültür **değişimin dışında** kalamaz.',
          'Büyük kültürel değişmenin **üç** temel kaynağı vardır.'],
      x: ['1. **Doğal çevredeki değişiklik**: iklim değişmesi, kaynak kıtlığı, nüfus değişimi', '2. **Kültürel temas**: ticaret, öğrenci değişimi ya da istila', '3. **Keşif ve icat**', 'Keşif: var olan bilgiyi ortaya çıkarmak. Örnek: petrol bulmak', 'İcat: bilgiyi yeniden biçimlendirmek. Örnek: buhar makinesi, uçak, demokrasi'],
      q: 'Bir bölgede petrol bulunması kültürel değişmenin hangi kaynağına örnektir?', a: 'Keşif',
      h: 'Keşif = vardı, bulduk. İcat = yoktu, yaptık.' },
    { id: '6-gecikme', e: '🐢', t: 'Kültürel gecikme', p: 8,
      s: ['**Kültürel gecikme** kavramını Amerikalı **W. Ogburn** ortaya attı.',
          '**Maddi kültür** değişir. **Manevi kültür** onu gecikmeyle izler.',
          'Aradaki boşluğa Ogburn **kültürel boşluk** der.',
          'En çarpıcı örnekler **teknolojideki** değişikliklerde görülür.'],
      x: ['Manevi kültür: hukuk, töre, gelenek, toplumsal zihniyet', 'Türkiye örneği: **1990**’a kadar yayıncılık tekeli **TRT**’deydi.', '**Star** televizyonu yurt dışından Türkçe yayına başladı. Bunu düzenleyen bir yasa yoktu.'],
      q: 'Kültürel gecikme kavramını ortaya atan kimdir?', a: 'W. Ogburn',
      h: 'Teknoloji koşar, hukuk arkadan yürür.' }
  ],
  pairs: [
    ['Tylor', 'Karmaşık bütün'], ['R. Linton', 'Tüm hayat biçimi'], ['Ogburn', 'Kültürel gecikme'], ['Goffman', 'Merhaba = açılış'],
    ['Etnosantrizm', 'Kendi kültürünü üstün tutmak'], ['Kültürel görecelik', 'Kendi koşullarında değerlendirmek'], ['Karşıt kültür', '1968 hippileri'], ['Arabesk', 'Popüler kültür'],
    ['Keşif', 'Petrol bulmak'], ['İcat', 'Buhar makinesi']
  ]
};

export const rows = `
6|3|Kültür|Kültür kelimesinin kökeni hangisidir?|Latince culture|Arapça hars|Yunanca polis|Farsça ferheng|Kültür Latince culture kelimesinden gelir.
6|3|Kültür|Almanca ve İngilizce eserlerde kültür kelimesinin ağır basan anlamı nedir?|Sosyal yaşayış|İnsanı insan yapan bilgiler|Tarım|Sanat|Bu dillerde ağır basan anlam sosyal yaşayıştır.
6|3|Kültür|Kültür bir sosyal grubun nelerinden oluşur?|Değerleri, normları ve maddi eserleri|Siyasal yönetim biçimi, coğrafya ve nüfus sayısı|Yalnızca hukuk düzeni, mahkeme ve cezalar|Yalnızca dil, dil bilgisi ve alfabe|Kültür değerler, normlar ve maddi eserlerden oluşur.|Yalnızca gelir dağılımı, ücret ve mülkiyet biçimi
6|3|Tanım|Kültürü “bilgi, inanç, sanat, ahlak, hukuk, örf ve adetlerden oluşan karmaşık bütün” olarak tanımlayan kimdir?|Tylor|Linton|Eliot|Gökalp|Bu tanım Tylor’a aittir.
6|3|Tanım|“Bir topluma ait tüm hayat biçimine kültür denir” tanımı kime aittir?|R. Linton|Tylor|Malinowski|M. Turhan|Bu tanım R. Linton’a aittir.
6|3|Tanım|Kültürü bir toplumun maddi ve manevi değerlerinin bütünü olarak tanımlayan kimdir?|M. Turhan|Z. Gökalp|T. S. Eliot|Tylor|Bu tanım M. Turhan’a aittir.
6|4|İşlev|Aşağıdakilerden hangisi kültürün işlevlerinden biridir?|Bir toplumu diğerlerinden ayıran işaret olmak|Toplumu dağıtmak|Değerleri yok etmek|Kişiliği engellemek|Kültür bir toplumu diğerlerinden ayıran işarettir.
6|4|Öge|Hemen her kültürde ensest ve yamyamlığın yasak olması neyi gösterir?|Kültürel evrensellikleri|Kültürel gecikmeyi|Etnosantrizmi|Karşıt kültürü|Bu ortak noktalar kültürel evrensellik olarak adlandırılır.
6|4|Öge|Aşağıdakilerden hangisi kültürün ögelerinden biri değildir?|Kültürel gecikme|Değerler|İnançlar|Normlar|Ögeler değerler, inançlar, semboller, dil ve normlardır.
6|4|Değer|Neyin doğru neyin yanlış olduğunu söyleyen standartlara ne denir?|Değerler|Semboller|İnançlar|İcatlar|Bu standartlar değerlerdir.
6|4|Değer|Toplumdaki ödül ve cezanın temelini ne oluşturur?|Değer sistemi|Sembol sistemi|Ekonomi|İklim|Değer sistemi ödül ve cezanın temelidir.
6|5|Değer|Ünitede Doğu toplumlarında çok önemli bir değer olarak ne gösterilir?|Aileye bağlılık|Bireysel çıkar|Hızlı tüketim|Yalnız yaşam|Doğu toplumlarında aileye bağlılık çok önemli bir değerdir.
6|5|İnanç|Gerçekliğin doğası hakkında paylaşılan fikirlere ne denir?|İnanç|Norm|Sembol|Tabu|Bunlar inançlardır.
6|5|İnanç|“Sigara kanser riskini artırır” ifadesi nasıl bir inançtır?|İspatlanabilir nedenlere dayanan|Makul temeli olmayan|Maddi olmayan|Dinî|Bu inanç ispatlanabilir nedenlere dayanır.
6|5|İnanç|Siyasal ideolojiler hangi tür inançlara dayanır?|Değerlendirici inançlar|Bilimsel kanıtlar|Sembolik işaretler|Halk yordamları|Siyasal ideolojiler değerlendirici inançlara dayanır.
6|5|Sembol|Belirli bir durumu ya da olayı anlamlandıran şeye ne denir?|Sembol|Norm|Değer|Kanun|Bu, semboldür.
6|5|Sembol|Goffman’a göre “hoşça kal” demek neyi ifade eder?|Karşılaşmanın kapanmasını|Açılışı|Tehdidi|Övgüyü|Hoşça kal demek karşılaşmanın kapanmasıdır.
6|5|Norm|Belli bir durumda insanların nasıl davranacağına dair beklentilere ne denir?|Normlar|Değerler|İnançlar|Semboller|Bu beklentiler normlardır.
6|5|Norm|Yurtseverlik bir değer ise bayrağa saygı nedir?|Norm|Değer|İnanç|İcat|Bayrağa saygı bir normdur.
6|6|Norm|Normlar genellikle nasıldır?|Yazılı değildir|Hep yazılıdır|Hiç uyulmaz|Yaptırımı yoktur|Normlar bazen yazılı olsa da genellikle yazılı değildir.
6|6|Norm|Kaç grup norm vardır?|Dört|İki|Üç|Altı|Halk yordamı, örfler, tabular ve kanunlar olmak üzere dört grup vardır.
6|6|Çeşitlilik|Ünitede domuz yemeyen topluluk olarak hangisi gösterilir?|Yahudiler|Hindular|Batılılar|Çinliler|Yahudiler domuz yemez.
6|6|Etno|Başka kültürleri kendi kültürünün ölçüsüyle değerlendirip kendi kültürünü üstün tutmaya ne denir?|Etnosantrizm|Kültürel görecelik|Kültürel gecikme|Karşıt kültür|Bu tutum etnosantrizmdir.
6|6|Etno|Etnosantrizmin olumlu bir etkisi nedir?|Biz duygusunu ve toplumsal uyumu güçlendirmesi|Savaş çıkarması|Başka kültürleri sevmesi|Değişimi hızlandırması|Etnosantrizm biz duygusunu güçlendirir ve uyumu kolaylaştırır.
6|6|Etno|Her kültürü kendi koşulları içinde değerlendirmeyi savunan yaklaşım hangisidir?|Kültürel görecelik|Etnosantrizm|Kültürel gecikme|Kültürel evrensellik|Bu yaklaşım kültürel göreceliktir.
6|6|Etno|Yunanlıların Yunanlı olmayanlara “barbar” demesi neye örnektir?|Etnosantrizm|Kültürel görecelik|Kültürel gecikme|İcat|Bu, ileri düzey etnosantrizm örneğidir.
6|6|Alt kültür|Toplumun belli bir kesiminin sahip olduğu kültürel örüntülere ne denir?|Alt kültür|Karşıt kültür|Seçkin kültür|Kitle kültürü|Bunlar alt kültürdür.
6|7|Alt kültür|Alt kültür egemen kültürden nasıl bir farkla ayrılır?|Derece farkı|Nitelik farkı|Hiç fark yok|Dil farkı|Alt kültür nitelik değil derece farkıdır.
6|7|Karşıt|Toplumun temel değer ve normlarını reddeden kültüre ne denir?|Karşıt kültür|Alt kültür|Halk kültürü|Popüler kültür|Bu kültür karşıt kültürdür.
6|7|Karşıt|Karşıt kültür kavramı en yaygın olarak hangi yılın gençlik olaylarıyla özdeşleşmiştir?|1968|1923|1990|2000|Karşıt kültür 1968 gençlik olaylarıyla özdeşleşmiştir.
6|7|Halk|Folklora ilişkin kültürel pratiklere ne denir?|Halk kültürü|Seçkin kültür|Kitle kültürü|Karşıt kültür|Bu pratikler halk kültürüdür.
6|7|Halk|Halk kültürünün özelliği nedir?|Kazanç için çalışan profesyonellerin olmaması|Güçlü bir sektör olması|Kurgusal olması|Elitlere ait olması|Halk kültüründe profesyoneller bulunmaz.
6|7|Popüler|Doğanın uzantısı olmayan, kurgusal nitelikteki kültür hangisidir?|Popüler kültür|Halk kültürü|Köy kültürü|Folklor|Popüler kültür kurgusaldır.
6|7|Popüler|Ünitede güreş sporu ilk hâliyle hangi kültüre örnektir?|Halk kültürü|Seçkin kültür|Karşıt kültür|Kitle kültürü|Güreş yerel nitelikli bir halk kültürü pratiğidir.
6|8|Popüler|Ünitede arabesk müzik hangi kültür alanına yerleştirilir?|Popüler kültür|Seçkin kültür|Halk kültürü|Karşıt kültür|Arabesk popüler kültür alanına girer.
6|8|Seçkin|Elitlerin daha değerli gördüğü kültürel pratiklere ne denir?|Seçkin kültür|Halk kültürü|Alt kültür|Popüler kültür|Bu pratikler seçkin kültürdür.
6|8|Seçkin|Seçkin kültür kendini hangi kültürü olumsuz öteki sayarak şekillendirir?|Kitle kültürü|Halk kültürü|Karşıt kültür|Alt kültür|Seçkin kültürde kitle kültürü olumsuz öteki rolündedir.
6|8|Değişme|Büyük ölçekli kültürel değişmenin kaç temel kaynağı vardır?|Üç|İki|Beş|Yedi|Doğal çevre, kültürel temas ve keşif-icat olmak üzere üç kaynak vardır.
6|8|Değişme|Bir bölgede petrol bulunması neye örnektir?|Keşif|İcat|Kültürel gecikme|Etnosantrizm|Var olan bilginin ortaya çıkması keşiftir.
6|8|Değişme|Buhar makinesinin yapılması neye örnektir?|İcat|Keşif|Kültürel temas|Doğal değişim|Yeni bir şey yaratmak icattır.
6|8|Değişme|Ticaret ve öğrenci değişimi kültürel değişmenin hangi kaynağına örnektir?|Kültürel temas|Keşif|Doğal çevre|İcat|Bunlar kültürel temas örnekleridir.
6|8|Gecikme|Kültürel gecikme kavramını ortaya atan kimdir?|W. Ogburn|Tylor|Goffman|Linton|Kavram W. Ogburn’a aittir.
6|8|Gecikme|Kültürel gecikmede hangi kültür diğerini gecikmeyle izler?|Manevi kültür maddi kültürü|Maddi kültür manevi kültürü|Halk kültürü seçkin kültürü|Alt kültür karşıt kültürü|Manevi kültür maddi kültürdeki değişimi gecikmeyle izler.
6|8|Gecikme|Türkiye’de 1990’a kadar yayıncılık tekeli kimdeydi?|TRT|Star|Özel kanallar|Belediyeler|1990’a kadar yayıncılık tekeli TRT’deydi.
6|9|Gecikme|Ogburn kültürel gecikmede ortaya çıkan açığa ne ad verir?|Kültürel boşluk|Kültürel evrensellik|Kültürel temas|Kültürel çeşitlilik|Ogburn bu açığa kültürel boşluk der.
`;
