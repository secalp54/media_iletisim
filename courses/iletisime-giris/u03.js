// Ünite 3 · Kodlama. Kaynak: iletisime-giris/pdf/MI101_unite3.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Kodlama',
  short: 'Kodlama, kanal, alıcı',
  color: '#6A4FB3',
  e: '🔐',
  cards: [
    { id: '3-kodlama', e: '🔐', t: 'Kodlama nedir?', p: 3,
      s: ['Kodlamanın diğer adı **şifrelemedir**.',
          'Bilgiyi, düşünceyi ve duyguyu iletilmeye hazır bir **mesaja** çevirmeye **kodlama** denir.',
          'Mesaj, kanala uygun **simgelerle** taşınabilir bir biçime çevrilir.',
          'Kodlama basit bir el hareketinden karmaşık bir **matematik formülüne** kadar geniş bir alanı kapsar.',
          'Kodlamayı **kaynak** yapar.'],
      x: ['Örnek: Sevincini anlatmak için gülümsersin. Gülümseme senin kodundur.'],
      q: 'Bilgi, düşünce ve duygunun iletilmeye hazır bir mesaja dönüştürülmesine ne denir?', a: 'Kodlama',
      h: 'Kodlama = paketleme. Düşünceyi kutuya koyarsın.' },
    { id: '3-simge', e: '🔣', t: 'Simge, yani sinyal', p: 3,
      s: ['**Simge**, yani sinyal, mesajı iletmek için verilen **fiziksel biçimdir**.',
          'Simgenin içerikle ya da anlamla **hiçbir ilgisi yoktur**.',
          'Simge sadece mesajın fiziksel varlığını gösterir.',
          'Kaynak düşüncelerini alıcının **anlayabileceği** simgelerle kodlar.'],
      q: 'Mesajı iletmek için verilen fiziksel biçime ne denir?', a: 'Simge, yani sinyal',
      h: 'Simge = zarf. İçindeki mektup değil, sadece kâğıt.' },
    { id: '3-kodacma', e: '🔓', t: 'Kod açma', p: 3,
      s: ['Mesajın yorumlanıp **anlamlı** şekilde algılanmasına **kod açma** denir.',
          'Mesajlar ancak kod açma yoluyla **anlam kazanır**.',
          'Kod açmayı **alıcı** yapar.',
          'Kod açmada **ortak bir dil** kullanmak şarttır.'],
      x: ['Kaynak kodlar. Alıcı kodu açar.'],
      q: 'Kodlamayı ve kod açmayı kim yapar?', a: 'Kodlamayı kaynak, kod açmayı alıcı yapar',
      h: 'Kaynak kilitler, alıcı açar.' },
    { id: '3-referans', e: '⭕', t: 'Referans, yani izafet çerçevesi', p: 3,
      s: ['Alıcı ile kaynağın mesaja **aynı anlamı** vermesine **referans çerçevesi** denir.',
          'Diğer adı **izafet çerçevesidir**.',
          'Bu çerçeve, **ortak yaşantı** ve deneyimlerin bir yansımasıdır.',
          'İki kişinin çerçevelerinin **kesiştiği alan**, iletişimin gerçekleştiği alandır.'],
      x: ['Örnek: İki futbolcu “ofsayt” der. İkisi de aynı şeyi anlar.', 'Futbolu bilmeyen biri ise bu kelimeyi anlamaz.'],
      q: 'Alıcı ile kaynağın mesaja aynı anlamı vermesine ne denir?', a: 'Referans veya izafet çerçevesi',
      h: 'İki daire düşün. Kesiştikleri yerde iletişim olur.' },
    { id: '3-etkinlik', e: '🎯', t: 'Tam iletişim ve etkin iletişim', p: 3,
      s: ['İletişim, mesaj alıcıya **ulaşınca** gerçekleşir.',
          'İletişimin **etkinliği**, mesajın anlamının ve etkisinin alıcıya tam geçmesiyle ölçülür.',
          'Gerçek etkinlik, alıcıda **istenen davranışın** sağlanmasıyla olur.',
          'Bu, alıcının mesaja ve kaynağa karşı **tutumuna** da bağlıdır.'],
      x: ['Kaynak “A” düşüncesini gönderir.', 'Alıcı “A” olarak anlarsa iletişim **tamdır**.', 'Alıcı istenen davranışı da gösterirse iletişim **etkindir**.', 'Alıcı “B” ya da “C” olarak anlarsa iletişim tam olmaz.'],
      q: 'Gerçek iletişim etkinliği ne zaman gerçekleşir?', a: 'Hedefte, yani alıcıda istenen davranış sağlandığında',
      h: 'Tam = doğru anladı. Etkin = doğru anladı ve yaptı.' },
    { id: '3-kanal', e: '🛤️', t: 'Kanal', p: 4,
      s: ['**Kanal**, sinyali taşıyan herhangi bir **fiziksel araçtır**.',
          'Kanal, mesajın göndericiden alıcıya iletildiği **yoldur**.',
          'Kanal, kaynak ile alıcı arasındaki **bağdır**.',
          'Mesajın bozulmadan iletilmesi **uygun** bir kanalla mümkündür.'],
      x: ['Fiziksel kanal: sesimiz, bedenimiz', 'Teknik kanal: telefon', 'Toplumsal kanal: okullar, gazeteler'],
      q: 'Kanal kaç türlü olabilir?', a: 'Fiziksel, teknik ve toplumsal',
      h: 'Kanal = yol. Araba için karayolu, tren için ray.' },
    { id: '3-kanalornek', e: '📡', t: 'Kanal örnekleri', p: 5,
      s: ['Görsel sinyalleri **ışık dalgaları**, ses sinyallerini **hava dalgaları** taşır.',
          'Sözlü iletişimde kanal **havadır**.',
          'Telefon görüşmesinde kanal **telefon kablolarıdır**.',
          'Radyo ve televizyonda kanal **frekanslardır**.',
          'İnsanın **beş duyu organı** da onun iletişim kanallarıdır.'],
      x: ['Mükemmel bir karayolu otomobil için önemlidir.', 'Ama tren için bir anlam ifade etmez.', 'Mesaj için de uygun kanal seçilmelidir.'],
      q: 'Radyo ve televizyonda iletişim kanalı nedir?', a: 'Frekanslar',
      h: 'Konuşma: hava. Telefon: kablo. Radyo, TV: frekans.' },
    { id: '3-resmi', e: '🏢', t: 'Resmi ve gayri resmi kanallar', p: 4,
      s: ['Yönetimin belirlediği iletişim kanalları **ikiye** ayrılır.',
          'Bunlar **resmi** kanallar ve **gayri resmi** kanallardır.',
          'Gayri resmi, yani resmi olmayan demektir.'],
      x: ['✅ Resmi: emir komuta zinciri, intranet, öneri ve şikâyet kutuları, şirket dergisi, işletme toplantıları', '💬 Gayri resmi: dedikodu, söylenti, işletme dışı gruplaşmalar, yöneticinin çalışanla resmi olmayan sohbeti'],
      q: 'Dedikodu ve söylenti hangi tür iletişim kanalına örnektir?', a: 'Gayri resmi iletişim kanalına',
      h: 'Toplantı = resmi. Çay ocağı sohbeti = gayri resmi.' },
    { id: '3-alici', e: '👂', t: 'Alıcı', p: 5,
      s: ['Kodlanmış mesajı alan ve **kodunu açan** kişiye **alıcı** denir.',
          'Alıcı bir kişi, bir grup ya da bir **kitle** olabilir.',
          'Alıcı ya iletişimi bitirir ya da kendisi mesaj gönderip **kaynak** olur.',
          'Alıcının iletişim yeteneği becerisine, tutumuna, tecrübesine ve bilgisine bağlıdır.'],
      q: 'Kodlanmış mesajı alan ve kodunu açan kişiye ne denir?', a: 'Alıcı',
      h: 'Alıcı = kilidi açan anahtar.' },
    { id: '3-aktif', e: '🤫', t: 'Aktif dinleyici olmak', p: 5,
      s: ['İletişimin tam ve etkin olması için alıcı **aktif bir dinleyici** olmalıdır.',
          'Alıcının göndericiye karşı **tutumu** aktif dinlemeyi engelleyebilir.',
          'Göndericiye **güveni** ve inancı da aktif dinlemeyi engelleyebilir.',
          'Ön yargı ve algılama hatası mesajın **farklı** anlaşılmasına yol açar.'],
      x: ['Aktif dinleyicinin dört özelliği:', '1. **Etkin sessizlik** içinde olur.', '2. Ön yargılardan ve genellemelerden uzak durur.', '3. Göndericiye **sempati** gösterir.', '4. Sabırlıdır, **sözü kesmez**.'],
      q: 'Aşağıdakilerden hangisi aktif dinleyicinin özelliklerinden biridir?', a: 'Sabırlı olması ve konuşmacının sözünü kesmemesi',
      h: 'Aktif dinleyici: sus, yargılama, sempati göster, sözü kesme.' },
    { id: '3-ozellik', e: '📋', t: 'Etkin iletişim için alıcının beş özelliği', p: 5,
      s: ['Etkin bir iletişim için alıcının taşıması gereken **beş özellik** vardır.',
          'Bilgili alıcıya **daha kısa**, bilgisiz alıcıya **daha uzun** mesaj gönderilir.',
          '**Seçicilik**, mesajın kaynağın istediği gibi algılanmasını engeller.',
          'İşletmelerde iletişim karşılıklıdır. Bu yüzden alıcı zaman zaman **kaynak** olur.'],
      x: ['1. Mesajı **algılayabilmeli**.', '2. **Bilgili** olmalı ve geri beslemeye sahip olmalı.', '3. **Seçici olmamalı**.', '4. Bulunduğu **düzleme** uyabilmeli.', '5. **Kaynak olma** özelliği taşımalı.'],
      q: 'Etkin iletişim için alıcı nasıl olmamalıdır?', a: 'Seçici olmamalıdır',
      h: 'ABSDK: Algıla, Bilgili ol, Seçme, Düzleme uy, Kaynak ol.' },
    { id: '3-algi', e: '👁️', t: 'Algılama ve filtre', p: 6,
      s: ['Mesajın anlam taşıması için önce verilerin **algılanması** gerekir.',
          'Bunun için önce mesaj **filtre** edilir.',
          '**Filtre**, kaynağın ve alıcının mesajları **değerlendirmesidir**.',
          '**Algı**, kişinin bir bilgiyi duyması, düzenlemesi, anlaması ve değerlendirmesidir.',
          'Kişinin beklentileri ve geçmişi algıyı etkiler. Bu yüzden insanlar **aynı mesajı farklı** yorumlar.'],
      q: 'Kaynak ve alıcının mesajları değerlendirmesine ne denir?', a: 'Filtre',
      h: 'Filtre = süzgeç. Herkesin süzgeci farklı.' },
    { id: '3-faktor', e: '⚖️', t: 'Algılamada dışsal ve içsel faktörler', p: 6,
      s: ['Algılama farklılığı iki unsura bağlıdır: **dışsal** ve **içsel** faktörler.',
          'Dışsal faktörler mesajın kendisinden gelir.',
          'İçsel faktörler kişinin içinden gelir.'],
      x: ['🌍 Dışsal: yoğunluk, sıklık, hareketlilik, tekrarlama, yenilik, benzerlik, farklılık', '🧠 İçsel: ihtiyaçlar, amaçlar, motivasyon, inançlar, değerler, tutumlar, beklentiler, geçmiş tecrübeler, alışkanlıklar', 'Mevlana: “Sen ne kadar bilirsen bil, senin bildiğin başkasının anladığı kadardır.”'],
      q: 'Aşağıdakilerden hangisi algılamada içsel bir faktördür?', a: 'Geçmiş tecrübeler',
      h: 'Dışsal = mesajın sesi, rengi. İçsel = benim kalbim, aklım.' }
  ],
  pairs: [
    ['Kodlama', 'Kaynak yapar'], ['Kod açma', 'Alıcı yapar'], ['Simge', 'Mesajın fiziksel biçimi'], ['Referans çerçevesi', 'Aynı anlamı verme'],
    ['Telefon', 'Teknik kanal'], ['Dedikodu', 'Gayri resmi kanal'], ['Filtre', 'Mesajı değerlendirme'], ['Yenilik, tekrarlama', 'Dışsal faktör']
  ]
};

export const rows = `
3|3|Kodlama|Bilginin, düşüncenin ve duygunun iletilmeye hazır mesaja dönüştürülmesine ne denir?|Kodlama|Kod açma|Geri bildirim|Gürültü|Bu işleme kodlama, yani şifreleme denir.
3|3|Kodlama|Kodlamanın diğer adı nedir?|Şifreleme|Çözümleme|Filtreleme|Algılama|Kodlama şifreleme olarak da adlandırılır.
3|3|Kodlama|Kodlama hangi alanı kapsar?|Basit el hareketinden karmaşık matematik formülüne kadar|Yalnız dil kurallarına uyan yazılı cümleleri kapsar|Yalnız görsel simgelerin bir dizgeye çevrilmesiyle sınırlıdır|Konuşulan seslerin kayda alınmasıyla sınırlı bir işlemdir|Kodlama çok geniş bir alanı kapsar.|Sözlü ifadeleri kapsar ancak sayı ve işaret sistemlerini dışarıda bırakır
3|3|Simge|Mesajı iletmek için verilen fiziksel biçime ne denir?|Simge, yani sinyal|Kanal|Filtre|Alıcı|Simge mesajın fiziksel biçimidir.
3|3|Simge|Simgenin mesajın içeriğiyle ilişkisi nedir?|Hiçbir ilgisi yoktur|Anlamın kendisidir|İçeriği belirler|Anlamı değiştirir|Simge sadece mesajın fiziksel varlığını ifade eder.
3|3|Kod açma|Mesajın yorumlanarak anlamlı şekilde algılanmasına ne denir?|Kod açma|Kodlama|Kanal|Simge|Bu işleme kod açma denir.
3|3|Kod açma|Kod açmayı kim yapar?|Alıcı|Kaynak|Kanal|Gürültü|Kodlamayı kaynak, kod açmayı alıcı yapar.
3|3|Kod açma|Kod açmada ne kullanmak şarttır?|Ortak bir dil|Yabancı dil|Sadece resim|Sadece işaret|Kod açmada ortak bir dil kullanmak şarttır.
3|3|Referans|Alıcı ile kaynağın mesaja aynı anlamı vermesine ne denir?|Referans veya izafet çerçevesi|Gürültü|Kanal|Seçicilik|Buna referans veya izafet çerçevesi denir.
3|3|Referans|İletişimin gerçekleştiği alan hangisidir?|Bireylerin izafet çerçevelerinin kesiştiği alan|Kaynağın tek başına bildiği alan|Alıcının bilmediği alan|Kanalın dışındaki alan|İzafet çerçevelerinin kesiştiği alan iletişimin gerçekleştiği alandır.
3|3|Etkinlik|Gerçek iletişim etkinliği ne zaman gerçekleşir?|Hedefte istenen davranış sağlandığında|Mesaj yazıldığında|Kanal seçildiğinde|Kaynak konuştuğunda|Gerçek etkinlik, hedefte istenen davranışın sağlanmasıyla olur.
3|3|Etkinlik|Kaynak “A” düşüncesini gönderir, alıcı “A” olarak alırsa iletişim nasıldır?|Tamdır|Eksiktir|Gürültülüdür|Başarısızdır|Alıcı mesajı aynı düşünceyle alırsa iletişim tamdır.
3|3|Etkinlik|Kaynağın beklediği davranışın gerçekleşmesi neye bağlıdır?|Mesajın tam alınmasına ve alıcının tutumuna|Kanalı hızlandırmaya ve mesajın uzunluğunu artırmaya|Kaynağın ses yüksekliğine ve fiziksel ortama|Mesajın tekrarına ve alıcının mesajı yorumlamamasına|Mesajın tam alınması ve alıcının mesaja ve kaynağa tutumu belirleyicidir.|Mesajın alınmasına gerek kalmadan kaynağın tutumuna
3|4|Kanal|Sinyali taşıyan herhangi bir fiziksel araca ne denir?|Kanal|Kod|Alıcı|Filtre|Kanal sinyali taşıyan fiziksel araçtır.
3|4|Kanal|Telefon hangi tür kanala örnektir?|Teknik|Fiziksel|Toplumsal|Gayri resmi|Telefon teknik bir kanaldır.
3|4|Kanal|Okullar ve gazeteler hangi tür kanala örnektir?|Toplumsal|Fiziksel|Teknik|Biyolojik|Okullar ve gazeteler toplumsal kanaldır.
3|4|Kanal|Sesimiz ve bedenimiz hangi tür kanala örnektir?|Fiziksel|Teknik|Toplumsal|Resmi|Sesimiz ve bedenimiz fiziksel kanaldır.
3|5|Kanal|Sözlü iletişimde kanal nedir?|Hava|Kablo|Frekans|Kâğıt|Sözlü iletişimde kanal havadır.
3|5|Kanal|Radyo ve televizyonda kanal nedir?|Frekanslar|Hava|Kâğıt|Sinir sistemi|Radyo ve televizyonda kanal frekanslardır.
3|5|Kanal|İnsanın iletişim kanalları nelerdir?|Beş duyu organı|Kaynak, kanal ve alıcı|Sözcük, cümle ve noktalama işaretleri|Jest, mimik ve beden duruşu|İnsanın beş duyu organı onun iletişim kanallarıdır.|Yazı, konuşma ve görsel simgeler
3|4|Kanallar|Aşağıdakilerden hangisi resmi iletişim kanalıdır?|Emir komuta zinciri|Dedikodu|Söylenti|İşletme dışı gruplaşma|Emir komuta zinciri resmi bir kanaldır.
3|4|Kanallar|Aşağıdakilerden hangisi gayri resmi iletişim kanalıdır?|Dedikodu|Şirket dergisi|İşletme toplantısı|Öneri kutusu|Dedikodu gayri resmi bir kanaldır.
3|5|Alıcı|Kodlanmış mesajı alan ve kodunu açan kişiye ne denir?|Alıcı|Kaynak|Kanal|Kodlayıcı|Bu kişiye alıcı denir.
3|5|Alıcı|Alıcı mesaj gönderdiğinde hangi konuma geçer?|Kaynak|Kanal|Gürültü|Filtre|Alıcı mesaj gönderirse kaynak konumuna geçer.
3|5|Aktif dinleme|İletişimin tam ve etkin olması için alıcı nasıl olmalıdır?|İyi ve aktif bir dinleyici|Pasif ve ilgisiz|Sürekli konuşan|Ön yargılı|Alıcı iyi ve aktif bir dinleyici olmalıdır.
3|5|Aktif dinleme|Aşağıdakilerden hangisi aktif dinleyicinin özelliği değildir?|Konuşmacının sözünü kesmek|Etkin sessizlik|Sempati göstermek|Ön yargısız olmak|Aktif dinleyici sabırlıdır ve sözü kesmez.
3|5|Aktif dinleme|Aşağıdakilerden hangisi aktif dinlemeyi engelleyen unsurlardandır?|Alıcının göndericiye karşı tutumu|Etkin sessizlik|Sabır|Sempati|Alıcının tutumu ve güveni aktif dinlemeyi engelleyebilir.
3|5|Özellikler|Konusunda bilgili bir alıcıya nasıl mesaj gönderilir?|Daha kısa|Daha uzun ve açıklamalı|Hiç mesaj gönderilmez|Sadece resimli|Bilgili birine daha kısa mesaj gönderilir.
3|5|Özellikler|Etkin iletişim için alıcı nasıl olmamalıdır?|Seçici|Bilgili|Algılayabilen|Düzleme uyabilen|Seçicilik mesajın doğru algılanmasını engeller.
3|5|Özellikler|Alıcının kaynak olma özelliğini taşıması neden gereklidir?|İletişimin sürekliliği için|Mesajı kısaltmak için|Kanalı değiştirmek için|Gürültüyü artırmak için|İletişimin sürekliliği için alıcı zaman zaman kaynak olur.
3|6|Algılama|Kaynak ve alıcının mesajları değerlendirmesine ne denir?|Filtre|Kanal|Simge|Gürültü|Filtre, mesajların değerlendirilmesidir.
3|6|Algılama|Kişinin bir bilgiyi duyması, organize etmesi, anlaması ve değerlendirmesine ne denir?|Algı|Kodlama|Kanal|Geri bildirim|Bu tanım algıya aittir.
3|6|Algılama|Aşağıdakilerden hangisi algılamada dışsal bir faktördür?|Tekrarlama|İhtiyaçlar|Değerler|Beklentiler|Yoğunluk, sıklık, tekrarlama ve yenilik dışsal faktörlerdir.
3|6|Algılama|Aşağıdakilerden hangisi algılamada içsel bir faktördür?|Motivasyon|Yoğunluk|Hareketlilik|Yenilik|İhtiyaçlar, amaçlar ve motivasyon içsel faktörlerdir.
3|6|Algılama|“Sen ne kadar bilirsen bil, senin bildiğin başkasının anladığı kadardır” sözü kime aittir?|Mevlana|Yunus Emre|Ziya Paşa|Namık Kemal|Bu söz Mevlana’ya aittir ve algılamanın önemini anlatır.
`;
