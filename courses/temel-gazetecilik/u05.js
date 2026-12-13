// Ünite 5 · Gazete Türleri. Kaynak: temel-gazetecilik/pdf/mip103_unite5.pdf ("p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'Gazete Türleri',
  short: 'Süre ve dağıtıma göre gazeteler',
  color: '#7A5C2E',
  e: '🗞️',
  cards: [
    { id: '5-sureli', e: '📅', t: 'Süreli ve süresiz yayın', p: 3,
      s: ['**Süreli yayınlar** belli zaman aralıklarıyla çıkar.',
          'Gazete, dergi ve bültenler süreli yayındır.',
          '**Süresiz yayınlar** ise belli olmayan, **düzensiz** aralıklarla çıkar.'],
      q: 'Belli zaman aralıklarıyla çıkan gazete, dergi ve bültenlere ne denir?', a: 'Süreli yayınlar',
      h: 'Süreli = takvimli. Süresiz = ne zaman çıkacağı belli değil.' },
    { id: '5-sure', e: '⏳', t: 'Yayın süresine göre gazeteler', p: 3,
      s: ['Eskiden gazeteler **sabah, akşam ve gece postası** diye ayrılırdı.',
          'Artık bu sınıflandırma **kalmadı**.',
          'Bugün gazeteler **çıkış sıklığına** göre ayrılır.'],
      x: ['Günlük', 'Haftalık', '15 günlük', 'Aylık', '3 aylık'],
      q: 'Günümüzde gazeteler yayın sürelerine göre nasıl sınıflandırılır?', a: 'Günlük, haftalık, 15 günlük, aylık ve 3 aylık',
      h: 'Eskiden saate göre, bugün takvime göre.' },
    { id: '5-gunluk', e: '☀️', t: 'Günlük ve haftalık gazeteler', p: 3,
      s: ['**Günlük gazeteler** her gün yayınlanır.',
          '**Haftalık gazeteler** belli konularda **uzmanlaşır**.',
          'Haftalık gazeteler sadece kendi alanıyla ilgili bilgi verir.',
          'Haber ulaştıracakları **kitleyi** önceden belirler.',
          'Haftalık gazeteler yerel, bölgesel ve ulusal düzeyde çıkar.'],
      x: ['Günlük örnekler: Cumhuriyet, Hürriyet, Milliyet, Sabah, Posta, Türkiye', 'Haftalık örnekler: Tüketici Gazetesi, Bt, Hedef Gazetesi Burdur'],
      q: 'Belirli konularda uzmanlaşan ve hedef kitlesini belirlemiş gazete türü hangisidir?', a: 'Haftalık gazeteler',
      h: 'Günlük = her şeyden biraz. Haftalık = tek konuda uzman.' },
    { id: '5-onbes', e: '🗓️', t: '15 günlük ve aylık gazeteler', p: 4,
      s: ['**15 günlük gazeteler** konuları **ayrıntılı** ele alır.',
          'Bir günde tüketilen haber yerine **uzun soluklu** haber verir.',
          'Sade ve **kolay anlaşılır** bir dil kullanır.',
          '**Aylık gazeteler** dergiye benzer. Konuları ayrıntılı inceler.'],
      x: ['Aylık örnekler: Ufuk Ötesi, Yaşanacak Dünya, Antrak, Abana Haber Kültür Gazetesi', 'Yaşanacak Dünya: Avrupa’daki göçmen işçilerin sorunlarını anlatır.'],
      q: 'Dergiye benzeyen ve konuları ayrıntılı inceleyen gazete türü hangisidir?', a: 'Aylık gazeteler',
      h: 'Süre uzadıkça haber derinleşir.' },
    { id: '5-dagitim', e: '🚚', t: 'Dağıtım alanına göre gazeteler', p: 4,
      s: ['Gazetelerin **en yaygın** sınıflandırması **dağıtım alanına** göredir.',
          '**Yaygın**, yani ulusal gazeteler ülke geneline dağıtılır.',
          '**Yerel** gazeteler bölge ya da kent içinde dağıtılır.',
          'Bir de **uluslararası** alanda dağıtılan gazeteler vardır.'],
      q: 'Gazetelerin en yaygın sınıflandırılma biçimi nedir?', a: 'Dağıtım alanına göre sınıflandırma',
      h: 'Gazete nereye gidiyor? Ülke, bölge, kent, dünya.' },
    { id: '5-yerel', e: '🏘️', t: 'Yerel basın nedir?', p: 4,
      s: ['Belli bir yörede yayınlanan basına **yerel basın** denir.',
          'Yerel basın bir ya da birkaç il ya da ilçedeki okura ulaşır.',
          'Diğer adları **Anadolu basını**, yöresel basın ve **taşra basınıdır**.',
          'Yerel basın İstanbul dışında yayınlanır. Yörenin **sesini** ve sorunlarını yansıtır.'],
      x: ['Yerel gazetelere **kent gazeteleri** de denebilir.'],
      q: 'Yerel basın Türk kamuoyunda başka hangi adla anılır?', a: 'Anadolu basını',
      h: 'Yerel = senin şehrin, senin sokağın gazetesi.' },
    { id: '5-aidiyet', e: '🏠', t: 'Yerel gazete ve ait olma duygusu', p: 4,
      s: ['Yerel gazeteler okura **bir yere ait olma** duygusu verir.',
          'Bireye “**yaşanan yer**” duygusu kazandırır.',
          '**Ünsal Oskay**’a göre kent gazetesi okumak, kentin karşısındaki **korkuyu** azaltır.',
          'Bugün yerellik sadece coğrafya ile sınırlı değildir.'],
      x: ['Örnek: Almanya’da yaşayan biri, internetten memleketi Sivas’ın yerel gazetesini okur.'],
      q: 'Ünsal Oskay’a göre kentte yayınlanan gazeteleri okumak insanlara ne kazandırır?', a: 'Kenti biliyormuş duygusu kazandırır ve kente karşı korkuyu azaltır',
      h: 'Yerel gazete = “burası benim yerim” duygusu.' },
    { id: '5-ilkyerel', e: '📜', t: 'İlk yerel gazeteler', p: 4,
      s: ['Türkiye’de ilk yerel gazete **Envar-ı Şarkiye**’dir.',
          'Envar-ı Şarkiye **1867**’de **Erzurum**’da çıktı.',
          'İkinci yerel gazete **Aydın**’dır. 1881’de İzmir’de **Mecid-i Fikri Bey** çıkardı.',
          'Anadolu’da gazetecilik **II. Abdülhamit** döneminde illere gönderilen matbaalarla başladı.'],
      q: 'Türkiye’de ilk yerel gazete hangisidir?', a: 'Envar-ı Şarkiye, 1867, Erzurum',
      h: '1867 Erzurum, Envar-ı Şarkiye. 1881 İzmir, Aydın.' },
    { id: '5-kurtulus', e: '🇹🇷', t: 'Anadolu basınının rolü', p: 5,
      s: ['Anadolu basını çoğu yerde **babadan oğula** miras yoluyla geçti.',
          'İmkânları kıttı. Ama **Kurtuluş Savaşı**’nda halkı heyecanlandırdı ve bilinçlendirdi.',
          'Yerel yönetici ve halka yakın olduğu için **demokrasi kültürünün** ilk basamaklarını oluşturdu.',
          'Bugün yerel gazeteler önemli **ekonomik güçlüklerle** baş etmek zorundadır.'],
      q: 'Anadolu basını hangi savaşın kazanılmasında halkı bilinçlendirmede önemli rol oynadı?', a: 'Kurtuluş Savaşı',
      h: 'Kıt imkân, büyük görev: Kurtuluş Savaşı.' },
    { id: '5-yerelozellik', e: '❤️', t: 'Yerel basının özellikleri', p: 5,
      s: ['Yerel gazeteler okura **daha yakın** ve sıcak gelir.',
          'Ulusal basının birkaç satırla geçtiği haberi **en ince ayrıntısına** kadar verir.',
          'Okuru ilgilendiren olayları **doğrudan** iletir.',
          'Yerel basın **hedef kitlesini** çok iyi tanımalıdır.',
          'Başarısı, yerel kamuoyu ve **yerel yönetim** üzerindeki etkisiyle orantılıdır.'],
      x: ['Türkiye’de **2.381**’i yerel olmak üzere toplam **2.459** gazete vardır.'],
      q: 'Ünitedeki verilere göre Türkiye’de toplam 2.459 gazetenin kaçı yereldir?', a: '2.381',
      h: 'Yerel basın = yakın, sıcak, ayrıntılı.' },
    { id: '5-bolgesel', e: '🗺️', t: 'Bölgesel basın', p: 6,
      s: ['**Bölgesel basın**, en az **üç komşu ilde** ya da en az bir coğrafi bölgede yayımlanır.',
          'Bölgesel basının en somut örneği İzmir’deki **Yeni Asır**’dır.',
          'İlk bölge gazetesi **Tuna**’dır. **Mithat Paşa** 1865’te Rusçuk’ta çıkardı.',
          'Yerel basının tüm özellikleri bölgesel basın için de geçerlidir.'],
      q: 'İlk bölge gazetesi hangisidir?', a: 'Tuna, 1865, Mithat Paşa',
      h: 'Bölgesel = en az 3 komşu il. Tuna 1865, Yeni Asır İzmir.' },
    { id: '5-kilcal', e: '🩸', t: 'Bölgesel basın ve ulusal rekabet', p: 6,
      s: ['Ulusal gazeteler büyük illere **yerel sayfa** eklemeye başladı.',
          'Bu yüzden bölgesel basın **tiraj** ve **reklam geliri** kaybetti.',
          'Bölgesel gazeteler ulusal gazetelere **haber kaynağı** olur.',
          'Bölgesel gazeteler ulusal gazetelerin **kılcal damarları** gibidir.'],
      x: ['Tiraj: Bir gazetenin basılan ya da satılan sayısı'],
      q: 'Ünitede bölgesel gazeteler ulusal gazetelerin neyine benzetilir?', a: 'Kılcal damarlarına',
      h: 'Kılcal damar küçük ama tüm vücudu besler.' }
  ],
  timeline: [
    [1865, '1865', 'Tuna, ilk bölge gazetesi, Rusçuk'],
    [1867, '1867', 'Envar-ı Şarkiye, ilk yerel gazete, Erzurum'],
    [1881, '1881', 'Aydın gazetesi, ikinci yerel gazete, İzmir'],
    [1919, '1919-1922', 'Anadolu basını Kurtuluş Savaşı’nda halkı bilinçlendirdi']
  ],
  pairs: [
    ['Envar-ı Şarkiye', 'İlk yerel gazete'], ['Tuna', 'İlk bölge gazetesi'], ['Yeni Asır', 'Bölgesel basın, İzmir'], ['Mithat Paşa', 'Tuna gazetesi'],
    ['Haftalık gazete', 'Konuda uzmanlaşır'], ['Aylık gazete', 'Dergiye benzer'], ['Bölgesel gazete', 'Kılcal damar'], ['Yerel basın', 'Anadolu basını']
  ]
};

export const rows = `
5|3|Süre|Belli zaman aralıklarıyla çıkarılan gazete, dergi ve bültenlere ne denir?|Süreli yayın|Süresiz yayın|Broşür|Afiş|Bunlar süreli yayınlardır.
5|3|Süre|Çıkış zamanı belli olmayan, düzensiz aralıklarla yayınlanan araçlara ne denir?|Süresiz yayın|Günlük gazete|Aylık gazete|Haftalık gazete|Bunlar süresiz yayınlardır.
5|3|Süre|Eskiden gazeteler yayın zamanlarına göre nasıl sınıflandırılırdı?|Sabah, akşam ve gece postası|Günlük ve haftalık|Yerel ve ulusal|Renkli ve siyah beyaz|Eskiden sabah, akşam ve gece postası olarak ayrılırdı.
5|3|Süre|Belirli konularda uzmanlaşan ve hedef kitlesini belirlemiş gazete türü hangisidir?|Haftalık gazete|Günlük gazete|Bölgesel gazete|Süresiz yayın|Haftalık gazeteler belli konularda uzmanlaşır.
5|3|Süre|Aşağıdakilerden hangisi ünitede günlük gazete örneği olarak verilir?|Cumhuriyet|Tüketici Gazetesi|Ufuk Ötesi|Antrak|Cumhuriyet günlük gazete örneğidir.
5|4|Süre|Konuları ayrıntılı ele alan, uzun soluklu haber veren ve sade dil kullanan gazete türü hangisidir?|15 günlük gazete|Günlük gazete|Akşam gazetesi|Gece postası|15 günlük gazeteler bu özelliklere sahiptir.
5|4|Süre|Dergiye benzeyen gazete türü hangisidir?|Aylık gazete|Günlük gazete|Haftalık gazete|Sabah gazetesi|Aylık gazeteler dergiye benzer.
5|4|Süre|Avrupa’daki göçmen işçilerin sorunlarını dile getiren aylık gazete hangisidir?|Yaşanacak Dünya|Ufuk Ötesi|Antrak|Yeni Asır|Yaşanacak Dünya bu sorunları dile getirir.
5|4|Dağıtım|Gazetelerin en yaygın sınıflandırılma biçimi nedir?|Dağıtım alanına göre|Renge göre|Fiyata göre|Sayfa sayısına göre|En yaygın sınıflandırma dağıtım şekline göredir.
5|4|Yerel|Belirli bir yörede yayınlanan basına ne denir?|Yerel basın|Ulusal basın|Uluslararası basın|Sarı basın|Belirli bir yörede yayınlanan basın yerel basındır.
5|4|Yerel|Aşağıdakilerden hangisi yerel basının diğer adlarından biridir?|Taşra basını|Sarı basın|Bulvar basını|Merkez basını|Yerel basına Anadolu, yöresel ya da taşra basını da denir.
5|4|Yerel|Yerel basın hangi şehir dışında yayınlanan basın olarak tanımlanır?|İstanbul|Ankara|İzmir|Bursa|Yerel basın İstanbul dışında yayınlanan basındır.
5|4|Yerel|Yerel gazeteler okura hangi duyguyu kazandırır?|Bir yere ait olma duygusu|Yalnızlık duygusu|Korku duygusu|Kıskançlık duygusu|Yerel gazeteler okura ait olma duygusu verir.
5|4|Yerel|Kent gazetelerini okumanın kente karşı korkuyu azalttığını söyleyen kimdir?|Ünsal Oskay|Mithat Paşa|Tocqueville|Mecid-i Fikri Bey|Bu görüş Ünsal Oskay’a aittir.
5|4|Tarih|Türkiye’de ilk yerel gazete hangisidir?|Envar-ı Şarkiye|Aydın|Tuna|Yeni Asır|İlk yerel gazete Envar-ı Şarkiye’dir.
5|4|Tarih|Envar-ı Şarkiye hangi şehirde yayınlandı?|Erzurum|İzmir|Rusçuk|Bursa|Envar-ı Şarkiye Erzurum’da yayınlandı.
5|4|Tarih|Envar-ı Şarkiye hangi yıl yayınlandı?|1867|1831|1881|1865|Envar-ı Şarkiye 1867’de yayınlandı.
5|5|Tarih|İkinci yerel gazete olan Aydın’ı kim çıkarmıştır?|Mecid-i Fikri Bey|Mithat Paşa|Renaudot|Ünsal Oskay|Aydın gazetesini 1881’de Mecid-i Fikri Bey çıkardı.
5|5|Tarih|Anadolu’da gazetecilik hangi padişah döneminde başladı?|II. Abdülhamit|II. Mahmut|III. Selim|Abdülmecit|Anadolu’da gazetecilik II. Abdülhamit döneminde illere gönderilen matbaalarla başladı.
5|5|Tarih|Anadolu basını hangi olayda halkı heyecanlandırma ve bilinçlendirmede önemli rol oynadı?|Kurtuluş Savaşı|Balkan Savaşı|Kırım Savaşı|Lale Devri|Anadolu basını Kurtuluş Savaşı’nda önemli rol oynadı.
5|5|Özellik|Yerel basının ulusal basın karşısındaki üstünlüğü nedir?|Yöresel haberleri en ince ayrıntısına kadar vermesi|Uluslararası haber ajanslarına daha çok abone olması|Ulusal siyaseti yerel gelişmelerden önce aktarması|Ülke çapındaki tüm konuları eşit ayrıntıda işlemesi|Ulusal basının birkaç satırla geçtiği haberi yerel basın ayrıntılı verir.|Yerel haberleri yalnız ulusal basın duyurduktan sonra vermesi
5|5|Özellik|Yerel basının başarısı neyle orantılıdır?|Yerel kamuoyu ve yerel yönetim üzerindeki etkisiyle|Gazetenin baskı sıklığı ve renkli sayfa miktarıyla|Ülke genelindeki bayilerinin toplam sayısıyla|Sadece ulusal gazetelerden aktarılan haberlerin oranıyla|Başarı yerel kamuoyu ve yönetim üzerindeki etkiyle orantılıdır.|Yöre dışında satılan nüshaların toplam maliyetiyle
5|5|Sayı|Ünitedeki verilere göre Türkiye’de toplam kaç gazete vardır?|2.459|2.381|1.867|459|Türkiye’de 2.381’i yerel olmak üzere toplam 2.459 gazete vardır.
5|6|Bölgesel|Bölgesel basın en az kaç komşu ilde yayımlanır?|Üç|İki|Beş|Yedi|Bölgesel basın en az üç komşu ilde ya da bir coğrafi bölgede yayımlanır.
5|6|Bölgesel|Bölgesel basının en somut örneği hangisidir?|Yeni Asır|Cumhuriyet|Envar-ı Şarkiye|Tüketici Gazetesi|En somut örnek İzmir’deki Yeni Asır’dır.
5|6|Bölgesel|İlk bölge gazetesi hangisidir?|Tuna|Aydın|Yeni Asır|Envar-ı Şarkiye|İlk bölge gazetesi Tuna’dır.
5|6|Bölgesel|Tuna gazetesini kim çıkarmıştır?|Mithat Paşa|Mecid-i Fikri Bey|II. Abdülhamit|Ünsal Oskay|Tuna gazetesini Mithat Paşa 1865’te çıkardı.
5|6|Bölgesel|Bölgesel basın ulusal gazetelerle rekabet yüzünden neler kaybetmiştir?|Tiraj ve reklam geliri|Matbaa ve kâğıt|Muhabir ve editör|Hiçbir şey|Bölgesel basın tiraj ve reklam geliri kaybetmiştir.
5|6|Bölgesel|Bölgesel gazeteler ulusal gazetelerin neyine benzetilir?|Kılcal damarlarına|Kalbine|Beynine|İskeletine|Bölgesel gazeteler ulusal gazetelerin kılcal damarları gibidir.
`;
