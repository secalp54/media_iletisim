// Ünite 12 · İletişim Çatışmaları. Kaynak: iletisime-giris/pdf/unite12.pdf ("p" = PDF sayfası).

export const unit = {
  n: 12,
  title: 'İletişim Çatışmaları',
  short: 'Sekiz çatışma türü, kalıplaşmış düşünceler, kişisel çatışma',
  color: '#B23A6B',
  e: '⚡',
  cards: [
    { id: '12-sekiz', e: '8️⃣', t: 'Sekiz temel çatışma', p: 3,
      s: ['İletişim çatışmaları **kişiler arası** iletişim sürecinde ortaya çıkar.',
          'Çatışmaların belirgin ya da **örtük**, yani gizli sebepleri olabilir.',
          'Kişiler arası iletişimde **sekiz** temel çatışma vardır.',
          'Bu sınıflama **Dökmen**’e aittir.'],
      x: ['Aktif, pasif, varoluş', 'Tümden reddetme, önyargılı', 'Yoğunluk, kısmi algılama, alıkoyma'],
      q: 'Kişiler arası iletişimde kaç temel çatışma vardır?', a: 'Sekiz',
      h: 'Sekiz çatışma, Dökmen’in listesi.' },
    { id: '12-aktif', e: '🔥', t: 'Aktif ve pasif çatışma', p: 3,
      s: ['**Aktif çatışmada** geçmişteki olumsuz olaylar bugünkü tepkiyi etkiler.',
          'Olayları geçmişe göre değil, **o anki koşullara** göre değerlendirmek faydalıdır.',
          '**Pasif çatışmada** birbirini seven ama **küsmüş** insanlar sırt çevirir.',
          '**Cüceloğlu**’na göre aynı ortamdaki insanların iletişim kurmaması **imkânsızdır**.',
          'Küs insanlar konuşmasalar da **mesaj gönderip alır**.'],
      q: 'Birbirini seven ama küsmüş insanlar arasındaki çatışma hangisidir?', a: 'Pasif çatışma',
      h: 'Aktif = geçmişin yükü. Pasif = küslük.' },
    { id: '12-varolus', e: '🧦', t: 'Varoluş çatışması', p: 3,
      s: ['**Varoluş çatışmasında** herkes kendi derdini konuşur.',
          'Sorulan soruya cevap verilmez, **başka bir soru** sorulur.',
          'Günlük koşturmada bu tür çatışmalar **normaldir**.'],
      x: ['Örnek:', 'Baba çorabını sorar.', 'Anne “Bugün ne giysem?” der.', 'Oğul “Kitaplarım nerede?” diye sorar.'],
      q: 'Sabah herkesin kendi sorusunu sorduğu evdeki çatışma hangisidir?', a: 'Varoluş çatışması',
      h: 'Herkes konuşuyor, kimse dinlemiyor.' },
    { id: '12-red', e: '🚫', t: 'Tümden reddetme ve önyargılı çatışma', p: 3,
      s: ['**Tümden reddetmede** inanç ve **fanatizm** gerçeği görmeyi engeller.',
          'Sonuç çoğu zaman karşıt görüşler arasında **kavgadır**.',
          '**Önyargılı çatışmada** kötü gösterilen biri hakkında **iyi düşünemeyiz**.',
          'Önyargılar **sağlıklı düşünmemizi** engeller.'],
      x: ['Tümden reddetme örneği: “Polis her zaman haklıdır.”', 'Önyargı örneği: “Ateş olmayan yerden duman çıkmaz.”'],
      q: '“Ateş olmayan yerden duman çıkmaz” diye düşünmek hangi çatışmaya örnektir?', a: 'Önyargılı çatışma',
      h: 'Fanatik reddeder, önyargılı baştan yargılar.' },
    { id: '12-yogunluk', e: '💢', t: 'Yoğunluk çatışması', p: 4,
      s: ['**Yoğunluk çatışması**, küçük bir anlaşmazlığın **büyümesidir**.',
          'Düşünce farklılığına saygı göstermeyenler küçük konularda bile **sıkıntı** yaşar.',
          'Ortaklar arasındaki küçük bir **terslik** bütün ortaklığı bitirebilir.'],
      q: 'Küçük bir tersliğin bütün ortaklığı bitirmesi hangi çatışmaya örnektir?', a: 'Yoğunluk çatışması',
      h: 'Küçük kıvılcım, büyük yangın.' },
    { id: '12-kismi', e: '🧩', t: 'Kısmi algılama ve alıkoyma', p: 4,
      s: ['**Kısmi algılamada** mesaj tam anlaşılmaz ve alıcı **kendi anlamını** yükler.',
          '**Alıkoyma çatışmasında** mesaj aracılardan geçerken **değişir**.',
          'İşletmelerde **astın** mesajı üste giderken bilinçli ya da bilinçsiz değişebilir.',
          'Alıkoyma görmezden gelinirse çatışmanın **şekli** değişebilir.'],
      x: ['Kısmi algılama örneği: Temel “sempatik” sözünü hakaret sanıp vurur.', 'Alıkoyma örneği: kulaktan kulağa oyunu'],
      q: 'Kulaktan kulağa oyununda mesajın değişmesi hangi çatışmaya benzer?', a: 'Alıkoyma çatışması',
      h: 'Yarım anlarsan kısmi algılama, aracı bozarsa alıkoyma.' },
    { id: '12-neden', e: '❓', t: 'Çatışmanın nedenleri ve biliş', p: 4,
      s: ['Kişilerarası çatışmanın **on bir** nedeni sayılır.',
          '**Biliş**, uyarıcıların algılanması, **depolanması** ve kullanılması sürecidir.',
          'Gördüklerimiz, hatırladıklarımız ve **kalıplaşmış düşüncelerimiz** iletişimi etkiler.',
          'Düşüncelerimiz **gerçekçi** ya da **kalıplaşmış** olabilir.'],
      x: ['Biliş, algı, duygu, bilinçdışı', 'İhtiyaçlar, iletişim becerisi', 'Kişisel ve kültürel faktörler', 'Roller, çevre, mesajın niteliği'],
      q: 'Uyarıcıların algılanması, depolanması, hatırlanması ve kullanılması sürecine ne denir?', a: 'Biliş',
      h: 'Biliş = beynin bilgi işleme süreci.' },
    { id: '12-kalip1', e: '📦', t: 'Kalıplaşmış düşünceler 1', p: 5,
      s: ['**Aşırı genelleme**: Bir olayın **herkes için** geçerli olduğuna inanmak.',
          '**Kutuplaştırma**: Tepkiler uçtadır. “**Ya hep ya hiç**” denir.',
          '**Kişiselleştirme**: Olanları üzerine alıp **alınganlık** göstermek.',
          '**Mutlakçılık**: “Yapılmalı, gelmeli” gibi değişmez kurallarla konuşmak.'],
      x: ['Aşırı genelleme sözcükleri: her zaman, daima, asla'],
      q: '“Her zaman, daima, asla” sözleriyle başlayan düşünce kalıbı hangisidir?', a: 'Aşırı genelleme',
      h: 'Hep, asla, ya hep ya hiç: kalıp alarmı.' },
    { id: '12-kalip2', e: '🗃️', t: 'Kalıplaşmış düşünceler 2', p: 5,
      s: ['**Değiştirme**: İnsanları kendi fikrimize göre **değiştirmek** istemek.',
          '**Aşırı fedakârlık**: Aşırı özverili olmak. Değiştirmenin **tam tersidir**.',
          '**Keşkecilik**: Geçmişteki **pişmanlığı** sürekli dile getirmek.',
          '**Toptancılık**: Bir hata yüzünden **bütün kişiliği** yargılamak.'],
      x: ['Toptancılık örnekleri:', '“Ben bir işe yaramam.”', '“Ben süperim.”', 'İki uç da insanı zor durumda bırakır.'],
      q: 'Tek bir hata yüzünden bütün kişiliği yargılamaya ne denir?', a: 'Toptancılık',
      h: 'Keşke geçmiş, toptan hüküm.' },
    { id: '12-algi', e: '👁️', t: 'Algı, duygu ve bilinçdışı', p: 5,
      s: ['**Algı**, duyusal bilginin alınması, yorumlanması ve **düzenlenmesidir**.',
          'Algı kelimesi Latince “almak” anlamındaki **capere**’den gelir.',
          '**Duyumda** yorumlama yoktur. Algıyı duyumdan ayıran budur.',
          '**Duygu** ile yaşanan samimiyet iletişimin **kalitesini** belirler.',
          '**Bilinçdışı**, beyne yazılanların istem dışı ortaya çıkıp tepkiye yön vermesidir.'],
      q: 'Algı kelimesi hangi Latince kelimeden gelir?', a: 'Capere',
      h: 'Duyum = almak. Algı = alıp yorumlamak.' },
    { id: '12-ihtiyac', e: '🍞', t: 'İhtiyaçlar ve iletişim becerisi', p: 5,
      s: ['İhtiyaçlar **zorunlu** ve **zorunlu olmayan** diye ikiye ayrılır.',
          'Zorunlu ihtiyaçlar yeme, içme, giyinme gibi **yaşam** için gerekenlerdir.',
          'Zorunlu olmayan ihtiyaçlar **hobiler** ve zevkler gibidir.',
          '**İletişim becerisi** olan kişi duruma **çok açıdan** anlam verir.'],
      q: 'Hobiler hangi tür ihtiyaçtır?', a: 'Zorunlu olmayan ihtiyaç',
      h: 'Ekmek zorunlu, hobi keyif.' },
    { id: '12-kisisel', e: '🚬', t: 'Kişisel çatışma', p: 6,
      s: ['**Kişisel çatışma**, insanın **kendisiyle** yaşadığı iç çatışmadır.',
          'Kişi bu çelişkiyi aşmak için **üç** yol izler.',
          'Davranışını değiştirir ya da **tutumunu** değiştirir.',
          'Ya da bir **psikolojik savunma mekanizması** kullanır.'],
      x: ['Sigara örneği:', 'Davranış değişir: sigarayı bırakır.', 'Tutum değişir: “Beni rahatlatıyor” der.', 'Savunma: “Bana bir şey olmaz” der.'],
      q: 'Sigara içen birinin “Bana bir şey olmaz” demesi hangi yoldur?', a: 'Psikolojik savunma mekanizması',
      h: 'Bırak, bahane bul ya da savun.' }
  ],
  pairs: [
    ['Aktif çatışma', 'Geçmişin etkisi'], ['Pasif çatışma', 'Küslük'], ['Varoluş çatışması', 'Herkes kendi sorusunu sorar'], ['Tümden reddetme', 'Fanatizm'],
    ['Önyargılı çatışma', 'Ateş olmayan yerden duman çıkmaz'], ['Yoğunluk çatışması', 'Küçük terslik büyür'], ['Kısmi algılama', 'Temel ve sempatik'], ['Alıkoyma', 'Kulaktan kulağa'],
    ['Toptancılık', 'Ben bir işe yaramam'], ['Capere', 'Almak']
  ]
};

export const rows = `
12|3|Genel|Kişiler arası iletişimde kaç temel çatışma vardır?|Sekiz|Beş|Üç|On|Sekiz temel çatışma vardır.
12|3|Genel|Sekiz temel çatışma sınıflaması kime aittir?|Dökmen|Cüceloğlu|Aristo|Maslow|Bu sınıflama Dökmen’e aittir.
12|3|Aktif|Geçmişte yaşanan olumsuz olayların bugünkü tepkiyi etkilediği çatışma hangisidir?|Aktif çatışma|Pasif çatışma|Varoluş çatışması|Yoğunluk çatışması|Bu aktif çatışmadır.
12|3|Aktif|Aktif çatışmayı önlemek için olaylar nasıl değerlendirilmelidir?|O anki koşullara göre|Geçmişe göre|Söylentilere göre|Hiç değerlendirilmemeli|Olaylar o anki koşullara göre değerlendirilmelidir.
12|3|Pasif|Birbirini seven ama küsmüş insanlar arasındaki çatışma hangisidir?|Pasif çatışma|Aktif çatışma|Alıkoyma çatışması|Önyargılı çatışma|Bu pasif çatışmadır.
12|3|Pasif|Aynı ortamdaki insanların iletişim kurmamasının imkânsız olduğunu söyleyen kimdir?|Cüceloğlu|Dökmen|Gürdal|Özer|Bu görüş Cüceloğlu’na aittir.
12|3|Varoluş|Sabah herkesin kendi derdini sorduğu evdeki çatışma hangisidir?|Varoluş çatışması|Tümden reddetme|Yoğunluk çatışması|Aktif çatışma|Bu varoluş çatışmasıdır.
12|3|Red|“Polis her zaman haklıdır” sözü hangi çatışmaya örnektir?|Tümden reddetme|Kısmi algılama|Pasif çatışma|Varoluş çatışması|Bu tümden reddetmeye örnektir.
12|3|Red|Tümden reddetmede gerçeği görmeyi ne engeller?|İnanç, fanatizm ve sempati|Önceki kanaatleri sorgulama, dikkat ve esnek düşünme|Karşılıklı bilgi toplama, gözlem ve geri bildirim|Dışarıdan kanıt arama, değerlendirme ve tartışma|İnanç ve fanatizm gerçeği görmeyi engeller.|Dinleme, farklı yorumları karşılaştırma ve doğrulama
12|3|Önyargı|“Ateş olmayan yerden duman çıkmaz” düşüncesi hangi çatışmaya örnektir?|Önyargılı çatışma|Yoğunluk çatışması|Alıkoyma çatışması|Pasif çatışma|Bu önyargılı çatışmadır.
12|4|Yoğunluk|Ortaklar arasındaki küçük bir tersliğin ortaklığı bitirmesi hangi çatışmadır?|Yoğunluk çatışması|Varoluş çatışması|Aktif çatışma|Kısmi algılama|Bu yoğunluk çatışmasıdır.
12|4|Kısmi|Mesaj tam anlaşılmayınca alıcının kendi anlamını yüklemesiyle oluşan çatışma hangisidir?|Kısmi algılama çatışması|Alıkoyma çatışması|Pasif çatışma|Yoğunluk çatışması|Bu kısmi algılama çatışmasıdır.
12|4|Alıkoyma|Kulaktan kulağa oyunu hangi çatışmaya örnektir?|Alıkoyma çatışması|Varoluş çatışması|Önyargılı çatışma|Aktif çatışma|Bu alıkoyma çatışmasıdır.
12|4|Alıkoyma|Alıkoyma çatışması işletmelerde ne zaman yaşanır?|Astın mesajı aracılarla üste giderken|Üst yöneticinin astlara mesajı doğrudan ve aracısız aktarması sırasında|İki astın aynı anda birbiriyle yüz yüze konuşması sırasında|Gönderilen ve alınan iletilerin açıkça birbirini doğrulaması sırasında|Mesaj aracılardan geçerken değişir.|Astın üstüyle görüşüp mesajın aynen alındığını teyit etmesi sırasında
12|4|Neden|Aşağıdakilerden hangisi kişilerarası çatışma nedenlerinden biridir?|Biliş|Hava durumu|Boy uzunluğu|Göz rengi|Biliş çatışma nedenlerindendir.
12|4|Biliş|Uyarıcıların algılanması, depolanması ve kullanılması sürecine ne denir?|Biliş|Duygu|İhtiyaç|Rol|Bu biliştir.
12|4|Biliş|Duygu, düşünce ve davranışı etkileyen iki düşünce şekli hangileridir?|Gerçekçi ve kalıplaşmış|Olumlu ve olumsuz|Eski ve yeni|Kısa ve uzun|İki düşünce şekli gerçekçi ve kalıplaşmıştır.
12|5|Kalıp|“Her zaman, daima, asla” sözleriyle başlayan düşünce kalıbı hangisidir?|Aşırı genelleme|Keşkecilik|Değiştirme|Toptancılık|Bu aşırı genellemedir.
12|5|Kalıp|“Ya hep ya hiç” diyenlerin düşünce kalıbı hangisidir?|Kutuplaştırma|Kişiselleştirme|Mutlakçılık|Aşırı fedakârlık|Bu kutuplaştırmadır.
12|5|Kalıp|Olanları üzerine alıp alınganlık göstermeye ne denir?|Kişiselleştirme|Kutuplaştırma|Toptancılık|Keşkecilik|Bu kişiselleştirmedir.
12|5|Kalıp|“Yapılmalı, gelmeli” gibi ifadeler kullananlar hangi kalıptadır?|Mutlakçılık|Keşkecilik|Değiştirme|Aşırı genelleme|Bu mutlakçılıktır.
12|5|Kalıp|İnsanları kendi fikrimize göre değiştirme isteğine ne denir?|Değiştirme|Kişiselleştirme|Mutlakçılık|Toptancılık|Bu değiştirme kalıbıdır.
12|5|Kalıp|Değiştirme kalıbının tam tersi hangisidir?|Aşırı fedakârlık|Toptancılık|Keşkecilik|Kutuplaştırma|Aşırı fedakârlık değiştirmenin tersidir.
12|5|Kalıp|Geçmişteki pişmanlığı sürekli dile getirmeye ne denir?|Keşkecilik|Toptancılık|Mutlakçılık|Kutuplaştırma|Bu keşkeciliktir.
12|5|Kalıp|“Ben bir işe yaramam” düşüncesi hangi kalıba örnektir?|Toptancılık|Kutuplaştırma|Keşkecilik|Değiştirme|Bu toptancılıktır.
12|5|Algı|Algı kelimesi hangi Latince kelimeden gelir?|Capere|Communis|Publicus|Opinion|Algı capere kelimesinden gelir.
12|5|Algı|Algıyı duyumdan ayıran temel etken nedir?|Duyumda yorumlama olmaması|Duyumun daha hızlı olması|Algının sadece gözle olması|Duyumun bilinçli olması|Duyumda yorumlama yoktur.
12|5|Duygu|İletişimin kalitesini ne belirler?|Duygularla yaşanan samimiyet|Konuşmanın uzunluğu|Ses yüksekliği|Kelime sayısı|Duygulardaki samimiyet kaliteyi belirler.
12|5|Bilinçdışı|Beyne yazılanların istem dışı ortaya çıkıp tepkiye yön vermesine ne denir?|Bilinçdışı|Biliş|Algı|Rol|Bu bilinçdışıdır.
12|5|İhtiyaç|Yeme, içme ve giyinme hangi tür ihtiyaçtır?|Zorunlu ihtiyaç|Zorunlu olmayan ihtiyaç|Lüks ihtiyaç|Sosyal ihtiyaç|Bunlar zorunlu ihtiyaçlardır.
12|5|İhtiyaç|Hobiler hangi tür ihtiyaçtır?|Zorunlu olmayan ihtiyaç|Zorunlu ihtiyaç|Fizyolojik ihtiyaç|Güvenlik ihtiyacı|Hobiler zorunlu olmayan ihtiyaçlardır.
12|6|Beceri|İletişim becerisi olan kişi eleştiri karşısında nasıl davranır?|Duruma çok açıdan anlam verir|Hemen kızar|Sadece tek açıdan bakar|Susar|İletişim becerisi çok açıdan bakmayı sağlar.
12|6|Kişisel|İnsanın kendisiyle yaşadığı iç çatışmaya ne denir?|Kişisel çatışma|Pasif çatışma|Alıkoyma çatışması|Yoğunluk çatışması|Bu kişisel çatışmadır.
12|6|Kişisel|Kişisel çatışmayı aşmanın kaç yolu vardır?|Üç|İki|Dört|Beş|Kişi üç yol izler.
12|6|Kişisel|Sigara içen birinin “Bana bir şey olmaz” demesi hangi yoldur?|Psikolojik savunma mekanizması|Davranış değiştirme|Tutum değiştirme|Bilgi edinme|Bu bir savunma mekanizmasıdır.
`;
