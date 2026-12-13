// Ünite 1 · İletişim Kavramı ve Anlamı. Kaynak: iletisime-giris/pdf/MI101_unite1.pdf ("p" = PDF sayfası).

export const unit = {
  n: 1,
  title: 'İletişim Kavramı ve Anlamı',
  short: 'İletişim nedir?',
  color: '#0F8A78',
  e: '💬',
  cards: [
    { id: '1-tanim', e: '📨', t: 'İletişim nedir?', p: 3,
      s: ['İletişim, **kaynaktan hedefe** mesaj aktarma sürecidir.',
          'Başka bir tanım: İletişim, iki birim arasındaki **bilgi, duygu ve düşünce alışverişidir**.',
          'İletişim, sembollerle anlamların iletilmesidir.',
          'İnsan, kendini sosyal bir varlık olarak ifade etmek için iletişim kurmak **zorundadır**.'],
      x: ['Süreç üç parçalıdır: **Kaynak**, **İleti** ve **Alıcı**.',
          'Örnek: Arkadaşına mesaj yazarsın. Sen kaynaksın. Mesaj iletidir. Arkadaşın alıcıdır.'],
      q: 'İletişimin en kısa tanımı nedir?', a: 'Kaynaktan hedefe mesaj aktarımı sürecidir',
      h: 'K-İ-A: Kaynak, İleti, Alıcı. Mesaj bir yerden çıkar, bir yere varır.' },
    { id: '1-davranis', e: '🧍', t: 'Susmak da iletişimdir', p: 3,
      s: ['İnsan çevresiyle iletişim kurarak yaşar.',
          'Her davranışı kendini ifade eder: **konuşması**, **susması**, duruşu ve oturma biçimi.',
          'Yani insan, her davranışıyla çevresine **mesaj iletir**.',
          'İletişim **yalnızca sözel** bir süreç değildir.',
          'İnsanın insanla ilişki kurduğu her yerde ve her durumda iletişim vardır.'],
      q: 'İletişim yalnızca sözlü bir süreç midir?', a: 'Hayır, duruş, susma gibi her davranış da mesaj iletir',
      h: 'Susmak bile bir cevaptır. Kollarını kavuşturmak da bir mesajdır.' },
    { id: '1-communis', e: '🔤', t: 'Kelimenin kökü: communis', p: 3,
      s: ['İletişim kelimesi **communis** kelimesinden türetilmiştir.',
          '**Commun**, ortak demektir.',
          'Bu yüzden iletişim için **ortak anlamlı** semboller ve kavramlar gerekir.',
          'Batı dillerindeki karşılığı **communication** kelimesidir.',
          'İletişimin yüzlerce tanımı vardır. Net bir tanım yapmak zordur.'],
      x: ['Ortak sembol yoksa iletişim olmaz.',
          'Örnek: Hiç bilmediğin bir dilde konuşan biriyle anlaşamazsın. Ortak sembolünüz yoktur.'],
      q: 'İletişim kelimesinin kökü olan “commun” ne anlama gelir?', a: 'Ortak',
      h: 'COMMUN = ortak. Ortak dil yoksa iletişim yok.' },
    { id: '1-tanimlar', e: '🗂️', t: 'Başka tanımlar', p: 3,
      s: ['İletişim, **bilgi alışverişidir**.',
          'İletişim, tutumların, bilgilerin, duyguların ve davranışların **kaynaktan hedefe** aktarılmasıdır.',
          'Bir kişiden ya da gruptan, başka bir kişiye ya da gruba bilgi aktarılmasıdır.',
          'İnsanların duygu, inanç ve düşüncelerini iletmesidir. Bu iletim sözlü, yazılı ve **sözsüz** olabilir.',
          'İletişim, insanların kendini ifade etme, dinletme ve kabul ettirme çabasının sonucudur.'],
      q: 'Ünitede iletim yolları olarak hangi üçü sayılır?', a: 'Sözlü, yazılı ve sözsüz',
      h: 'Üç yol: SÖZ, YAZI, BEDEN. Konuş, yaz ya da göster.' },
    { id: '1-amac', e: '🎯', t: 'İletişimin asıl amacı', p: 3,
      s: ['İletişimin asıl amacı, anlaşılır mesajlarla alıcının **tutum ve davranışını değiştirmektir**.',
          'Mesajı gönderen kişinin genellikle bir **amacı** vardır.',
          'Alıcının davranışı, mesajı nasıl ve ne kadar aldığına bağlıdır.',
          'Kaynağın istediği davranışı alıcı gösterirse **etkin iletişim** gerçekleşir.'],
      x: ['Örnek: Öğretmen “Kitaplarınızı açın.” der. Öğrenciler kitabı açar. Bu etkin iletişimdir.'],
      q: 'Etkin iletişim ne zaman gerçekleşir?', a: 'Kaynağın istediği davranış alıcı tarafından gösterildiğinde',
      h: 'İstedim ve oldu = etkin iletişim.' },
    { id: '1-bes', e: '🖐️', t: 'İletişim beş şeydir', p: 3,
      s: ['Ünitede iletişim beş farklı biçimde tanımlanır.',
          'İletişim, toplumun temelini oluşturan bir **sistemdir**.',
          'Bir kurumun düzenli çalışmasını sağlayan bir **araçtır**.',
          'Kişisel davranışları etkileyen bir **tekniktir**.',
          'Sosyal ilişkiler için zorunlu bir **bilimdir**. Sosyal uyum için gerekli bir **sanattır**.'],
      x: ['Toplum için: **sistem**', 'Kurum için: **araç**', 'Kişisel davranış için: **teknik**', 'Sosyal ilişkiler için: **bilim**', 'Sosyal uyum için: **sanat**'],
      q: 'Ünitede iletişim, sosyal uyum için gerekli bir ne olarak tanımlanır?', a: 'Sanat',
      h: 'SATBS: Sistem, Araç, Teknik, Bilim, Sanat. “Toplum sistem, uyum sanat.”' },
    { id: '1-kopru', e: '🌉', t: 'İletişim bir köprüdür', p: 3,
      s: ['Bir sosyal yapıda iletişime ihtiyaç duymayan **hiçbir iş yoktur**.',
          'Çünkü iletişim, insanların birbirini anlaması için gereken bir **köprüdür**.',
          'Kurumda çalışanlar arasındaki uyum ve iyi ilişkiler, **üretimi ve hizmeti** artırır.',
          'Bu da iletişim sayesinde olur.',
          'Böylece çalışanların beklentileri karşılanır, **motivasyonları** artar.'],
      q: 'Ünitede iletişim, insanlar arasında neye benzetilir?', a: 'Köprüye',
      h: 'İki insan iki kıyı, iletişim aradaki köprü.' },
    { id: '1-etkilemek', e: '🧲', t: 'Bilgi vermek ve etkilemek', p: 4,
      s: ['İletişimin asıl amacı **bilgi vermek** ve karşıdakini **etkilemektir**.',
          'Bu amaç bilgi yaymak, eğitmek, eğlendirmek ya da anlatmak için de geçerlidir.',
          'İnsanda iletişim kurma ihtiyacı, **çevreyi etkileme** isteğinden doğar.',
          'Kurumlarda çalışanların davranışlarını yönlendirmek de iletişimle olur.',
          'Etkin iletişim, tüm **yönetim** faaliyetleri için temeldir.'],
      q: 'Ünitede insanın iletişim kurma ihtiyacı nereden kaynaklanır?', a: 'Çevreyi etkileme isteğinden',
      h: 'İletişim iki iş yapar: BİLGİ ver, ETKİLE.' },
    { id: '1-neden', e: '🤝', t: 'Neden iletişim kurarız?', p: 4,
      s: ['İletişim, insanın kendini **bir insan olarak gerçekleştirmesi** için önemlidir.',
          'İnsanlar iletişimle fikirlerini açığa vurur, paylaşır ve değerlendirir.',
          'Var olan ilişkiler iletişimle sürer. Yeni ilişkiler de iletişimle kurulur.',
          'Yeme, içme ve barınma gibi **temel ihtiyaçlarımızı** da iletişimle karşılarız.',
          'Kısacası insan ilişkilerinin **temelinde** iletişim vardır.'],
      x: ['Öğrenmek ve öğretmek için iletişim kurarız.', 'Anlamak ve anlatmak için iletişim kurarız.', 'Etkilemek ve etkilenmek için iletişim kurarız.', 'Paylaşmak ve sahip olmak için iletişim kurarız.'],
      q: 'Ünitede insan ilişkilerinin temelinde ne olduğu söylenir?', a: 'İletişim',
      h: 'Dört çift: öğren-öğret, anla-anlat, etkile-etkilen, paylaş-sahip ol.' },
    { id: '1-enformasyon', e: '💡', t: 'Enformasyon çağı', p: 4,
      s: ['İletişim bugün her zamankinden **daha önemlidir**.',
          'Çünkü iletişim bugün bir **güç kaynağıdır**. Bilgi iletiminin de temel aracıdır.',
          'İçinde yaşadığımız çağa **enformasyon çağı** denir. Enformasyon, bilgi demektir.',
          'Bilginin bir değer olarak ortaya çıkması ve iletilmesi, iletişim sayesinde mümkündür.'],
      q: 'İçinde bulunduğumuz çağ yaygın olarak nasıl adlandırılır?', a: 'Enformasyon çağı',
      h: 'Enformasyon = bilgi. Bilgi güçtür, iletişim o gücü taşır.' },
    { id: '1-ozellik', e: '3️⃣', t: 'İletişimin üç temel özelliği', p: 4,
      s: ['**1.** İletişim **insan davranışlarının** bir ürünüdür. İnsanlar birbirini anlamak için iletişim kurar.',
          '**2.** İletişim **dinamik**, yani sürekli değişen bir olgudur. Kültür iletişimle değişir.',
          '**3.** İletişim belirli **kalıplara** bağlıdır. Kalıplar kültüre bağlı olarak gruplarca oluşur.',
          'İnsanlar bu kalıpları benimserse iletişim **süreklilik** kazanır.'],
      x: ['Dinamik olmasına örnek: Bilgisayarlar yeni bir dil oluşturur. İnsan-makine ilişkisi yeni kavramlar doğurur.',
          'Küçük kurumda yüz yüze iletişim daha etkilidir. Kurum büyüdükçe **yazılı iletişim** öne çıkar.'],
      q: 'İletişimin üç temel özelliği hangileridir?', a: 'İnsan davranışının ürünüdür, dinamiktir, belirli kalıplara bağlıdır',
      h: 'Ürün, Dinamik, Kalıp: “İletişim insandan doğar, durmaz, kalıba girer.”' },
    { id: '1-kalip', e: '📋', t: 'İletişim kalıpları', p: 4,
      s: ['İletişimin kalıbı iyi düzenlenirse **mesajın etkisi artar**.',
          'Kalıplar, isteklere ve olaylara göre düzenlenir.',
          'İletişimde kullanılan sözlerin ve işaretlerin **değişik anlamları** olabilir.'],
      x: ['İşletmelerdeki **iş emirleri** bir iletişim kalıbıdır.', '**Bilgi formları** da bir iletişim kalıbıdır.', 'Bilgisayardaki **uyarı işaretleri** de bir iletişim kalıbıdır.'],
      q: 'Ünitede iletişim kalıbına örnek olarak hangisi verilir?', a: 'Bilgisayar üzerindeki uyarı işaretleri',
      h: 'Kalıp = hazır şablon. İş emri, form, uyarı ikonu.' }
  ],
  pairs: [
    ['Commun', 'Ortak'], ['Kaynak', 'Mesajı gönderen'], ['Alıcı', 'Mesajı alan'], ['Etkin iletişim', 'İstenen davranışın gösterilmesi'],
    ['Enformasyon', 'Bilgi'], ['Dinamik', 'Sürekli değişen'], ['Toplum için iletişim', 'Sistem'], ['Sosyal uyum için iletişim', 'Sanat'],
    ['İş emri', 'İletişim kalıbı']
  ]
};

export const rows = `
1|3|Tanım|İletişimin en kısa tanımı aşağıdakilerden hangisidir?|Kaynaktan hedefe mesaj aktarımı sürecidir|Bilginin hedef olmaksızın kaynağında saklanması sürecidir|Alıcının mesaj üretmeden fiziksel kanalı değiştirmesidir|Göndericinin iletiyi hiçbir aracıyla hedefe ulaştırmamasıdır|Ünitede iletişim, kaynaktan hedefe mesaj aktarımı süreci olarak tanımlanır.|İletinin gönderici ve alıcıdan bağımsız depolanmasıdır
1|3|Tanım|Ünitedeki tanıma göre iletişim iki birim arasında neyin alışverişidir?|Bilgi, duygu ve düşüncenin|Paranın|Malların|Toprağın|İletişim iki birim arasındaki bilgi, duygu ve düşünce alışverişidir.
1|3|Süreç|İletişim sürecinin üç temel parçası hangileridir?|Kaynak, ileti, alıcı|Kalem, kâğıt, masa|Soru, cevap, not|Ses, ışık, renk|Ünitede süreç “Kaynak - İleti - Alıcı” olarak gösterilir.
1|3|Davranış|Aşağıdakilerden hangisi ünitede insanın mesaj ilettiği davranışlar arasında sayılır?|Susması|Uyuması|Doğması|Büyümesi|İnsanın konuşması, susması, duruşu ve oturma biçimi kendini ifade etmesidir.
1|3|Davranış|Ünitede iletişim için hangi yargı doğrudur?|Yalnızca sözel bir süreç değildir|İletinin oluşması için mutlaka konuşma gerekir|Sözsüz işaretler yalnızca konuşmadan sonra iletişim sayılır|İletişim sadece resmî yazılı mesajlarla kurulabilir|İletişim yalnızca sözel değildir, insanın ilişki kurduğu her yerde yaşanır.|İletişim yalnızca düzenli bir kurum içinde gerçekleşebilir
1|3|Köken|İletişim kelimesi hangi kelimeden türetilmiştir?|Communis|Logos|Socius|Media|İletişim “communis” kelimesinden türetilmiştir.
1|3|Köken|“Commun” kelimesi ne anlama gelir?|Ortak|Uzak|Hızlı|Yazılı|Commun ortak anlamına gelir.
1|3|Köken|İletişim kurulabilmesi için ne gerekir?|Ortak anlamlı semboller ve kavramlar|Aynı yaşta olmak|Aynı şehirde yaşamak|Pahalı araçlar|Commun ortak demektir, bu yüzden ortak anlamlı semboller gerekir.
1|3|Tanım|İletişim için ünitede hangisi söylenir?|Yüzlerce tanımı vardır, net tanım yapmak zordur|Tek bir evrensel tanım vardır, bağlam tanımı değiştirmez|Yalnız sözlü aktarımı ele alan bir tanım yerleşmiştir|Ortak tanım yalnız yazılı iletilere dayanır|Kaynaklar tarandığında iletişimin yüzlerce tanımı olduğu görülür.|İletişimi tanımlamak için alıcının anlamı dikkate alınmaz
1|3|Tanım|Ünitede iletim yolları hangi üçü olarak sayılır?|Sözlü, yazılı ve sözsüz|Hızlı, yavaş ve orta|Resmî, gizli ve açık|Kısa, uzun ve orta|Duygu ve düşünceler sözlü, yazılı ve sözsüz olarak iletilir.
1|3|Amaç|İletişimde asıl amaç nedir?|Anlaşılır mesajlarla alıcının tutum ve davranışını değiştirmek|Mesajı uzatmak|Alıcıyı yormak|Sadece ses çıkarmak|Asıl amaç, anlaşılır mesajlarla alıcıların tutum ve davranışlarında değişiklik yapmaktır.
1|3|Amaç|Etkin iletişim ne zaman gerçekleşir?|Kaynağın istediği davranışı alıcı gösterdiğinde|Mesaj çok uzun olduğunda|Alıcı cevap vermediğinde|Kaynak sustuğunda|Kaynağın istediği davranış alıcı tarafından gösterilirse etkin iletişim olur.
1|3|Beş tanım|Ünitede iletişim, toplumun temelini oluşturan bir ne olarak tanımlanır?|Sistem|Sanat|Teknik|Araç|İletişim toplumun temelini oluşturan bir sistemdir.
1|3|Beş tanım|Ünitede iletişim, sosyal uyum için gerekli bir ne olarak tanımlanır?|Sanat|Sistem|Araç|Bilim|İletişim sosyal uyum için gerekli bir sanattır.
1|3|Beş tanım|Ünitede iletişim, kişisel davranışları etkileyen bir ne olarak tanımlanır?|Teknik|Sanat|Sistem|Kurum|İletişim kişisel davranışları etkileyen bir tekniktir.
1|3|Beş tanım|Ünitede iletişim, bir kurum yönetiminin düzenli çalışmasını sağlayan bir ne olarak tanımlanır?|Araç|Bilim|Sanat|Teknik|İletişim kurum yönetiminin düzenli çalışmasını sağlayan bir araçtır.
1|3|Önem|Ünitede iletişim, insanlar arasında neye benzetilir?|Köprüye|Duvara|Kapıya|Merdivene|İletişim insanların birbirini anlaması için gerekli bir köprüdür.
1|3|Önem|Kurumda iletişim sayesinde aşağıdakilerden hangisi olur?|Çalışanların motivasyonu artar|Üretim azalır|Çalışanlar uzaklaşır|İş tatmini düşer|İletişimle beklentiler karşılanır, motivasyon ve iş tatmini artar.
1|4|Amaç|Ünitede iletişimin asıl amacı olarak hangi ikisi sayılır?|Bilgi vermek ve karşıdakini etkilemek|Susmak ve beklemek|Satmak ve almak|Yazmak ve silmek|İletişimin asıl amacı bilgi vermek ve karşısındakini etkilemektir.
1|4|Amaç|İnsanda iletişim kurma ihtiyacı nereden kaynaklanır?|Çevreyi etkileme isteğinden|Yalnız kalma isteğinden|Uyuma ihtiyacından|Para kazanma zorunluluğundan|Ünitede iletişim ihtiyacının çevreyi etkileme isteğinden kaynaklandığı söylenir.
1|4|Önem|Ünitede hangi temel ihtiyaçların da iletişimle karşılandığı söylenir?|Yeme, içme, barınma|Uçmak, yüzmek, koşmak|Resim, müzik, dans|Spor, oyun, tatil|Yeme, içme, barınma gibi fizyolojik ve güvenlik ihtiyaçları da iletişimle karşılanır.
1|4|Çağ|İçinde bulunduğumuz çağ ünitede nasıl adlandırılır?|Enformasyon çağı|Taş çağı|Tarım çağı|Demir çağı|Çağımız yaygın olarak “enformasyon çağı” olarak nitelendirilir.
1|4|Çağ|Günümüzde iletişimin öneminin artmasının nedeni nedir?|Bir güç kaynağı ve bilgi iletiminin temel aracı olması|Pahalı olması|Az kullanılması|Yasaklanmış olması|İletişim bugün bir güç kaynağı ve bilgi iletiminin temel aracıdır.
1|4|Özellikler|Aşağıdakilerden hangisi iletişimin üç temel özelliğinden biri değildir?|Hiç değişmez|İnsan davranışlarının ürünüdür|Dinamik bir olgudur|Belirli kalıplara bağlıdır|İletişim dinamiktir, yani değişir. Hiç değişmez demek yanlıştır.
1|4|Özellikler|Kurum büyüdükçe hangi iletişim türü ön plana çıkar?|Yazılı iletişim|Yüz yüze iletişim|Sözsüz iletişim|İşaretle iletişim|Küçük kurumda yüz yüze, büyüyen kurumda yazılı iletişim öne çıkar.
1|4|Özellikler|İletişim kalıpları neye bağlı olarak oluşturulur?|Kültürel yapıya|Hava durumuna|Bina büyüklüğüne|Coğrafyaya|İletişim kalıpları kültürel yapıya bağlı olarak gruplarca oluşturulur.
1|4|Kalıplar|Ünitede iletişim kalıbına örnek olarak hangisi verilir?|İş emirleri|Gazete reklamları|Şarkı sözleri|Tatil fotoğrafları|İşletmelerde iş emirleri veya bilgi formları bir iletişim kalıbıdır.
1|4|Kalıplar|İletişimin kalıbı iyi düzenlenirse ne olur?|Mesajın etkisi artar|Mesaj kaybolur|İletişim durur|Alıcı sayısı azalır|İletişimin kalıbı iyi düzenlenirse mesajın etkisi artar.
`;
