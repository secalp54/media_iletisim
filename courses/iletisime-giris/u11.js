// Ünite 11 · Güdüleyici İletişim. Kaynak: iletisime-giris/pdf/unite11.pdf ("p" = PDF sayfası).

export const unit = {
  n: 11,
  title: 'Güdüleyici İletişim',
  short: 'Güdüleme, çatışma, etkin ve ikna edici iletişim',
  color: '#B23A6B',
  e: '🔥',
  cards: [
    { id: '11-gudu', e: '🔥', t: 'Güdü ve ikna', p: 3,
      s: ['**Güdü**, insanı belli bir amaç için **harekete geçiren güçtür**.',
          'Her kademede iletişimin asıl amacı **iknadır**.',
          'İletişimin ikna yeteneği **güdüleyici** olmasına bağlıdır.',
          'Güdülenmiş çalışanın **morali ve iş tatmini** yüksektir.',
          'Güdülenmiş çalışanlarla iletişim **daha kolaydır**.'],
      q: 'İnsanı belli bir amaç için harekete geçiren güce ne denir?', a: 'Güdü',
      h: 'Güdü = içimizdeki motor.' },
    { id: '11-francis', e: '💬', t: 'Clarence Francis', p: 3,
      s: ['**Clarence Francis** yönetimde güdülemenin önemini anlatır.',
          'Bir insanın **zamanını** satın alabilirsiniz.',
          'Ama **inisiyatifini** ve sadakatini satın alamazsınız.',
          'Bunlar satın alınmaz, ancak **kazanılır**.'],
      q: 'Clarence Francis’e göre bir insanın inisiyatifi ve sadakati nasıl elde edilir?', a: 'Satın alınamaz, ancak kazanılır',
      h: 'Zaman satılır, bağlılık kazanılır.' },
    { id: '11-ihtiyac', e: '⚖️', t: 'İhtiyaç, haz ve acı', p: 3,
      s: ['Ruhsal ya da bedensel bir **eksiklik** bir ihtiyaca işaret eder.',
          'İhtiyaç karşılanınca **haz**, karşılanmayınca **acı** verir.',
          'Haz mutluluğun, acı ise **mutsuzluğun** kaynağıdır.',
          'Tatmin olamamanın acısı iç ve dış **çatışmalara** yol açabilir.'],
      q: 'Karşılanmayan ya da ertelenen ihtiyaç ne verir?', a: 'Acı',
      h: 'Doyan ihtiyaç haz, doymayan ihtiyaç acı.' },
    { id: '11-orgut', e: '🏢', t: 'Örgütte güdüleyici iletişim', p: 3,
      s: ['Mesaj **aşağıdan yukarıya**, yukarıdan aşağıya ve **çapraz** engelsiz dolaşmalıdır.',
          'Böyle örgütlerde ilişkiler **içten ve saygılıdır**.',
          'Güdülenmiş işgören, üstü uyarmadan **inisiyatif** kullanır.',
          'Çalışanlar tüm gelişmelerden **haberdar** olur. Belirsizlik kalmaz.',
          'Bilgi sahibi olmak çalışanın **güven ihtiyacını** karşılar.'],
      q: 'Güdüleyici iletişimde çalışanların bilgi sahibi olması hangi ihtiyacı karşılar?', a: 'Güven ihtiyacını',
      h: 'Bilgi her yöne akarsa güven doğar.' },
    { id: '11-savunucu', e: '🛡️', t: 'Çatışmacı iletişim', p: 3,
      s: ['İletişim çatışmaları örgütlerde **savunucu iletişimle** başlar.',
          'Savunucu kişi karşısına **başka bir savunucu** çıkarır.',
          'Savunucu kişi **benlik saygısını** korumaya çalışır.',
          'Kendini nasıl savunacağına odaklandığı için mesajı **doğru değerlendiremez**.'],
      q: 'Örgütlerde iletişim çatışmaları genellikle neyle başlar?', a: 'Savunucu iletişimle',
      h: 'Savunma, savunma doğurur.' },
    { id: '11-kisi', e: '🧍', t: 'Kişi içi ve kişilerarası çatışma', p: 3,
      s: ['**Kişi içi çatışma**, kişinin **kendini anlayamamasından** doğar.',
          'Kişi içi çatışmanın nedeni genellikle **önyargılı** olmaktır.',
          '**Kişilerarası çatışma**, iki ya da daha fazla kişi arasında yaşanır.',
          'Kaynakların paylaşımı ve **rol uyuşmazlıkları** başlıca çatışma kaynağıdır.',
          '**Psikolojik mesafe** de fiziki mesafe gibi bir engeldir.'],
      q: 'Kişi içi çatışma neden kaynaklanır?', a: 'Kişinin kendini anlayamamasından',
      h: 'İçeride kavga: kişi içi. Dışarıda kavga: kişilerarası.' },
    { id: '11-grup', e: '👥', t: 'Gruplar arası, gizli ve açık çatışma', p: 4,
      s: ['**Grup-grup çatışması**, aynı örgütteki grupların anlaşmazlığıdır.',
          'Nedenleri amaç farkı, **çıkar çatışması** ve informel gruplaşmadır.',
          '**Gizli çatışmaya** potansiyel çatışma da denir.',
          '**Açık çatışma**, psikolojik çatışmanın **davranışa** dönüşmesidir.',
          'Gizli çatışma **buz dağının** görünmeyen kısmıdır.'],
      x: ['Her açık çatışmanın altında **gizli** bir çatışma vardır.'],
      q: 'Buz dağının görünmeyen kısmına benzetilen çatışma hangisidir?', a: 'Gizli çatışma',
      h: 'Gizli = suyun altı, açık = suyun üstü.' },
    { id: '11-algi', e: '👁️', t: 'Algılanan ve hissedilen çatışma', p: 4,
      s: ['**Algılanan çatışma**, algılamadaki farklılıklardan doğar.',
          'Mesajın gerçek içeriği ile alıcının verdiği anlam **farklılaşır**.',
          '**Hissedilen çatışma**, duygu ve düşünce düzeyinde yaşanır.'],
      q: 'Mesajın gerçek içeriği ile alıcının verdiği anlamın farklılaşması hangi çatışmaya yol açar?', a: 'Algılanan çatışma',
      h: 'Algıda fark varsa çatışma algılanır.' },
    { id: '11-etkin', e: '🎯', t: 'Etkin iletişim', p: 4,
      s: ['**Etkin iletişim**, amaçlanan anlamı hedefe olabildiğince **tam** iletmektir.',
          'Mesaj önceden iyice **araştırılmalıdır**.',
          'Her iletişimin **doğru bir amacı** olmalıdır.',
          'Mesajın içeriği kadar **tonlamasına** da önem verilmelidir.',
          'İletişim sadece anlatmak için değil, **dinlemek** için de kurulur.'],
      q: 'Etkin iletişimde mesajın içeriği kadar neye önem verilmelidir?', a: 'Tonlamasına',
      h: 'Ne dediğin kadar nasıl dediğin de önemli.' },
    { id: '11-tam', e: '🧩', t: 'Tam iletişim ve etkin iletişim', p: 4,
      s: ['Kaynak ve hedef mesaja **aynı anlamı** verirse bu **tam iletişimdir**.',
          'Tam iletişim etkin iletişim için **gereklidir ama yeterli değildir**.',
          '**Etkin iletişim**, mesajın hedefte **davranış değişikliği** yaratmasıdır.',
          'Etkin iletişim **ikna ve güdünün** sonucunda ortaya çıkar.'],
      q: 'Kaynağın mesajı hedefte davranış değişikliğine neden oluyorsa buna ne denir?', a: 'Etkin iletişim',
      h: 'Tam = anlaşıldı. Etkin = harekete geçirdi.' },
    { id: '11-amac', e: '5️⃣', t: 'İletişim etkinliğinin beş amacı', p: 5,
      s: ['Bir iletişim etkinliğinin **beş** temel amacı vardır.',
          'Asıl amaç alıcının mesaja göre **tepkide bulunmasıdır**.',
          'Örgütte etkinlik için **bürokrasi dilinden** kaçınılmalıdır.',
          'Benzetmeler ve örnekler daha **samimi** ilişki doğurur.',
          'İletişim etkinliğinde **tekrarların** önemi büyüktür.'],
      x: ['1. Mesajı kodlamak ve iletmek', '2. Kodu çözmek ve filtre etmek', '3. Algılamak ve değerlendirmek', '4. Mesajı kabul etmek', '5. Mesaja göre harekete geçmek'],
      q: 'Örgüt içi iletişimde etkinlik için hangi dilden kaçınılmalıdır?', a: 'Bürokrasi dilinden',
      h: 'Kodla, çöz, algıla, kabul et, harekete geç.' },
    { id: '11-ikna', e: '🤝', t: 'İkna edici iletişim', p: 5,
      s: ['İnsanlar davranışları **güçle** ya da **iknayla** değiştirir.',
          'Formel ilişkiler daha çok **güce**, informel ilişkiler **iknaya** dayanır.',
          'İkna davranış değiştirmede **daha kalıcıdır**.',
          'İknanın temelinde inandırma, inandırmanın temelinde **güvenirlik** vardır.'],
      x: ['İngiliz atasözü:', 'Bir atı zorla suya götürebilirsin ama zorla su içiremezsin.'],
      q: 'İknanın temelinde inandırma vardır. İnandırmanın temelinde ne vardır?', a: 'Güvenirlik',
      h: 'Zorla su içirilmez, ikna edilir.' },
    { id: '11-aristo', e: '🏛️', t: 'Aristo ve iknanın amaçları', p: 6,
      s: ['**Aristo** iletişimi “ikna etmenin bütün uygun anlamları” diye tanımlar.',
          '**Kendine güveni az** olan insanlar daha kolay ikna olur.',
          'İkna sürecinin **üç** temel amacı vardır.',
          '**Tutum** bir davranış değildir, sadece davranış **ön eğilimidir**.'],
      x: ['1. Alıcıda yeni bir tutum oluşturmak', '2. Tutumun şiddetini artırmak', '3. Alıcının tutumunu değiştirmek'],
      q: 'Araştırmalara göre hangi insanlar daha kolay ikna olur?', a: 'Kendine güveni az olanlar',
      h: 'Yeni tutum, güçlü tutum, değişen tutum.' }
  ],
  pairs: [
    ['Güdü', 'Harekete geçiren güç'], ['Clarence Francis', 'Sadakat satın alınmaz'], ['Savunucu iletişim', 'Çatışmanın başlangıcı'], ['Gizli çatışma', 'Potansiyel çatışma'],
    ['Açık çatışma', 'Davranışa dönüşen çatışma'], ['Tam iletişim', 'Aynı anlam'], ['Etkin iletişim', 'Davranış değişikliği'], ['Aristo', 'İkna etmenin uygun anlamları'],
    ['Tutum', 'Davranış ön eğilimi'], ['İnandırma', 'Güvenirliğe dayanır']
  ]
};

export const rows = `
11|3|Güdü|İnsanı belli bir amaç için harekete geçiren güce ne denir?|Güdü|Tutum|Algı|Engel|Bu güç güdüdür.
11|3|Güdü|Her kademede iletişimin asıl amacı nedir?|İkna|Eğlence|Bilgi saklamak|Denetim|İletişimin asıl amacı iknadır.
11|3|Güdü|İletişimin ikna yeteneği neye bağlıdır?|Güdüleyici olmasına|Uzun olmasına|Yazılı olmasına|Resmî olmasına|İkna yeteneği güdüleyici olmaya bağlıdır.
11|3|Güdü|“Bir insanın inisiyatifini satın alamazsınız” diyen kimdir?|Clarence Francis|Aristo|Maslow|Taylor|Bu söz Clarence Francis’e aittir.
11|3|Güdü|Clarence Francis’e göre sadakat nasıl elde edilir?|Ancak kazanılır|Satın alınır|Emirle sağlanır|Kanunla sağlanır|Sadakat satın alınamaz, ancak kazanılır.
11|3|İhtiyaç|İhtiyaç tatmin edildiğinde ne verir?|Haz|Acı|Korku|Öfke|Tatmin edilen ihtiyaç haz verir.
11|3|İhtiyaç|Tatmin olamamanın doğurduğu acı neye neden olabilir?|İç ve dış çatışmalara|Mutluluğa|Başarıya|Huzura|Bu acı çatışmalara yol açabilir.
11|3|Örgüt|Güdüleyici iletişimde mesaj nasıl dolaşmalıdır?|Aşağıdan yukarıya, yukarıdan aşağıya ve çapraz|Sadece üst yönetimden astlara giden dikey hat üzerinden|Yalnızca astların üst yönetime bildirim yaptığı hat üzerinden|Sadece aynı kademedeki çalışma arkadaşları arasında|Mesaj her yönde engelsiz dolaşmalıdır.|Yukarıdan aşağıya ve çapraz, ama geri bildirim yolu olmadan
11|3|Örgüt|Güdülenmiş işgören üstleri uyarmadan ne yapar?|İnisiyatifini kullanır|İşi bırakır|Şikâyet eder|Bekler|Güdülenmiş işgören inisiyatif kullanır.
11|3|Örgüt|Örgütte olup bitenler hakkında bilgi sahibi olmak hangi ihtiyacı karşılar?|Güven ihtiyacını|Beslenme ihtiyacını|Uyku ihtiyacını|Eğlence ihtiyacını|Bilgi sahibi olmak güven ihtiyacını karşılar.
11|3|Çatışma|Örgütlerde iletişim çatışmaları genellikle neyle başlar?|Savunucu iletişimle|Etkin iletişimle|Güdüleyici iletişimle|Sözsüz iletişimle|Çatışmalar savunucu iletişimle başlar.
11|3|Çatışma|Savunucu iletişimde kişi neyi korumaya çalışır?|Benlik saygısını|Maaşını|Masasını|Takvimini|Savunucu kişi benlik saygısını korur.
11|3|Çatışma|Kişinin kendini anlayamamasından kaynaklanan çatışma hangisidir?|Kişi içi çatışma|Gruplar arası çatışma|Açık çatışma|Hissedilen çatışma|Bu kişi içi çatışmadır.
11|3|Çatışma|Kişi içi çatışmanın nedeni genellikle nedir?|Önyargılı olmak|Zengin olmak|Uzun boylu olmak|Çok uyumak|Kişi içi çatışma genellikle önyargıdan doğar.
11|3|Çatışma|Örgütsel kaynakların paylaşımı ve rol uyuşmazlıkları hangi çatışmanın kaynağıdır?|Kişilerarası çatışma|Kişi içi çatışma|Hissedilen çatışma|Gizli çatışma|Bunlar kişilerarası çatışma kaynağıdır.
11|4|Çatışma|Aynı örgütteki grupların anlaşmazlığından doğan çatışma hangisidir?|Grup-grup çatışması|Kişi içi çatışma|Hissedilen çatışma|Kişi-grup çatışması|Bu grup-grup çatışmasıdır.
11|4|Çatışma|Potansiyel çatışma olarak da adlandırılan çatışma hangisidir?|Gizli çatışma|Açık çatışma|Algılanan çatışma|Kişilerarası çatışma|Gizli çatışmaya potansiyel çatışma denir.
11|4|Çatışma|Psikolojik çatışmanın davranış boyutuna ulaşmasına ne denir?|Açık çatışma|Gizli çatışma|Kişi içi çatışma|Algılanan çatışma|Bu açık çatışmadır.
11|4|Çatışma|Buz dağının görünmeyen kısmı hangi çatışmaya benzetilir?|Gizli çatışma|Açık çatışma|Grup çatışması|Hissedilen çatışma|Gizli çatışma buz dağının görünmeyen kısmıdır.
11|4|Çatışma|Algılamadaki farklılıklar sonucu ortaya çıkan çatışma hangisidir?|Algılanan çatışma|Hissedilen çatışma|Açık çatışma|Grup çatışması|Bu algılanan çatışmadır.
11|4|Çatışma|Duygu ve düşünce düzeyinde yaşanan çatışma hangisidir?|Hissedilen çatışma|Algılanan çatışma|Açık çatışma|Grup çatışması|Bu hissedilen çatışmadır.
11|4|Etkin|Etkin iletişimde mesajın içeriği kadar neye önem verilmelidir?|Tonlamasına|Kâğıdına|Rengine|Uzunluğuna|Tonlamaya da önem verilmelidir.
11|4|Etkin|Kaynak ve hedefin mesaja aynı anlamı vermesine ne denir?|Tam iletişim|Etkin iletişim|Çatışmacı iletişim|Savunucu iletişim|Bu tam iletişimdir.
11|4|Etkin|Tam iletişim ile etkin iletişim arasındaki ilişki nedir?|Tam iletişim gereklidir ama yeterli değildir|Tam iletişim gereksizdir|İkisi aynıdır|Etkin iletişim tam iletişimin parçasıdır|Tam iletişim gerekli ama yeterli değildir.
11|4|Etkin|Etkin iletişim nedir?|Mesajın hedefte davranış değişikliği yaratması|Mesajın hiç anlaşılmaması|Mesajın sadece duyulması|Mesajın yazılı olması|Etkin iletişim davranış değişikliği yaratır.
11|4|Etkin|Etkin iletişim neyin sonucunda ortaya çıkar?|İkna ve güdünün|Korku ve baskının|Gürültünün|Tesadüfün|Etkin iletişim ikna ve güdünün sonucudur.
11|5|Etkin|Aşağıdakilerden hangisi iletişim etkinliğinin beş amacından biridir?|Mesaj doğrultusunda alıcının harekete geçmesi|Mesajın gizlenmesi|Kaynağın susması|Mesajın unutulması|Harekete geçmek beş amaçtan biridir.
11|5|Etkin|Örgüt içi iletişimde etkinlik için hangi dilden kaçınılmalıdır?|Bürokrasi dilinden|Günlük dilden|Benzetmelerden|Örneklerden|Bürokrasi dilinden kaçınılmalıdır.
11|5|Etkin|Daha samimi ilişkinin doğmasına ne yardımcı olur?|Benzetmeler, örnekler ve mecazlar|Resmî yazılar|Uzun raporlar|Teknik terimler|Benzetme ve örnekler samimiyet yaratır.
11|5|Etkin|İletişim etkinliğinde neyin önemi büyüktür?|Tekrarların|Sessizliğin|Gizliliğin|Hızın|Tekrarların önemi büyüktür.
11|5|İkna|İnsanlar başkalarının davranışlarını hangi iki yolla değiştirir?|Güç ve ikna|Para ve tehdit|Yazı ve resim|Ses ve görüntü|Davranış güç ya da iknayla değişir.
11|5|İkna|İnformel ilişkilerde davranışı etkilemek neyle olur?|İkna ile|Yasa ile|Ceza ile|Emir ile|İnformel ilişkilerde etkileme iknayla olur.
11|5|İkna|“Bir atı zorla suya götürebilirsin ama zorla su içiremezsin” hangi atasözüdür?|İngiliz atasözü|Türk atasözü|Çin atasözü|Arap atasözü|Bu bir İngiliz atasözüdür.
11|5|İkna|İnandırmanın temelinde ne vardır?|Güvenirlik|Korku|Para|Güç|İnandırmanın temelinde güvenirlik vardır.
11|6|İkna|İletişimi “ikna etmenin bütün uygun anlamları” diye tanımlayan kimdir?|Aristo|Platon|Sokrates|Francis|Bu tanım Aristo’ya aittir.
11|6|İkna|Araştırmalara göre kimler daha kolay ikna olur?|Kendine güveni az olanlar|Kendine güveni çok olanlar|Yaşlılar|Yöneticiler|Kendine güveni az olanlar daha kolay ikna olur.
11|6|İkna|Aşağıdakilerden hangisi ikna sürecinin üç amacından biridir?|Alıcıda yeni bir tutum oluşturmak|Alıcıyı susturmak|Alıcıyı korkutmak|Mesajı saklamak|Yeni tutum oluşturmak bir amaçtır.
11|6|İkna|Tutum nedir?|Davranış ön eğilimi|Davranışın kendisi|Bir duygu|Bir kural|Tutum davranış değil, davranış ön eğilimidir.
`;
