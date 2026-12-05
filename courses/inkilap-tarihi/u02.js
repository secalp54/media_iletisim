// Ünite 2 · Osmanlı Devleti’nin Yıkılışını Hazırlayan Sebepler. Kaynak: inkilap-tarihi/pdf/ati101_unite2.pdf ("p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'Osmanlı’nın Yıkılış Sebepleri',
  short: 'Yıkılış sebepleri',
  color: '#6B4E2E',
  e: '🏚️',
  cards: [
    { id: '2-giris', e: '🩺', t: 'Devlet de hastalanır', p: 4,
      s: ['İngiliz tarihçi **Arnold Toynbee**’ye göre Osmanlı, dünyada kurulmuş **üç büyük imparatorluktan** biridir.',
          'Yükselme döneminde askerî, siyasi, kültürel, ekonomik yönden **dünyanın en güçlüsüydü**.',
          'Devletler de insanlar gibi hastalanır; **doğru teşhis ve tedavi** olmazsa yıkılır.',
          'Osmanlı’nın yıkılışı **iç sebepler** ve **dış sebepler** olarak iki grupta incelenir.'],
      q: 'Arnold Toynbee Osmanlı Devleti için ne söyler?', a: 'Dünyada kurulmuş üç büyük imparatorluktan biridir',
      h: 'Hasta adam benzetmesi: teşhis yoksa tedavi yok, tedavi yoksa yıkılış. İç + Dış = iki hastalık kaynağı.' },
    { id: '2-yonetim', e: '👑', t: 'Yönetim sisteminin bozulması', p: 4,
      s: ['Türk geleneğinde iktidar **hanedanın ortak malıydı**; hanedandan herkes padişah olabilirdi.',
          'Şehzadeler eskiden **sancağa çıkıp** devlet ve ordu yönetmeyi öğrenirdi.',
          'Örnek: **Fatih → Manisa**, **Yavuz → Trabzon**, **Kanuni → Bolu, Kefe, Manisa**.',
          'Kanuni’den sonra bu gelenek bozuldu; **III. Mehmet** sancağa çıkmayı **tamamen terk etti**.',
          '**I. Ahmet**’ten sonra **“ekber ve erşed”** (en yaşlı ve aklı başında olan) kuralı geldi.',
          'Sarayda yetişen padişahlar tecrübesizdi ve **saraydaki güçlü kişilerin oyuncağı** oldu.'],
      x: ['Eski usul: şehzade **sancağa çıkar** (Fatih → **Manisa**)',
          'Yeni usul: **ekber ve erşed** = hanedanın **en yaşlı ve aklı başında** olanı tahta geçer'],
      q: 'I. Ahmet’ten sonra tahta geçişte hangi kural getirildi?', a: 'Ekber ve erşed (en yaşlı ve aklı başında olan) kuralı',
      h: 'Sancak = okul. Okul kapanınca (III. Mehmet) padişahlar tecrübesiz kaldı. Ekber = en büyük.' },
    { id: '2-ordu', e: '⚔️', t: 'Ordu sisteminin bozulması', p: 5,
      s: ['Kara ordusu iki kısımdı: **Yeniçeriler** ve **Tımarlı Sipahiler**.',
          'Yeniçeri Ocağı **I. Murat** döneminde **1.000 kişiyle** kuruldu; **1826**’da kaldırıldığında **100 bini** geçmişti.',
          'Zayıf padişahlar döneminde yeniçeriler **yönetime karıştı**; evlenmeye, ticaret yapmaya, savaştan kaçmaya başladı.',
          'Fetihler durunca ve savaşlar uzayınca **Tımarlı Sipahi** sistemi çöktü.',
          '15-16. yüzyılda **dünyanın en büyük donanması** Osmanlı’nındı; sonra Avrupa’nın gerisinde kaldı.',
          'Ateşli silahlarda geri kalındı → savaş kaybı → **tazminat** → toprak ve maliye çöktü.'],
      q: 'Yeniçeri Ocağı hangi padişah döneminde kuruldu?', a: 'I. Murat',
      h: 'Yeniçeri: 1.000 → 100.000. “Murat kurdu, Mahmut 1826’da kapattı.” Asker tüccar olunca savaş kaybedilir.' },
    { id: '2-hukuk', e: '⚖️', t: 'Hukuk sisteminin bozulması', p: 5,
      s: ['Türk devlet geleneğinde **adalet** çok önemlidir; Osmanlı’nın genişlemesinin en büyük sebebi adalettir.',
          'Adalet sayesinde farklı dil ve dinden insanlar Osmanlı **himayesine** girmeye çekinmedi.',
          '15-16. yüzyılda **İbn Kemal** ve **Ebussuud Efendi** gibi adalet timsalleri yetişti.',
          'Eğitim bozulunca **liyakatli kadı** yetişmedi; makamlar **rüşvetle** alınıp satıldı.',
          '**19. yüzyıldan** itibaren adalet sistemi **işleyemez** hale geldi.'],
      q: 'Osmanlı’da adalete timsal olmuş iki kişi kimdir?', a: 'İbn Kemal ve Ebussuud Efendi',
      h: 'Adalet = mıknatıs: halkı Osmanlı’ya çekti. Rüşvet mıknatısı bozdu. “İbn Kemal ile Ebussuud adalet terazisi.”' },
    { id: '2-egitim', e: '🎓', t: 'Eğitim sisteminin bozulması', p: 6,
      s: ['15-16. yüzyılda **Molla Hüsrev, Ali Kuşçu, Ak Şemseddin** gibi hocalar vardı.',
          'Medreselerde dinî derslerin yanında **matematik, fizik, astronomi, tıp, felsefe** okutulurdu.',
          'Avrupa’daki gelişmeler takip edilmedi; **pozitif ilimler** ders programından **çıkarıldı**.',
          'Sonuç: yönetici kadro ve adalet dağıtanlar **iyi yetişemedi**.',
          '**II. Mahmut** döneminde batı tarzı okullar açıldı; eğitim **ikili** (medrese + okul) bir görüntü aldı.'],
      q: 'Osmanlı eğitim sisteminin çökmesinin müfredatla ilgili sebebi nedir?', a: 'Pozitif ilimlerin ders programlarından çıkarılması',
      h: 'Ali Kuşçu gökyüzüne bakardı; sonra teleskop kaldırıldı. Pozitif ilim gidince eğitim çöktü.' },
    { id: '2-toprak', e: '🌾', t: 'Toprak sistemi ve ekonomi', p: 6,
      s: ['Osmanlı **tarıma dayalı** bir ekonomiydi.',
          'Fethedilen topraklar **tımar, zeamet, has** adıyla çiftçiye dağıtılırdı.',
          '**İki yıl üst üste işlenmeyen** toprak sahibinden alınıp başkasına verilirdi.',
          'Toprağı işleyen kişi devlete **Tımarlı Sipahi** yetiştirirdi: devlet **bedava asker** kazanırdı.',
          'Savaşlar uzayınca sipahi dönemedi; toprak işlenmedi, **vergi** doğru toplanamadı.'],
      x: ['✅ Toprak **iki yıl üst üste işlenmezse** sahibinden alınır',
          '❌ Toprak işlenmese de **sahibinde kalır**'],
      q: 'Osmanlı’da iki yıl üst üste işlenmeyen toprağa ne olurdu?', a: 'Sahibinden alınıp başkasına verilirdi',
      h: 'T-Z-H: Tımar, Zeamet, Has (küçükten büyüğe). 2 yıl boş kalırsa toprak elden gider.' },
    { id: '2-iflas', e: '💸', t: 'Dış borç ve iflas', p: 7,
      s: ['Osmanlı ekonomisini dış gelişmeler de vurdu: **coğrafi keşifler, sömürgecilik, çok cephede savaş, kapitülasyonlar, sanayi inkılabı**.',
          'Osmanlı **ilk dış borcu Kırım Savaşı**’nda (1853-1856) aldı.',
          'Çok yüksek faizli borçlar ödenemedi; devlet **1881**’de **iflas etti**.',
          '**Düyûn-ı Umûmiyye** idaresi kuruldu: Avrupalılar alacaklarını **bizzat** topladı.',
          'Borçlar **Lozan**’da programa bağlandı, **1950’lere** kadar taksitle ödendi.'],
      x: ['İlk dış borç: **Kırım Savaşı** (1853-1856)',
          'İflas: **1881** → Düyûn-ı Umûmiyye kuruldu'],
      q: 'Osmanlı ilk dış borcu hangi savaşta aldı?', a: 'Kırım Savaşı',
      h: 'Kırım’da borç, 1881’de iflas, Düyun-ı Umumiye tahsildar, Lozan’da plan, 1950’lerde bitti.' },
    { id: '2-azinlik', e: '🧩', t: 'Azınlıkların faaliyetleri', p: 7,
      s: ['Osmanlı **çok uluslu** bir devletti; güçlüyken herkes tebaa olmaktan memnundu.',
          'Avrupa bu farklı milletleri **kışkırtarak** kullandı.',
          '**1789 Fransız İnkılabı**’nın yaydığı **milliyetçilik** devleti dağılma sürecine soktu.',
          '**1683 Viyana bozgunundan** sonra devlet sürekli geri çekildi.',
          '**Rusya** “Slavların koruyucusu” sıfatıyla iç işlere karıştı.',
          '**1915**’e gelindiğinde **Edirne’ye kadar** bütün Balkan toprakları kaybedildi.'],
      q: 'Osmanlı’nın sürekli geri çekilmeye başladığı yenilgi hangisidir?', a: '1683 Viyana bozgunu',
      h: 'Milliyetçilik = yapıştırıcıyı eriten çözücü. Çok uluslu çömlek parça parça dağıldı.' },
    { id: '2-kesif', e: '🧭', t: 'Coğrafi Keşifler', p: 7,
      s: ['Türkler **İpek Yolu** ve **Baharat Yolu**’nu denetliyordu.',
          '**Pusula** ve büyük gemilerle Avrupalılar okyanuslara açıldı.',
          'Portekiz’de **Gemici Henrique** Kanarya, Azor adalarını ve Afrika’nın batı sahillerini keşfetti.',
          '**Bartolomeu Dias** Afrika’nın güney ucu **Ümit Burnu**’na ulaştı.',
          '**Kolomb** Ağustos **1492**’de 3 gemi ve 88 kişiyle batıya açıldı; 4 sefer yaptı.',
          '**Macellan** 1519’da batıdan Uzakdoğu’ya vardı; **Filipinler**’de öldürüldü.'],
      q: 'Afrika’nın en güney ucu Ümit Burnu’na kim ulaştı?', a: 'Bartolomeu Dias',
      h: 'Sıra: Henrique (başlattı) → Dias (Ümit Burnu) → Kolomb (Amerika 1492) → Macellan (Filipinler).' },
    { id: '2-kesifsonuc', e: '🐫', t: 'Keşiflerin Osmanlı’ya etkisi', p: 8,
      s: ['Avrupalılar malları **kendi gemileriyle** doğrudan taşıdı; **ticaret yolu değişti**.',
          'Osmanlı topraklarından geçen **kervan sistemi çöktü**; kervan uğramayan şehirler yoksullaştı.',
          'Uzakdoğu’dan mal gelmediği için Osmanlı’nın **vergi gelirleri düştü**.',
          'Kâğıt, matbaa gibi Uzakdoğu teknolojileri Osmanlı’ya **uğramadan** Avrupa’ya gitti.'],
      q: 'Coğrafi keşiflerin Osmanlı ekonomisine en önemli etkisi nedir?', a: 'Ticaret yollarının değişmesi ve vergi gelirlerinin düşmesi',
      h: 'Deniz yolu açıldı → deve kervanı işsiz kaldı → gümrük kasası boşaldı.' },
    { id: '2-ronesans', e: '🎨', t: 'Reform ve Rönesans', p: 8,
      s: ['**800’lü yıllarda Abbasi** halifeleri eski Yunanca eserleri Arapçaya çevirtti; İslam dünyasında bilim patladı.',
          '**15. yüzyılda** Avrupalılar bu kaynakları fark edip batı dillerine çevirdi.',
          'Keşiflerle zenginleşen sınıf **bilim adamlarını himaye etti**.',
          'Avrupa’da bilim çığ gibi büyüdü; Osmanlı **ateşli silahlara uyum sağlayamadı**.',
          'Sonuç: savaş kayıpları, **yüklü tazminatlar**, askerî çöküntü.'],
      q: 'Eski Yunanca eserleri Arapçaya çevirten kimlerdir?', a: 'Abbasi halifeleri',
      h: 'Bilgi bayrağı: Yunan → Abbasi (Arapça) → Avrupa (Latince). Osmanlı bayrağı yakalayamadı.' },
    { id: '2-kapitulasyon', e: '📜', t: 'Kapitülasyonlar', p: 8,
      s: ['Kapitülasyon: yabancı bir ülke vatandaşına, o ülkenin kendi vatandaşına tanınmayan **ayrıcalıklar** verilmesidir.',
          'İlk ayrıcalıklar **1535**’te **Fransa**’ya verildi (Kanuni dönemi).',
          'Fransız tüccar **10 yıl** vergiden muaf olacak, yalnız **%3 gümrük** ödeyecekti.',
          'Anlaşmazlıkları **Fransız konsolosu** çözecekti.',
          '**1740**’ta I. Mahmut ile XV. Louis anlaşmasıyla kapitülasyonlar **süresiz** hale geldi.',
          'Zamanla **bütün büyük Avrupa devletlerine** verildi; ancak **Lozan** ile kaldırıldı.'],
      x: ['1535: Fransa’ya **ilk** kapitülasyonlar (Kanuni)',
          '1740: kapitülasyonlar **süresiz** oldu (I. Mahmut)',
          'Lozan: kapitülasyonlar **kaldırıldı**'],
      q: 'Osmanlı ilk kapitülasyonları hangi yıl hangi devlete verdi?', a: '1535’te Fransa’ya',
      h: '1535 Fransa: “35 Fransız tüccar %3 öder.” 1740’ta süresiz, Lozan’da bitti.' },
    { id: '2-kapitulasyon2', e: '🚫', t: 'Kapitülasyonların zararı', p: 9,
      s: ['Devlet güçlüyken sorun çıkmadı; **Haçlı ittifakını bölmek** de faydalıydı.',
          'Devlet zayıflayınca kapitülasyonlar bir **rüşvete** dönüştü.',
          'Sanayi inkılabının ucuz malları Osmanlı’yı **korunmasız pazar** yaptı; yerli sanayi öldü.',
          '**I. Dünya Savaşı**’nda Osmanlı kapitülasyonları **tek taraflı** kaldırdığını ilan etti.',
          'Buna en büyük tepkiyi **müttefikler Almanya ve Avusturya-Macaristan** verdi.'],
      q: 'Kapitülasyonların tek taraflı kaldırılmasına en büyük tepkiyi kim verdi?', a: 'Müttefikler Almanya ve Avusturya-Macaristan',
      h: 'Şaşırtıcı ama doğru: düşman değil dost (Almanya, Avusturya) kızdı.' },
    { id: '2-sanayi', e: '🏭', t: 'Sanayi İnkılabı', p: 9,
      s: ['Keşiflerle gelen **altın ve gümüş** faizleri düşürdü, yatırımı artırdı.',
          'Sömürgeleri ve hammaddesi sayesinde inkılap **İngiltere**’de başladı.',
          'Aşamalar: **1716** ipek çıkrığı, **1764 buhar makinesi**, **1767** iplik eğiren tezgâh, **1785** dokuma tezgâhı.',
          '1801-1911 arasında nüfus **%1,26** artarken milli hasıla **145 kat** arttı.',
          'Ucuz Avrupa malı düşük gümrükle girdi; **Osmanlı sanayisi batma noktasına** geldi.'],
      q: 'Sanayi inkılabında buhar makinesi hangi yıl icat edildi?', a: '1764',
      h: '16-64-67-85: Çıkrık, Buhar, İplik, Dokuma. “Buhar 64’te tütmeye başladı.”' },
    { id: '2-fransiz', e: '🗼', t: 'Fransız İnkılabı', p: 10,
      s: ['**1776 Amerikan Bağımsızlık Savaşı** mutlak gücün yenilebileceğini gösterdi.',
          '**14 Temmuz 1789**’da Fransız kralına karşı isyan başladı.',
          'Getirdiği fikirler: **özgürlük, eşitlik**, milletin kendini yönetmesi, **laiklik**, **milli devlet**.',
          'En şiddetli etkiyi Osmanlı gibi **çok uluslu** devletlerde gösterdi.',
          '**Rumlar, Sırplar, Bulgarlar, Romenler** isyan etti; özerklik bağımsızlığa dönüştü.'],
      q: 'Fransız İnkılabı hangi tarihte başladı?', a: '14 Temmuz 1789',
      h: '14 Temmuz 1789 = Bastil. Milliyetçilik virüsü en çok çok-uluslu Osmanlı’ya bulaştı.' },
    { id: '2-jeopolitik', e: '🗺️', t: 'Jeopolitik nedir?', p: 11,
      s: ['**Yer + politika**: dış politikanın **coğrafi etkenlere** göre belirlenmesidir.',
          'Haushofer: devletin **bulunduğu yer** ile ilgisidir. **Spykman**: güvenlik politikasının **coğrafyaya göre** planlanması.',
          'Atatürk: **“Ben askerî meseleleri olduğu gibi, siyasi meseleleri de haritadan mütalaa ederim.”**',
          'Teoriler: **Deniz, Kara, Hava hâkimiyeti** teorileri.',
          'Unsurlar: **değişmeyen** (sınır, konum, toprak), **değişen** (nüfus, ekonomi, politika, askerî) ve **zaman**.'],
      x: ['Değişmeyen unsur: **sınır, konum, toprak**',
          'Değişen unsur: **nüfus, ekonomi, politika, askerî güç**'],
      q: 'Atatürk siyasi meseleleri neye bakarak değerlendirdiğini söyler?', a: 'Haritaya',
      h: 'Jeo = yer, politik = siyaset. Atatürk’ün masasında hep harita vardı.' },
    { id: '2-anadolu', e: '🌉', t: 'Anadolu: kıtalar köprüsü', p: 12,
      s: ['Anadolu **Avrupa, Asya ve Afrika**’nın kesişme noktasındadır.',
          'Doğu-Batı, Kuzey-Güney arasında **köprüdür**; en önemli yollar buradan geçer.',
          'Türkler **11. yüzyıldan** itibaren Anadolu’yu vatan yaptı.',
          '**Düvel-i Muazzama** (büyük devletler) Osmanlı’yı yıkıp topraklarını almak için anlaştı.',
          'Bunlar: **İngiltere, Fransa, Almanya, Avusturya-Macaristan, Rusya**.'],
      q: 'Osmanlı’yı paylaşmak için anlaşan büyük devletlere ne denir?', a: 'Düvel-i Muazzama',
      h: 'Düvel = devletler, muazzam = büyük. Anadolu köprü olduğu için herkes köprüyü istedi.' },
    { id: '2-ingiltere', e: '🇬🇧', t: 'İngiltere’nin emelleri', p: 12,
      s: ['İlk karşılaşma **Haçlı Seferleri**’nde oldu.',
          '16. yüzyılda **İngiliz-İspanyol** rekabeti İngiltere’yi Osmanlı’ya yaklaştırdı.',
          'İngiltere desteğiyle Ruslar **1770 Çeşme**’de Osmanlı donanmasını yaktı.',
          '19. yüzyılda sömürge yolları için **Osmanlı toprak bütünlüğünü savundu**.',
          '**93 Harbi** (1877-78) sonrası politika değişti: **1878 Kıbrıs**, **1881 Mısır** işgali.',
          'Petrol için Ortadoğu’yu istedi; **1930’lardan** beri Türkiye ile dost.'],
      q: 'İngiltere Osmanlı’nın toprak bütünlüğünü savunma politikasını hangi savaştan sonra değiştirdi?', a: '1877-1878 Osmanlı-Rus Savaşı (93 Harbi)',
      h: 'İngiltere önce bekçi, 93 Harbi’nden sonra hırsız: Kıbrıs (78), Mısır (81).' },
    { id: '2-rusya', e: '🇷🇺', t: 'Rusya’nın emelleri', p: 13,
      s: ['Ruslar 15. yüzyıla kadar **Türk hanlıklarına** bağlıydı; Timur’dan sonra **Moskova Knezliği** doğdu.',
          '**Çar I. Petro** teknoloji getirdi ve **sıcak denizlere inme** politikasını başlattı.',
          '“**Hasta Adam**” yakıştırmasını Çar **I. Nikola** yaptı.',
          '**1829 Edirne Antlaşması** ile Osmanlı **Yunanistan’ın bağımsızlığını** tanıdı.',
          '**Kırım Savaşı**’nı (1853-56) Osmanlı, İngiliz, Fransız ve Piyemonte ile birlikte kazandı.',
          '**93 Harbi**: Sırbistan, Karadağ, Romanya bağımsız; Bulgaristan özerk; **Kars, Ardahan, Batum** Rusya’ya.'],
      q: 'Osmanlı’ya “Hasta Adam” diyen Rus çarı kimdir?', a: 'I. Nikola',
      h: 'Petro denize indi, Nikola “hasta adam” dedi. 93 Harbi = Osmanlı’yı yıkıma götüren savaş.' },
    { id: '2-fransa', e: '🇫🇷', t: 'Fransa’nın emelleri', p: 14,
      s: ['Dönüm noktası **Kanuni** dönemi: **I. François**’nın annesi oğlunu kurtarmak için yardım istedi.',
          'Kanuni prensi kurtardı; Fransa’ya **kapitülasyonlar** verildi.',
          'Amaç Avrupa’daki **Haçlı ittifakını parçalamaktı**.',
          '**Napolyon 1798**’de **Mısır**’a saldırdı; Fransa **1830**’da **Cezayir**’e, sonra Tunus ve Fas’a saldırdı.',
          'Suriye ve Lübnan’a göz dikti; bunun ardında **koyu Katolik** inancı olduğu söylenir.'],
      q: 'Napolyon Bonaparte 1798’de Osmanlı’nın hangi toprağına saldırdı?', a: 'Mısır',
      h: 'Kanuni iyilik yaptı (kapitülasyon), Napolyon Mısır’a saldırdı (1798), Cezayir 1830.' },
    { id: '2-avusturya', e: '🇦🇹', t: 'Avusturya-Macaristan’ın emelleri', p: 14,
      s: ['Dönüm noktası **1683 Viyana Kuşatması** yenilgisidir.',
          'Osmanlı’yı Avrupa ve Balkanlardan atmak için **Rusya ile ittifak** kurdu.',
          'İtalya ve Almanya birliğini kurunca tamamen **Balkanlara** yöneldi.',
          '**1908**’de **Bosna-Hersek**’i ilhak etti.',
          'Rusya ile çatışması onu **Almanya**’nın yanına itti; I. Dünya Savaşı’nda **erken havlu attı**.'],
      q: 'Avusturya-Macaristan 1908’de hangi Osmanlı toprağını ilhak etti?', a: 'Bosna-Hersek',
      h: 'Viyana 1683: üstünlük el değiştirdi. 1908: Bosna kopartıldı.' },
    { id: '2-almanya', e: '🇩🇪', t: 'Almanya’nın emelleri', p: 15,
      s: ['Osmanlı ile **sınırı yoktu**; milli birliğini **1871**’de tamamladı.',
          'İngiltere düşmanlaşınca Osmanlı, **toprağında gözü yokmuş gibi görünen** Almanya’ya yaklaştı.',
          'Almanya geç birleştiği için sömürge yarışında geriydi; **hammadde ve pazar** istiyordu.',
          'İngiltere’nin **Uzakdoğu sömürge yolunu** kesmek istedi.',
          '**Berlin-Bağdat-Basra demiryolu** projesine girişti; bu rekabet **I. Dünya Savaşı**’nı çıkardı.'],
      q: 'Almanya’nın Osmanlı topraklarında giriştiği büyük proje nedir?', a: 'Berlin-Bağdat demiryolu',
      h: 'B-B-B: Berlin, Bağdat, Basra. Tren rayı İngiliz yolunu kesecekti.' },
    { id: '2-italya', e: '🇮🇹', t: 'İtalya’nın emelleri', p: 15,
      s: ['İtalya siyasi birliğini **1861**’de tamamladı.',
          'Geç kaldığı için sömürge olarak **en yakın Osmanlı topraklarını** gördü.',
          '**1911**’de **Trablusgarp ve Bingazi**’nin terkini istedi; savaş çıktı.',
          'Balkan Savaşları başlayınca **Kuzey Afrika’daki son Osmanlı toprakları** İtalya’ya bırakıldı.',
          'I. Dünya Savaşı sonrası kendisine vaat edilen yerler için **Anadolu’yu işgale** yeltendi.'],
      q: 'İtalya 1911’de Osmanlı’dan hangi toprakların terkini istedi?', a: 'Trablusgarp ve Bingazi',
      h: 'İtalya çizmesinin hemen altı: Trablusgarp. 1861 birlik, 1911 saldırı.' },
  ],
  timeline: [
    [1535, '1535', 'Fransa’ya ilk kapitülasyonlar verildi'],
    [1683, '1683', 'Viyana bozgunu: sürekli geri çekilme başladı'],
    [1740, '1740', 'Kapitülasyonlar süresiz hale getirildi'],
    [1764, '1764', 'Buhar makinesi icat edildi'],
    [1789, '14 Temmuz 1789', 'Fransız İnkılabı başladı'],
    [1826, '1826', 'Yeniçeri Ocağı kaldırıldı'],
    [1829, '1829', 'Edirne Antlaşması: Yunanistan’ın bağımsızlığı tanındı'],
    [1878, '1878', 'İngiltere Kıbrıs’ı işgal etti'],
    [1881, '1881', 'Osmanlı iflas etti, Düyûn-ı Umûmiyye kuruldu'],
    [1908, '1908', 'Avusturya-Macaristan Bosna-Hersek’i ilhak etti'],
    [1911, '1911', 'İtalya Trablusgarp’a saldırdı'],
  ],
  pairs: [
    ['Fatih Sultan Mehmet', 'Manisa sancağı'], ['Yavuz Sultan Selim', 'Trabzon sancağı'], ['Ekber ve erşed', 'En yaşlı ve aklı başında'],
    ['Bartolomeu Dias', 'Ümit Burnu'], ['Macellan', 'Filipinler'], ['I. Nikola', '“Hasta Adam” dedi'],
    ['Almanya', 'Berlin-Bağdat demiryolu'], ['İtalya', 'Trablusgarp ve Bingazi'], ['Avusturya-Macaristan', 'Bosna-Hersek ilhakı'],
    ['İngiltere', 'Kıbrıs ve Mısır işgali'],
  ],
};

export const rows = `
2|4|Giriş|İngiliz tarihçi Arnold Toynbee Osmanlı Devleti için ne söyler?|Dünyada kurulmuş üç büyük imparatorluktan biridir|Avrupa’nın en küçük devletidir|Hiç savaş kaybetmemiştir|Sadece bir şehir devletidir|Toynbee’ye göre Osmanlı üç büyük imparatorluktan biridir.
2|4|Giriş|Ünitede Osmanlı’nın yıkılış sebepleri hangi iki ana grupta incelenir?|İç sebepler ve dış sebepler|Dinî ve askerî sebepler|Doğu ve batı sebepleri|Eski ve yeni sebepler|Yıkılış iç ve dış sebepler olarak ikiye ayrılır.
2|4|Yönetim|Fatih Sultan Mehmet şehzadeliğini hangi sancakta yapmıştır?|Manisa|Trabzon|Kefe|Amasya|Fatih Manisa’da şehzadelik yaptı.
2|4|Yönetim|Yavuz Sultan Selim şehzadeliğini hangi sancakta yapmıştır?|Trabzon|Manisa|Bolu|Edirne|Yavuz Trabzon’da şehzadelik yaptı.
2|4|Yönetim|Sancağa çıkma usulünü tamamen terk eden padişah kimdir?|III. Mehmet|II. Selim|III. Murat|I. Ahmet|II. Selim ve III. Murat yalnız büyük oğlunu gönderdi; III. Mehmet usulü tamamen terk etti.
2|4|Yönetim|I. Ahmet’ten sonra tahta geçişte hangi kural getirildi?|Ekber ve erşed|Babadan büyük oğula geçiş|Seçimle padişahlık|Kardeş katli|Hanedanın en yaşlı ve aklı başında üyesi tahta geçti.
2|5|Yönetim|Ekberiyet kuralının olumsuz sonucu nedir?|Tecrübesiz padişahların saraydaki güçlü kişilerin oyuncağı olması|Padişahların çok genç yaşta tahta çıkması|Şehzadelerin sancakta çok uzun kalması|Hanedanın sona ermesi|Bilgi ve tecrübeye bakılmadan tahta çıkan padişahlar saraydaki güçlülerin elinde kaldı.
2|5|Ordu|Osmanlı kara ordusunun iki ana kısmı nedir?|Yeniçeriler ve Tımarlı Sipahiler|Akıncılar ve Azaplar|Topçular ve Humbaracılar|Kapıkulu ve Levent|Kara ordusu Yeniçeri Ordusu ve Tımarlı Sipahilerden oluşuyordu.
2|5|Ordu|Yeniçeri Ocağı hangi padişah döneminde kuruldu?|I. Murat|Orhan Bey|II. Mahmut|Fatih Sultan Mehmet|Yeniçeri Ocağı I. Murat döneminde kuruldu.
2|5|Ordu|Yeniçeri Ocağı hangi yıl kaldırıldı?|1826|1789|1839|1876|1.000 kişiyle kurulan ocak 1826’da kaldırıldığında 100 bini geçmişti.
2|5|Ordu|Tımarlı Sipahi sisteminin çökme sebebi nedir?|Fetihlerin durması, savaşların uzaması ve toprak kaybı|Yeniçerilerin sayısının azalması|Donanmanın büyümesi|Ateşli silahların yasaklanması|Fetihler durup savaşlar uzayınca sistem çöktü.
2|5|Ordu|15. ve 16. yüzyılda dünyanın en büyük donanması hangi devletindi?|Osmanlı|İspanya|İngiltere|Venedik|O yüzyıllarda en büyük donanma Osmanlı’nındı.
2|5|Hukuk|Osmanlı’nın Anadolu ve Balkanlarda genişlemesinin en büyük faktörü nedir?|Adalete önem verilmesi|Kapitülasyonlar|Matbaanın kullanılması|Dış borçlar|Adalet duygusu farklı milletleri Osmanlı himayesine çekti.
2|5|Hukuk|15-16. yüzyılda adalete timsal olmuş kişiler kimlerdir?|İbn Kemal ve Ebussuud Efendi|Ali Kuşçu ve Molla Hüsrev|Ak Şemseddin ve Ali Kuşçu|Katip Çelebi ve Evliya Çelebi|Adalet timsalleri İbn Kemal ve Ebussuud Efendi’dir.
2|6|Hukuk|Osmanlı adalet sistemi hangi yüzyıldan itibaren işleyemez hale geldi?|19. yüzyıl|15. yüzyıl|16. yüzyıl|17. yüzyıl|Rüşvet ve liyakatsizlik 19. yüzyıldan itibaren sistemi işlemez yaptı.
2|6|Eğitim|Aşağıdakilerden hangisi 15-16. yüzyıl Osmanlı hocalarından biri değildir?|Ebussuud Efendi|Molla Hüsrev|Ali Kuşçu|Ak Şemseddin|Kitap hocalar olarak Molla Hüsrev, Ali Kuşçu ve Ak Şemseddin’i sayar; Ebussuud adalet timsalidir.
2|6|Eğitim|Osmanlı eğitim sisteminin çökmesine müfredatta yapılan hangi değişiklik neden oldu?|Pozitif ilimlerin ders programından çıkarılması|Dinî derslerin kaldırılması|Yabancı dil derslerinin eklenmesi|Medreselerin sayısının artırılması|Pozitif ilimler çıkarılınca eğitim sistemi çöktü.
2|6|Eğitim|II. Mahmut döneminde batılı tarzda okullar açılması eğitimde neye yol açtı?|İkili bir görüntüye|Medreselerin kapanmasına|Eğitimin tamamen düzelmesine|Okulların yasaklanmasına|Medrese ve batı tarzı okul yan yana kalınca eğitim ikili oldu.
2|6|Toprak|Fetihlerle kazanılan toprak hangi adlarla çiftçiye dağıtılırdı?|Tımar, zeamet, has|Vakıf, mülk, mîrî|İltizam, malikâne, esham|Ocaklık, yurtluk, paşmaklık|Topraklar tımar, zeamet ve has adıyla dağıtılırdı.
2|6|Toprak|Kaç yıl üst üste işlenmeyen toprak sahibinden alınırdı?|İki yıl|Bir yıl|Beş yıl|On yıl|İki yıl işlenmeyen toprak başkasına verilirdi.
2|6|Toprak|Toprak sistemi sayesinde devlet ne kazanırdı?|Bedava asker (Tımarlı Sipahi)|Donanma|Kapitülasyon geliri|Dış borç|Toprağı işleyen kişi devlete Tımarlı Sipahi yetiştirirdi.
2|7|Ekonomi|Osmanlı Devleti ilk defa hangi savaşta dış borç aldı?|Kırım Savaşı|93 Harbi|Trablusgarp Savaşı|Balkan Savaşları|İlk dış borç Kırım Savaşı’nda alındı.
2|7|Ekonomi|Osmanlı Devleti hangi yıl iflas etti?|1881|1856|1876|1908|Yüksek faizli borçlar ödenemeyince devlet 1881’de iflas etti.
2|7|Azınlık|Dünyaya milliyetçilik akımını yayarak Osmanlı’yı dağılma sürecine sokan olay hangisidir?|1789 Fransız İnkılabı|Sanayi İnkılabı|Coğrafi Keşifler|Rönesans|Fransız İnkılabı’nın milliyetçiliği azınlıkları etkiledi.
2|7|Azınlık|Osmanlı’nın sürekli geri çekilmeye başladığı olay hangisidir?|1683 Viyana bozgunu|1770 Çeşme baskını|1878 Berlin Kongresi|1911 Trablusgarp Savaşı|1683 Viyana bozgunundan itibaren devlet geri çekildi.
2|7|Azınlık|Balkanlarda “Slavların koruyucusu” sıfatıyla Osmanlı’nın iç işlerine karışan devlet hangisidir?|Rusya|İngiltere|Fransa|İtalya|Rusya Slavların koruyucusu sıfatını kullandı.
2|7|Azınlık|1915 yılına gelindiğinde Balkanlarda nereye kadar tüm topraklar elden çıkmıştı?|Edirne|Selanik|Belgrad|Sofya|1915’te Edirne’ye kadar topraklar kaybedilmişti.
2|7|Keşifler|Türklerin denetiminde olan iki önemli ticaret yolu hangisidir?|İpek Yolu ve Baharat Yolu|Kral Yolu ve Kürk Yolu|Amber Yolu ve Tuz Yolu|Kervan Yolu ve Deniz Yolu|Türkler İpek ve Baharat yollarını denetliyordu.
2|7|Keşifler|Kanarya ve Azor adalarını keşfeden Portekizli prens kimdir?|Gemici Henrique|Bartolomeu Dias|Vasco da Gama|Macellan|Prens Henrique (Gemici Henry) bu adaları keşfetti.
2|8|Keşifler|Afrika’nın en güney ucu Ümit Burnu’na ulaşan kişi kimdir?|Bartolomeu Dias|Kristof Kolomb|Macellan|Marco Polo|Ümit Burnu’na Bartolomeu Dias ulaştı.
2|8|Keşifler|Kristof Kolomb batıya doğru ilk seferine hangi yıl çıktı?|1492|1453|1519|1506|Kolomb Ağustos 1492’de üç gemiyle yola çıktı.
2|8|Keşifler|Macellan nerede öldürüldü?|Filipinler|Hindistan|Ümit Burnu|Kanarya Adaları|Macellan Filipinler’de yerli halkı zorla Hristiyan yapmaya çalışırken öldürüldü.
2|8|Keşifler|Coğrafi keşiflerin Osmanlı’ya etkisi aşağıdakilerden hangisidir?|Kervan sisteminin çökmesi ve vergi gelirlerinin düşmesi|Osmanlı’nın Amerika’yı keşfetmesi|Ticaret gelirlerinin artması|Osmanlı sanayisinin güçlenmesi|Ticaret yolu değişince kervanlar çöktü, vergi geliri düştü.
2|8|Rönesans|Eski Yunanca eserleri Arapçaya çevirtip İslam dünyasında bilimsel patlamaya yol açanlar kimlerdir?|Abbasi halifeleri|Emevi halifeleri|Osmanlı padişahları|Selçuklu sultanları|800’lü yıllarda Abbasi halifeleri bu çevirileri yaptırdı.
2|8|Kapitülasyon|Kapitülasyon nedir?|Bir ülkede yabancılara o ülke vatandaşlarına tanınmayan ayrıcalıklar verilmesi|Savaş tazminatı|Dış borç anlaşması|Toprak dağıtım sistemi|Kapitülasyon yabancılara tanınan ayrıcalıklardır.
2|9|Kapitülasyon|Osmanlı ilk kapitülasyonları hangi yıl hangi devlete verdi?|1535 yılında Fransa’ya|1453 yılında Venedik’e|1740 yılında İngiltere’ye|1683 yılında Avusturya’ya|İlk ayrıcalıklar 1535’te Fransa’ya verildi.
2|9|Kapitülasyon|1535 kapitülasyonlarıyla Fransız tüccarlar ne kadar gümrük vergisi ödeyecekti?|%3|%10|%1|%25|Malın değeri üzerinden %3 gümrük vergisi ödenecekti.
2|9|Kapitülasyon|Kapitülasyonları süresiz hale getiren 1740 anlaşması kimler arasında yapıldı?|I. Mahmut ile XV. Louis|Kanuni ile I. François|II. Mahmut ile Napolyon|III. Selim ile XVI. Louis|1740’ta I. Mahmut ile XV. Louis anlaşması yapıldı.
2|9|Kapitülasyon|Kapitülasyonların tek taraflı kaldırılmasına en büyük tepkiyi kim verdi?|Almanya ve Avusturya-Macaristan|İngiltere ve Fransa|Rusya ve İtalya|Yunanistan ve Bulgaristan|En büyük tepki müttefikler Almanya ve Avusturya-Macaristan’dan geldi.
2|9|Kapitülasyon|Türk Milleti kapitülasyonlardan hangi antlaşmayla kurtuldu?|Lozan Barış Antlaşması|Mondros Ateşkesi|Sevr Antlaşması|Mudanya Ateşkesi|Kapitülasyonlar Lozan ile kaldırıldı.
2|10|Sanayi|Sanayi inkılabı ilk olarak hangi ülkede ortaya çıktı?|İngiltere|Fransa|Almanya|İtalya|Sömürgeleri ve hammaddesi sayesinde İngiltere’de başladı.
2|10|Sanayi|Sanayi inkılabında buhar makinesi hangi yıl icat edildi?|1764|1716|1785|1801|Buhar makinesi 1764’te icat edildi.
2|10|Sanayi|1801-1911 arasında Avrupa’da milli hasıla kaç kat arttı?|145 kat|10 kat|45 kat|1000 kat|Nüfus %1,26 artarken milli hasıla 145 kat arttı.
2|10|Sanayi|Avrupalıların alacaklarını bizzat toplamak için kurdukları idare hangisidir?|Düyûn-ı Umûmiyye|Divan-ı Hümayun|Meclis-i Mebusan|Ahilik Teşkilatı|1881 iflasından sonra Düyûn-ı Umûmiyye kuruldu.
2|10|Sanayi|Osmanlı borçlarının ödenmesi hangi antlaşmayla programa bağlandı?|Lozan|Sevr|Paris|Berlin|Borçlar Lozan’da programa bağlandı ve 1950’lere kadar ödendi.
2|10|Fransız|Fransız İnkılabı hangi tarihte başladı?|14 Temmuz 1789|29 Ekim 1789|1 Ocak 1776|3 Kasım 1839|14 Temmuz 1789’da krala karşı isyan başladı.
2|10|Fransız|Mutlak gücün yenilebileceği izlenimini doğuran olay hangisidir?|1776 Amerikan Bağımsızlık Savaşı|Coğrafi Keşifler|Kırım Savaşı|Haçlı Seferleri|Amerikan Bağımsızlık Savaşı’nın başarısı bu izlenimi doğurdu.
2|11|Fransız|Fransız İnkılabı en şiddetli etkisini hangi tür devletlerde gösterdi?|Çok uluslu büyük devletlerde|Küçük şehir devletlerinde|Ada devletlerinde|Tek uluslu devletlerde|Osmanlı gibi çok uluslu devletler en çok etkilendi.
2|11|Jeopolitik|Jeopolitik hangi iki kelimenin birleşmesinden oluşur?|Yer ve politika|Coğrafya ve ekonomi|Toprak ve ordu|Deniz ve kara|Jeopolitik yer ve politika kelimelerinden oluşur.
2|11|Jeopolitik|“Ben askerî meseleleri olduğu gibi, siyasi meseleleri de haritadan mütalaa ederim.” sözü kime aittir?|Mustafa Kemal Atatürk|Nicholas Spykman|Haushofer|Arnold Toynbee|Atatürk jeopolitiğin önemini bu sözle vurgular.
2|11|Jeopolitik|Jeopolitiği “güvenlik politikasının coğrafi unsurlara göre planlanması” olarak tanımlayan kimdir?|Nicholas Spykman|Haushofer|Arnold Toynbee|Marco Polo|Amerikalı Spykman bu tanımı yapar.
2|12|Jeopolitik|Aşağıdakilerden hangisi jeopolitiğin değişmeyen unsurlarındandır?|Ülkenin yeryüzündeki konumu|Nüfus|Siyasi rejim|Askerî değerler|Konum, sınır ve toprak değişmeyen unsurlardır.
2|12|Jeopolitik|Aşağıdakilerden hangisi üretilen jeopolitik teorilerden biri değildir?|Uzay Hâkimiyet Teorisi|Deniz Hâkimiyet Teorisi|Kara Hâkimiyet Teorisi|Hava Hâkimiyet Teorisi|Deniz, kara ve hava hâkimiyet teorileri sayılır.
2|12|Jeopolitik|Osmanlı topraklarını paylaşmak için anlaşan büyük devletlere ne ad verilir?|Düvel-i Muazzama|Düyûn-ı Umûmiyye|Kuva-yı Milliye|Meclis-i Mebusan|Düvel-i Muazzama büyük devletler demektir.
2|13|İngiltere|İngiltere desteğiyle Ruslar Osmanlı donanmasını nerede yaktı?|Çeşme|Navarin|Sinop|Preveze|1770’te Çeşme’de Osmanlı donanması yakıldı.
2|13|İngiltere|İngiltere 1878’de ve 1881’de sırasıyla hangi yerleri işgal etti?|Kıbrıs ve Mısır|Mısır ve Kıbrıs|Irak ve Filistin|Malta ve Girit|93 Harbi sonrası 1878 Kıbrıs, 1881 Mısır işgal edildi.
2|13|Rusya|Rusya’da sıcak denizlere inme politikasını başlatan çar kimdir?|I. Petro|I. Nikola|II. Katerina|II. Nikola|Çar I. Petro sıcak denizlere inme politikasını benimsedi.
2|13|Rusya|Osmanlı Devleti’ne “Hasta Adam” yakıştırmasını kim yapmıştır?|Çar I. Nikola|Çar I. Petro|Napolyon|Bismarck|Hasta Adam yakıştırması Çar I. Nikola’ya aittir.
2|14|Rusya|1829 Edirne Antlaşması ile Osmanlı hangi devletin bağımsızlığını tanıdı?|Yunanistan|Sırbistan|Bulgaristan|Romanya|Edirne Antlaşması ile Yunanistan bağımsız oldu.
2|14|Rusya|Kırım Savaşı’nda Osmanlı’nın yanında yer alan devletler hangileridir?|İngiltere, Fransa ve Piyemonte|Almanya ve Avusturya|Rusya ve İtalya|İspanya ve Portekiz|Osmanlı İngiliz, Fransız ve Piyemonte ile koalisyon kurdu.
2|14|Rusya|93 Harbi sonunda Ruslar Doğu Anadolu’da hangi yerleri aldı?|Kars, Ardahan ve Batum|Erzurum, Van ve Muş|Trabzon, Rize ve Artvin|Sivas, Erzincan ve Malatya|Ruslar Kars, Ardahan ve Batum’u ele geçirdi.
2|14|Rusya|93 Harbi sonunda hangi devlet bağımsız değil özerk oldu?|Bulgaristan|Sırbistan|Karadağ|Romanya|Sırbistan, Karadağ, Romanya bağımsız; Bulgaristan özerk oldu.
2|14|Fransa|Türk-Fransız ilişkilerinde dönüm noktası hangi padişah dönemidir?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|Yavuz Sultan Selim|II. Mahmut|Kanuni, Fransa prensini esaretten kurtardı.
2|14|Fransa|Napolyon Bonaparte 1798’de nereye saldırdı?|Mısır|Cezayir|Tunus|Suriye|Napolyon 1798’de Mısır’a saldırdı.
2|14|Fransa|Fransa 1830’da hangi Osmanlı toprağına saldırdı?|Cezayir|Mısır|Fas|Lübnan|Fransa 1830’da Cezayir’e saldırdı.
2|14|Avusturya|Osmanlı-Avusturya ilişkilerinde dönüm noktası hangi olaydır?|1683 Viyana Kuşatması yenilgisi|1529 Viyana Kuşatması|Mohaç Meydan Savaşı|Kırım Savaşı|1683 yenilgisiyle üstünlük Avusturya’ya geçti.
2|14|Avusturya|Avusturya-Macaristan 1908’de hangi Osmanlı toprağını ilhak etti?|Bosna-Hersek|Sırbistan|Girit|Trablusgarp|1908’de Bosna-Hersek ilhak edildi.
2|15|Almanya|Almanya milli birliğini hangi yıl tamamladı?|1871|1861|1789|1908|Almanya 1871’de birliğini tamamladı.
2|15|Almanya|Almanya’nın Osmanlı topraklarında başlattığı demiryolu projesi hangisidir?|Berlin-Bağdat-Basra|Hicaz Demiryolu|Şark Demiryolu|İzmir-Aydın|Almanlar Berlin’den Bağdat ve Basra’ya demiryolu projesine giriştiler.
2|15|Almanya|Osmanlı’nın Almanya’ya yaklaşmasının sebebi nedir?|Almanya’nın Osmanlı toprağında gözü yokmuş gibi görünmesi|Almanya’nın Osmanlı’ya komşu olması|Almanya’nın kapitülasyonlardan vazgeçmesi|Almanya’nın Müslüman olması|Almanya toprak istemiyor gibi göründüğü için güven verdi.
2|15|İtalya|İtalya siyasi birliğini hangi yıl tamamladı?|1861|1871|1911|1789|İtalya 1861’de birliğini tamamladı.
2|15|İtalya|İtalya 1911’de Osmanlı’dan hangi yerlerin terkini istedi?|Trablusgarp ve Bingazi|Kıbrıs ve Girit|Mısır ve Sudan|Tunus ve Cezayir|İtalya Trablusgarp ve Bingazi’yi istedi.
`;
