// Ünite 3 · Gazete. Kaynak: temel-gazetecilik/pdf/MI103_unite3.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Gazete',
  short: 'Gazete ve gazeteci',
  color: '#B5532A',
  e: '📰',
  cards: [
    { id: '3-gazete', e: '📰', t: 'Gazete nedir?', p: 3,
      s: ['**Gazete**, haber ve bilgi vermek için **düzenli** olarak çıkarılan basılı yayındır.',
          'Her gün ya da haftanın belli günlerinde çıkar.',
          'Haberleri **yorumlu** ya da **yorumsuz** verebilir.',
          'Gazete, olayları **habere dönüştüren** bir işletmedir.'],
      x: ['Gazetede neler olur: haber, makale, fıkra, deneme, röportaj, karikatür, fotoğraf, hikâye'],
      q: 'Olayları habere dönüştürme işini yapan işletme hangisidir?', a: 'Gazete',
      h: 'Gazete = olay fabrikası. Olay girer, haber çıkar.' },
    { id: '3-tocqueville', e: '🗳️', t: 'Gazete ve demokrasi', p: 3,
      s: ['Fransız düşünür **Alexis de Tocqueville** gazete ile demokrasiyi birbirine bağlar.',
          'Ona göre **demokrasi olmazsa** gerçek anlamda gazete olmaz.',
          '**Gazete olmazsa** da demokrasi olmaz.'],
      q: '“Demokrasi olmazsa gerçek anlamda gazeteler olmaz, gazeteler olmazsa da demokrasi olmaz” sözü kime aittir?', a: 'Alexis de Tocqueville',
      h: 'Tocqueville: gazete ve demokrasi ikiz kardeş.' },
    { id: '3-ilk', e: '🖨️', t: 'İlk gazete türleri', p: 3,
      s: ['**15. yüzyılda** baskı makinesi bulundu. Gazete ve dergiler hızla gelişti.',
          'Fransa’da **occasionnel** adlı, broşür tipi **süresiz** gazeteler çıktı.',
          'Bu türün İtalyan örneklerine **gazetta** denildi. Gazetta, **bozuk para** demektir.',
          '16. yüzyıl ortasında Fransa’da daha popüler **canard** gazeteleri görüldü.'],
      x: ['Süresiz: belli aralıklarla değil, ara sıra çıkan', 'Canard: okurun hayal gücüne ve duygusuna seslenen gazete'],
      q: 'İtalya’da “bozuk para” anlamına gelen ilk gazete türüne ne denir?', a: 'Gazetta',
      h: 'Gazetta = bozuk para. “Gazete” kelimesi buradan gelir.' },
    { id: '3-sureli', e: '📆', t: 'Süreli yayının doğuşu', p: 3,
      s: ['Gerçek anlamda süreli yayın **17. yüzyıl** başında doğdu.',
          '**1605**’te Hollanda’nın Anvers kentinde **Nieuwe Tydingen** düzenli olarak çıkmaya başladı.',
          '**1609**’da Der Aviso ve Die Strasbourger Relation düzenli gazeteciliğin öncüleri oldu.',
          'Londra’da ilk haftalık yayın **1622**’de çıktı.'],
      q: '1605’te Anvers’te yayımlanmaya başlayan düzenli gazete hangisidir?', a: 'Nieuwe Tydingen',
      h: '1605 Anvers, 1609 Augsburg ve Strazburg, 1622 Londra.' },
    { id: '3-lagazette', e: '🇫🇷', t: 'La Gazette ve ilk günlükler', p: 3,
      s: ['Dr. **Theophraste Renaudot** 1631’de Paris’te **La Gazette**’i çıkardı.',
          'La Gazette, **modern anlamda ilk gazete** sayılır.',
          'Sonra birçok şehirde ilk **günlük** yayınlar çıktı.',
          'Osmanlı’da Türkçe ilk gazete **Takvim-i Vakayi**’dir. Tarihi: 1 Kasım 1831.'],
      x: ['İlk günlük yayınlar: Floransa 1636, Roma 1640, Madrid 1661, Londra 1665, St. Petersburg 1703'],
      q: 'Modern anlamda ilk gazete sayılan yayın hangisidir?', a: 'La Gazette',
      h: 'Renaudot, Paris, 1631, La Gazette.' },
    { id: '3-gazeteci', e: '🧑‍💼', t: 'Gazeteci ve muhabirlik', p: 3,
      s: ['Gazetenin hazırlanmasında görev alan kişilere **gazeteci** denir.',
          'Gazetecinin asıl görevi olan haber toplama ve bildirme işine **muhabirlik** denir.',
          'Gazeteci **olay tanığıdır**. Soruşturmacıdır.',
          'Gazeteci sanatçı, edebiyatçı, tarihçi ya da bilim insanı **değildir**.'],
      q: 'Gazetecilerin asıl görevi olan haber toplama ve bildirme işine ne denir?', a: 'Muhabirlik',
      h: 'Muhabir = haberi toplayıp getiren.' },
    { id: '3-meslek', e: '🔎', t: 'Gazetecilik mesleği', p: 3,
      s: ['Gazetecilik, haber üreten ya da haber üretiminde payı olan kişilerin **mesleğidir**.',
          'Bu kişiler maaşla ya da haber başına ücretle çalışır.',
          'Gazetecilik, haber bilgilerinin toplanması, yazılması, düzenlenmesi ve **dağıtılmasıdır**.',
          'Gazeteci bireyi ve toplumu **düşünmeye** yönlendirir.'],
      x: ['Haber üretmek: toplamak, araştırmak, seçmek, ayıklamak, biçimlendirmek, yayımlamak'],
      q: 'Gazeteci bireyi ve toplumu neye yönlendirir?', a: 'Düşünmeye',
      h: 'Gazeteci bilgi verir, okur düşünür.' },
    { id: '3-gorev', e: '👀', t: 'Gazetecinin görevi', p: 3,
      s: ['Gazetecinin görevi olayı **görmek**, duymak, hissetmek, kaydetmek ve **anlatmaktır**.',
          'Böylece **bilgili ve eleştirel** vatandaşların yetişmesine yardım eder.',
          'Gazeteci **doğru ve dürüst** haber vererek okurun güvenini kazanmalıdır.',
          'Okurun güvenini her haberle ve **her gün** tazelemelidir.'],
      q: 'Gazeteci okurun güvenini nasıl kazanır?', a: 'Doğru ve dürüst haber vererek',
      h: 'Gör, duy, hisset, kaydet, anlat.' },
    { id: '3-fij', e: '🌐', t: 'FIJ’nin gazeteci tanımı', p: 4,
      s: ['**FIJ**, Uluslararası Gazetecilik Federasyonu demektir.',
          'FIJ’ye göre gazeteci, asıl ve **ücretli** işi kitle iletişim araçlarına katkı vermek olan kişidir.',
          'Kazancının **çoğunu** bu işten sağlar.',
          'Güncel olayları ve haberleri toplar, verir ve **yorumlar**.'],
      q: 'FIJ’ye göre gazeteci kazancının ne kadarını gazetecilikten sağlar?', a: 'Çoğunu',
      h: 'FIJ: asıl işi, ücretli işi, kazancının çoğu.' },
    { id: '3-kitle', e: '📡', t: 'Kitle haberleşmesinin iki özelliği', p: 4,
      s: ['Geleneksel haberleşmeyi kitle haberleşmesinden ayıran **iki özellik** vardır.',
          '1. Kitle araçları bilgiyi **taşınabilir** ve **saklanabilir** hâle getirdi.',
          'Bu yüzden toplumsal etki yönünden daha güçlüdür.',
          '2. Kitle araçları çalışmak için bir **örgütlenmeye** ihtiyaç duyar.'],
      q: 'Kitle haberleşme araçları bilgiyi nasıl bir hâle getirmiştir?', a: 'Taşınabilir ve saklanabilir',
      h: 'Kitle aracı: zaman kazandırır, uzağa taşır, saklar.' },
    { id: '3-rol', e: '🧭', t: 'Gazeteciliğin toplumdaki rolü', p: 4,
      s: ['Gazete, dergi, radyo ve televizyon kitlelerin **gözü kulağıdır**.',
          'Haber verir, sorun çözmeye yardım eder, eğlendirir ve **reklam** yapar.',
          'Gazetelerin güçlenmesi **okuma yazma** oranının artmasıyla oldu.',
          'Gazeteciliğin **temel işlevi** haber vermektir.'],
      x: ['Gazeteler: 19. yüzyıl ortasından itibaren etkin', 'Radyo: I. Dünya Savaşı’ndan sonra yaygın', 'Televizyon: II. Dünya Savaşı’ndan sonra yaygın'],
      q: 'Gazeteciliğin temel işlevi nedir?', a: 'Haber vermek',
      h: 'Gazete 19. yy, radyo I. Savaş, TV II. Savaş.' },
    { id: '3-cokarac', e: '🏁', t: 'Çok araçlı gazetecilik', p: 5,
      s: ['Radyo ve televizyon da gazetecilik alanına girdi.',
          'Radyo önce **maç nakilleri**, sonra kısa haberlerle gazeteciliğe başladı.',
          '**1950’lerden** itibaren televizyonla gazetecilik yapıldı.',
          'Bugün basın, radyo ve televizyon haberi **hızlı vermek** için yarışır.'],
      q: 'Radyo gazetecilik alanına önce neyle girdi?', a: 'Maç nakilleriyle',
      h: 'Radyo: önce maç, sonra haber. TV: 1950’ler.' },
    { id: '3-yazili', e: '✍️', t: 'Yazılı basının özellikleri', p: 5,
      s: ['Gazete ve dergiler **yalnız göze** hitap eder.',
          'Okuma yazma bilmeyenler yazılı basından ancak dinleyerek yararlanır.',
          'Yazılı basının haberleri **saklanabilir** bir belgedir. Tekrar okunabilir.',
          'Haberi daha **ayrıntılı** ve derinlemesine verir. Ama radyo ve TV’den **daha yavaştır**.',
          'Haber çoksa **sayfa sayısını artırabilir**. Radyo ve TV bunu yapamaz.'],
      q: 'Yazılı basının radyo ve televizyona göre üstünlüğü nedir?', a: 'Haberi daha ayrıntılı vermesi ve saklanabilir belge olması',
      h: 'Gazete = yavaş ama derin, kalıcı.' },
    { id: '3-sozlu', e: '📻', t: 'Sözlü basının özellikleri', p: 5,
      s: ['**Radyo** yalnız kulağa hitap eder. Verdikleri kalıcı değil, **uçucudur**.',
          'Radyo, haberi **en hızlı** ulaştıran kitle aracıdır.',
          '**Televizyon** hem göze hem kulağa hitap eder.',
          'Radyo ve TV’nin yayın süresi günde **24 saatle** sınırlıdır.',
          'Her eğitim düzeyine hitap eder. **Okuma yazma** istemez.'],
      x: ['✅ Radyo ve TV: hızlı, herkese ulaşır', '❌ Radyo ve TV: gazete kadar ayrıntılı olamaz'],
      q: 'Kitle haberleşme araçları içinde haberi en hızlı ulaştıran araç hangisidir?', a: 'Radyo',
      h: 'Radyo = hızlı ama uçucu. Söz uçar, yazı kalır.' }
  ],
  timeline: [
    [1605, '1605', 'Anvers’te Nieuwe Tydingen çıktı'],
    [1609, '1609', 'Der Aviso ve Die Strasbourger Relation çıktı'],
    [1622, '1622', 'Londra’da ilk haftalık yayın'],
    [1631, '1631', 'Paris’te La Gazette, modern anlamda ilk gazete'],
    [1636, '1636', 'Floransa’da ilk günlük yayın'],
    [1665, '1665', 'Londra’da ilk günlük yayın'],
    [1703, '1703', 'St. Petersburg’da ilk günlük yayın'],
    [1831, '1 Kasım 1831', 'Takvim-i Vakayi, ilk Türkçe gazete']
  ],
  pairs: [
    ['Gazetta', 'Bozuk para'], ['La Gazette', 'Renaudot, 1631'], ['Takvim-i Vakayi', 'İlk Türkçe gazete'], ['Muhabirlik', 'Haber toplama ve bildirme'],
    ['FIJ', 'Uluslararası Gazetecilik Federasyonu'], ['Radyo', 'En hızlı, uçucu'], ['Yazılı basın', 'Ayrıntılı, saklanabilir'], ['Tocqueville', 'Gazete ve demokrasi']
  ]
};

export const rows = `
3|3|Gazete|Haber ve bilgi vermek için düzenli olarak çıkarılan basılı yayına ne denir?|Gazete|Broşür|Afiş|Kitap|Bu tanım gazeteye aittir.
3|3|Gazete|Olayları habere dönüştürme işini yapan işletme hangisidir?|Gazete|Matbaa|Kütüphane|Reklam ajansı|Gazete olayları habere dönüştüren bir işletmedir.
3|3|Gazete|“Gazeteler olmazsa demokrasi olmaz” diyen Fransız düşünür kimdir?|Alexis de Tocqueville|Voltaire|Rousseau|Montesquieu|Bu söz Alexis de Tocqueville’e aittir.
3|3|Tarih|Baskı makinesi hangi yüzyılda bulundu?|15. yüzyıl|13. yüzyıl|17. yüzyıl|18. yüzyıl|15. yüzyılda baskı makinesi bulundu.
3|3|Tarih|Fransa’da çıkan broşür tipi süresiz gazetelere ne denir?|Occasionnel|Canard|Gazetta|Aviso|Bunlara occasionnel denirdi.
3|3|Tarih|İtalyanca “gazetta” kelimesinin anlamı nedir?|Bozuk para|Haber|Kâğıt|Yazı|Gazetta bozuk para demektir.
3|3|Tarih|16. yüzyılda Fransa’da çıkan, hayal gücüne hitap eden popüler gazetelere ne denir?|Canard|Occasionnel|Gazetta|Relation|Bunlara canard denirdi.
3|3|Tarih|Gerçek anlamda süreli yayın hangi yüzyılda doğdu?|17. yüzyıl başında|15. yüzyılda|19. yüzyılda|20. yüzyılda|Süreli yayın 17. yüzyıl başında doğdu.
3|3|Tarih|1605’te Anvers’te çıkmaya başlayan düzenli gazete hangisidir?|Nieuwe Tydingen|La Gazette|Der Aviso|Takvim-i Vakayi|Nieuwe Tydingen 1605’te Anvers’te çıktı.
3|3|Tarih|Londra’da ilk haftalık yayın hangi yıl çıktı?|1622|1605|1631|1703|Londra’da ilk haftalık yayın 1622’de çıktı.
3|3|Tarih|Modern anlamda ilk gazete sayılan La Gazette’i kim çıkardı?|Theophraste Renaudot|Tocqueville|Gutenberg|Voltaire|La Gazette’i 1631’de Dr. Theophraste Renaudot çıkardı.
3|3|Tarih|La Gazette hangi yıl yayımlandı?|1631|1605|1609|1665|La Gazette 1631’de Paris’te yayımlandı.
3|3|Tarih|Osmanlı’da Türkçe yayımlanan ilk gazete hangisidir?|Takvim-i Vakayi|Tercüman-ı Ahval|Ceride-i Havadis|Tasvir-i Efkâr|İlk Türkçe gazete Takvim-i Vakayi’dir.
3|3|Tarih|Takvim-i Vakayi hangi tarihte yayımlandı?|1 Kasım 1831|1 Ocak 1860|1 Kasım 1631|29 Ekim 1923|Takvim-i Vakayi 1 Kasım 1831’de yayımlandı.
3|3|Gazeteci|Gazetecilerin haber toplama ve bildirme işine ne denir?|Muhabirlik|Editörlük|Redaksiyon|Mizanpaj|Bu işe muhabirlik denir.
3|3|Gazeteci|Ünitede gazeteci için hangisi söylenir?|Olay tanığıdır|Tarihçidir|Edebiyatçıdır|Bilim insanıdır|Gazeteci olay tanığıdır, soruşturmacıdır.
3|3|Gazeteci|Gazetecinin görevi aşağıdakilerden hangisidir?|Olayı görmek, duymak, kaydetmek ve anlatmak|Yasa yapmak|Mahkemede yargılamak|Reklam satmak|Gazeteci olayı görür, duyar, hisseder, kaydeder ve anlatır.
3|3|Gazeteci|Gazeteci hangi vatandaşların yetişmesine yardım eder?|Bilgili ve eleştirel|İlgisiz|Bilgisiz|Sessiz|Gazeteci bilgili ve eleştirel vatandaşların yetişmesine yardım eder.
3|4|FIJ|FIJ’nin açılımı nedir?|Uluslararası Gazetecilik Federasyonu|Fransız İletişim Birliği|Uluslararası Film Jürisi|Fransız Gazete Birliği|FIJ, Uluslararası Gazetecilik Federasyonu’dur.
3|4|Gazeteci|Gazeteci okurun güvenini nasıl kazanır?|Doğru ve dürüst haber vererek|Çok reklam vererek|Sansasyon yaparak|Yorum yapmayarak|Gazeteci doğru ve dürüst haber vermek zorundadır.
3|4|Kitle|Kitle haberleşme araçları bilgiyi nasıl bir hâle getirmiştir?|Taşınabilir ve saklanabilir|Gizli|Pahalı|Yavaş|Kitle araçları bilgiyi taşınabilir ve saklanabilir hâle getirdi.
3|4|Kitle|Kitle haberleşme araçlarının çalışabilmek için neye ihtiyacı vardır?|Örgütlenmeye|Yalnız bireysel üretime|Tek yönlü teknik iletime|İzleyici araştırmasına gerek kalmadan bir vericiye|Kitle araçları örgütlenmeye ihtiyaç duyar.|Yalnız kapalı bir kişisel dağıtım ağına
3|4|Rol|Gazetelerin büyük bir güç olması neyle gerçekleşti?|Okuma yazma oranının artmasıyla|Radyonun icadıyla|Savaşlarla|Göçlerle|Okuma yazma oranı arttıkça gazeteler güçlendi.
3|4|Rol|Radyo hangi dönemden sonra yaygınlaştı?|I. Dünya Savaşı’ndan sonra|II. Dünya Savaşı’ndan sonra|18. yüzyılda|15. yüzyılda|Radyo I. Dünya Savaşı’ndan sonra yaygınlaştı.
3|4|Rol|Televizyon hangi dönemden sonra yaygınlaştı?|II. Dünya Savaşı’ndan sonra|I. Dünya Savaşı’ndan sonra|19. yüzyıl ortasında|17. yüzyılda|Televizyon II. Dünya Savaşı’ndan sonra yaygınlaştı.
3|4|Rol|Gazeteciliğin temel işlevi nedir?|Haber vermek|Eğlendirmek|Reklam yapmak|Satış yapmak|En genel tanımla gazeteciliğin temel işlevi haber vermektir.
3|5|Çok araç|Radyo gazetecilik alanına önce neyle girdi?|Maç nakilleriyle|Dizilerle|Reklamlarla|Müzikle|Radyo önce maç nakilleri, sonra kısa haberlerle girdi.
3|5|Çok araç|Televizyonla gazetecilik ne zamandan itibaren yapıldı?|1950’lerden itibaren|1900’lerden itibaren|1830’lardan itibaren|1990’lardan itibaren|Televizyonla gazetecilik 1950’lerden itibaren yapıldı.
3|5|Yazılı basın|Gazete ve dergiler hangi duyuya hitap eder?|Yalnız göze|Yalnız kulağa|Hem göze hem kulağa|Dokunmaya|Yazılı basın yalnız göze hitap eder.
3|5|Yazılı basın|Yazılı basının haberleri neden tekrar okunabilir?|Saklanabilir belge oldukları için|Uçucu oldukları için|Kısa oldukları için|Sesli oldukları için|Yazılı basının haberleri saklanabilir bir belgedir.
3|5|Yazılı basın|Yazılı basın radyo ve televizyona göre nasıldır?|Daha ayrıntılı ama daha yavaş|Daha hızlı ama yüzeysel|Daha uçucu|Daha kısa|Yazılı basın daha ayrıntılı ama daha az hızlıdır.
3|5|Sözlü basın|Radyo hangi duyuya hitap eder?|Yalnız kulağa|Yalnız göze|Hem göze hem kulağa|Dokunmaya|Radyo yalnız kulağa hitap eder.
3|5|Sözlü basın|Kitle araçları içinde haberi en hızlı ulaştıran araç hangisidir?|Radyo|Gazete|Dergi|Kitap|Radyo en hızlı haber ulaştıran araçtır.
3|5|Sözlü basın|Televizyon hangi duyulara hitap eder?|Hem göze hem kulağa|Göze ve dokunma duyusuna|Kulağa ve dokunma duyusuna|Yalnızca görmeye, sese dayanmadan|Televizyon hem göze hem kulağa hitap eder.|Yalnızca işitmeye, görüntüye dayanmadan
3|5|Sözlü basın|Radyo ve televizyonun yayın süresi neyle sınırlıdır?|Günün 24 saatiyle|Sayfa sayısıyla|Kâğıt miktarıyla|Okur sayısıyla|Radyo ve televizyon 24 saat sınırı içinde kalır.
`;
