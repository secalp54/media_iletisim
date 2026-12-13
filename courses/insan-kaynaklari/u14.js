// Ünite 14 · İşgören Sağlığı ve Güvenliği. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite14.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'İşgören Sağlığı ve Güvenliği',
  short: 'Meslek hastalıkları, stres, iş kazaları ve Türkiye’de İSG',
  color: '#5B4B8A',
  e: '⛑️',
  cards: [
    { id: '14-giris', e: '⛑️', t: 'İSG neden önemli?', p: 3,
      s: ['Kötü çalışma koşulları işgören sağlığını ve **toplum sağlığını** tehdit eder.',
          'İş kazalarıyla **zor yetişen**, nitelikli insanlar kaybedilir.',
          'İşgören sağlığı ve güvenliği **İKY**’nin en önemli alanlarından biridir.',
          'Kaza geçiren işgören **gelirini** kaybedebilir ve kendini **yük** gibi hisseder.',
          'Kazalar işgörenin ailesine ve **tüm topluma** zarar verir.'],
      q: 'İşgören sağlığı ve güvenliği kimin en önemli sorumluluk alanlarındandır?', a: 'İnsan kaynakları yönetiminin',
      h: 'Kaza = insan, gelir ve toplum kaybı.' },
    { id: '14-tanim', e: '🩺', t: 'İş sağlığı ve iş güvenliği', p: 5,
      s: ['**İş sağlığı** çalışanları bedensel, ruhsal ve **sosyal** yönden en yüksek düzeye getirir.',
          'İş sağlığı **işi insana**, insanı işe uydurmayı amaçlar.',
          'İş sağlığı bugün **fiziksel ve ruhsal** sağlığı birlikte kapsar.',
          '**Güvenlik**, fiziksel sağlığın korunmasıyla ilgili bir kavramdır.',
          '**İş güvenliği** işyerini **tehlikelerden uzaklaştıran** sistemli çalışmalardır.'],
      q: 'İşyerlerini işin yürütümünden doğan tehlikelerden uzaklaştıran sistemli çalışmalara ne denir?', a: 'İş güvenliği',
      h: 'Sağlık bedenle ruh, güvenlik tehlikeyle ilgili.' },
    { id: '14-meslek', e: '🏭', t: 'Meslek hastalıkları', p: 13,
      s: ['**Meslek hastalıkları** mesleki etkilere bağlı ortaya çıkar ve **gittikçe artar**.',
          'Tanımı **506** sayılı Sosyal Sigortalar Kanunu’nun **11. maddesindedir**.',
          'Zararlı maddeler varsa meslek hastalıkları **tüm çalışanları** etkiler.',
          'AB’de çalışan **150 milyon** işçinin yaklaşık **dörtte biri** tehlikeli maddelerden etkilenir.'],
      q: 'Meslek hastalığı hangi kanunun 11. maddesinde tanımlanır?', a: '506 sayılı Sosyal Sigortalar Kanunu',
      h: '506, 11. madde.' },
    { id: '14-neden', e: '🧪', t: 'Meslek hastalıklarının nedenleri', p: 15,
      s: ['Meslek hastalıklarının nedenleri **dört** grupta incelenir.',
          '**Kimyasal** etkenler meslek hastalığına **en fazla** neden olan etkenlerdir.',
          '**Biyolojik** etkenler özellikle **yiyecek ve içecek** sektörünü tehdit eder.',
          '**Sosyo-psikolojik** etkenler uzun dönemde **davranış bozukluğu** yaratır.',
          'Önleme sorumluluğunun çoğu **yönetime** düşer. **Rutin sağlık kontrolü** yapılmalıdır.'],
      x: ['Fiziksel: radyasyon, toz, titreşim, gürültü', 'Biyolojik: virüs, bakteri, mantar', 'Sosyo-psikolojik: katı disiplin, yorgunluk, düzensiz saatler'],
      q: 'Endüstride meslek hastalığına en fazla neden olan etkenler hangileridir?', a: 'Kimyasal etkenler',
      h: 'Kimyasal, fiziksel, biyolojik, sosyo-psikolojik.' },
    { id: '14-stres', e: '😣', t: 'Stres', p: 18,
      s: ['Stres “**çağımızın hastalığı**” olarak nitelendirilir.',
          'Stres, istekler kişinin **karşı koyma gücünü aştığında** ortaya çıkan tepkilerdir.',
          '**Bireysel nedenler**: aile, evlilik, çocuk ve **ekonomik** sıkıntılar.',
          '**Örgütsel nedenler**: kapasiteyi aşan talepler, **rol çatışması**, yönetim stili.'],
      q: 'Hangi sağlık sorunu “çağımızın hastalığı” olarak nitelendirilir?', a: 'Stres',
      h: 'Stres evden de gelir, işten de.' },
    { id: '14-alkol', e: '🍷', t: 'Alkol ve uyuşturucu', p: 21,
      s: ['Alkolizm uzmanlarca bir **hastalık** olarak tanımlanır.',
          'İnsan sağlığına etkisinde kalp, kanser ve zihinsel hastalıklardan sonra **dördüncü** sıradadır.',
          '**Psikolojik**, **biyolojik** ve demografik faktörler kullanıma yol açar.',
          'Araştırmalar alkolizmin **kalıtımla** ilişkili olduğunu gösterdi.',
          '**İşgören Destek Programları** pahalıdır ama önleme maliyeti **daha düşüktür**.'],
      x: ['Orta yaş grubunda bağımlılık daha yüksektir.', 'Erkekler kadınlardan, bekârlar evlilerden daha çok içer.', 'Üst düzey yöneticiler içkiye daha eğilimlidir.'],
      q: 'Alkolizm insan sağlığına etkisi bakımından kaçıncı sıradadır?', a: 'Dördüncü',
      h: 'Kalp, kanser, zihin, sonra alkol.' },
    { id: '14-kaza', e: '⚠️', t: 'İş kazaları', p: 26,
      s: ['**ILO**’ya göre dünyada her yıl **270 milyon** iş kazası olur.',
          'Her gün yaklaşık **6 bin 300** kişi iş kazası ya da meslek hastalığıyla ölür.',
          'Türkiye iş kazalarında dünyada **üst sıralardadır**.',
          'Kazaların yaklaşık **%80**’i **güvensiz hareketlerden**, yani insandan kaynaklanır.',
          'Kazaların yaklaşık **%20**’si **güvensiz şartlardan**, yani örgütten kaynaklanır.'],
      q: 'İş kazalarının yaklaşık yüzde kaçı güvensiz hareketlerden kaynaklanır?', a: '%80',
      h: '80 insan, 20 şartlar.' },
    { id: '14-onleme', e: '🦺', t: 'İş kazalarının önlenmesi', p: 29,
      s: ['Sadece güvensiz koşulları kaldırmak **yeterli değildir**.',
          'Türkiye’de kazanın **kader** olduğu inancı hâlâ vardır.',
          '**2002**’de Metal iş kolunda kazaların **%57**’si kurallara uymamaktan kaynaklandı.',
          'Kazayı önlemek hem işgörenin hem **yönetimin** sorumluluğudur.',
          '**İSG kültürü**, güvenli yaşamayı bir **yaşam biçimi** olarak kabul etmektir.'],
      q: '2002’de Metal iş kolunda kazaların yüzde kaçı kurallara uymamaktan kaynaklandı?', a: '%57',
      h: 'Kural uy, kader deme.' },
    { id: '14-program', e: '📋', t: 'Sağlık ve güvenlik programları', p: 31,
      s: ['Programların temel amacı sorunları **ortaya çıkmadan önlemektir**.',
          'Sağlık ve güvenlik yönetimi yönetimin **en zor** alanlarındandır.',
          '**İSG Yönetim Sistemi** **sürekli iyileştirme** yaklaşımıyla çalışır.'],
      x: ['İSG’ye kanıtlanmış bağlılık', 'Bütçeden pay ayırmak', 'İşgören katılımı ve işçi-işveren komiteleri', 'Yeni gelenleri ve nezaretçileri eğitmek', 'Ödül sistemi ve güvenlik denetimleri'],
      q: 'Sağlık ve güvenlik programlarının temel amacı nedir?', a: 'Sorunları ortaya çıkmadan önlemek',
      h: 'Tedavi değil önleme.' },
    { id: '14-osmanli', e: '⛏️', t: 'Türkiye’de İSG’nin tarihi', p: 35,
      s: ['Osmanlı’da ilk İSG düzenlemeleri **maden** sektöründe çıktı.',
          '**1865**’te **Dilaver Paşa Nizamnamesi** hazırlandı. 100 maddeden oluşur.',
          'Bu nizamname İSG ile ilgili **ilk yasal belgedir**.',
          'Cumhuriyet’in ilk düzenlemesi **1924** tarihli 394 sayılı **Hafta Tatili Yasasıdır**.',
          '**1930** tarihli **1593** sayılı Umumi Hıfzısıhha Yasası işyerine sağlık hizmetini başlattı.'],
      x: ['1926: Borçlar Yasası 332. madde, işverenin hukuki sorumluluğu'],
      q: 'İş sağlığı ve güvenliğiyle ilgili ilk yasal belge hangisidir?', a: '1865 Dilaver Paşa Nizamnamesi',
      h: '1865 maden, 1924 hafta tatili, 1930 hıfzısıhha.' },
    { id: '14-yasa', e: '📜', t: 'Bugünkü yasal çerçeve', p: 38,
      s: ['Anayasa’nın **50. maddesi**: Kimse yaşına ve gücüne uymayan işte çalıştırılamaz.',
          'Anayasa’nın **56. maddesi**: Herkes **sağlıklı çevrede** yaşama hakkına sahiptir.',
          '**4857** sayılı İş Yasası da iş güvenliğini düzenler.',
          'Müstakil İSG kanunu ancak **2012**’de çıkarıldı. Bu **6331** sayılı kanundur.',
          '6331 sayılı kanun **çırak ve stajyerler** dahil tüm çalışanlara uygulanır.'],
      q: 'Türkiye’de müstakil İş Sağlığı ve Güvenliği Kanunu hangisidir?', a: '2012 tarihli 6331 sayılı kanun',
      h: '6331, 2012.' }
  ],
  timeline: [
    [1865, '1865', 'Dilaver Paşa Nizamnamesi hazırlandı'],
    [1924, '1924', '394 sayılı Hafta Tatili Yasası çıktı'],
    [1926, '1926', 'Borçlar Yasası işverenin sorumluluğunu getirdi'],
    [1930, '1930', '1593 sayılı Umumi Hıfzısıhha Yasası yürürlüğe girdi'],
    [2012, '2012', '6331 sayılı İş Sağlığı ve Güvenliği Kanunu kabul edildi']
  ],
  pairs: [
    ['506 sayılı kanun', 'Meslek hastalığı tanımı'], ['Kimyasal etkenler', 'En fazla meslek hastalığı'], ['Stres', 'Çağımızın hastalığı'], ['Alkolizm', 'Dördüncü sıra'],
    ['Güvensiz hareket', '%80'], ['Güvensiz şart', '%20'], ['ILO', '270 milyon kaza'], ['Dilaver Paşa', '1865'],
    ['394 sayılı yasa', 'Hafta tatili'], ['6331 sayılı kanun', '2012']
  ]
};

export const rows = `
14|3|Giriş|İş kazaları ve meslek hastalıkları sonucu ne kaybedilir?|Zor yetişen, nitelikli insanlar|Yalnız çalışanın kullandığı araç ve gereçler|Yalnız işletmenin kısa vadeli pazar payı|Yalnız stoklar ve malzeme kayıtları|Nitelikli insanlar kaybedilir.|Yalnız üretim işinin bir vardiyası
14|3|Giriş|İşgören sağlığı ve güvenliği kimin en önemli sorumluluk alanlarındandır?|İnsan kaynakları yönetiminin|Muhasebenin|Pazarlamanın|Halkla ilişkilerin|Bu İKY’nin sorumluluğudur.
14|4|Giriş|Aşağıdakilerden hangisi iş sağlığı ve güvenliğinin amaçlarındandır?|Çalışanları uygun işlere yerleştirmek|Ücretleri düşürmek|Mesaiyi uzatmak|Denetimi kaldırmak|Uygun işe yerleştirme bir amaçtır.
14|6|Tanım|İş sağlığı neyi amaçlar?|İşi insana, insanı işe adapte etmeyi|Çalışanı sağlık durumuna bakılmaksızın mevcut işe uydurmayı|İşin tasarımını sağlık koşullarından ayrı tutup yalnız verimi artırmayı|İş ve çalışma ortamını değiştirmeden yalnız istirahat süresini uzatmayı|İş sağlığı uyumu amaçlar.|Yalnız işin ekonomik amacını çalışanın görevine göre belirlemeyi
14|6|Tanım|İş sağlığı kavramı bugün neyi kapsar?|Fiziksel ve ruhsal sağlığı|Yalnız bedensel sağlık ve iş güvenliği eğitimi|Yalnız ruhsal sağlık ve kariyer danışmanlığı|Yalnız fiziksel risk takibi ve ücret planlaması|İş sağlığı ikisini birlikte kapsar.|Yalnız mesleki beceri ve işe etkinlik ölçümü
14|7|Tanım|Güvenlik hangi sağlığın korunmasıyla ilgilidir?|Fiziksel sağlık|Ruhsal sağlık|Ekonomik sağlık|Toplumsal sağlık|Güvenlik fiziksel sağlıkla ilgilidir.
14|7|Tanım|İşyerlerini tehlikelerden uzaklaştıran sistemli çalışmalara ne denir?|İş güvenliği|İş analizi|İş zenginleştirme|İş rotasyonu|Bu iş güvenliğidir.
14|8|Önem|İş kazalarından en çok kim etkilenir?|Risklerle karşılaşan işgörenler|Müşteriler|Rakipler|Tedarikçiler|En çok işgörenler etkilenir.
14|9|Önem|Sakat kalan işgören kendini nasıl hisseder?|Ailesine ve topluma yük olarak|Daha güçlü|Daha zengin|Mutlu|Kendini yük gibi hisseder.
14|10|Önem|Güvenli ve sağlıklı çalışma ortamı yaratmak nasıl bir işletmenin önceliği olmalıdır?|Sosyal sorumluluğa sahip|Sadece kâr odaklı|Küçük|Yabancı|Sosyal sorumlu işletmenin önceliğidir.
14|13|Meslek|Meslek hastalığı hangi kanunun 11. maddesinde tanımlanır?|506 sayılı Sosyal Sigortalar Kanunu|4857 sayılı İş Yasası|6331 sayılı kanun|2821 sayılı kanun|Tanım 506 sayılı kanundadır.
14|14|Meslek|Zararlı maddeler varsa meslek hastalıkları kimleri etkiler?|Tüm çalışanları|Yalnızca üretim hattını yönetenleri|Sadece işe yeni başlamış ve deneyimsiz çalışanları|Sadece yönetim kademesindeki personeli|Meslek hastalığı tüm çalışanları etkiler.|Yalnızca dışarıdan gelen ziyaretçileri
14|14|Meslek|AB’de tehlikeli maddelerden etkilenen işçi oranı yaklaşık nedir?|Dörtte bir|Yarısı|Tamamı|Onda bir|Yaklaşık dörtte biri etkilenir.
14|15|Neden|Meslek hastalıklarının nedenleri kaç grupta incelenir?|Dört|İki|Üç|Beş|Dört grupta incelenir.
14|15|Neden|Endüstride meslek hastalığına en fazla neden olan etkenler hangileridir?|Kimyasal etkenler|Fiziksel etkenler|Biyolojik etkenler|Sosyo-psikolojik etkenler|En fazla kimyasal etkenler neden olur.
14|15|Neden|Radyasyon ve gürültü hangi etken grubundadır?|Fiziksel|Kimyasal|Biyolojik|Sosyo-psikolojik|Bunlar fiziksel etkenlerdir.
14|15|Neden|Biyolojik etkenler özellikle hangi sektörü tehdit eder?|Yiyecek ve içecek|Bankacılık|Eğitim|Yazılım|Biyolojik etkenler gıda sektörünü tehdit eder.
14|16|Neden|Endüstriyel yorgunluk hangi etken grubundadır?|Sosyo-psikolojik|Kimyasal|Fiziksel|Biyolojik|Bu sosyo-psikolojik etkendir.
14|17|Neden|Meslek hastalıklarını önleme sorumluluğunun çoğu kime düşer?|Yönetime|Sadece işçiye|Sadece devlete|Sendikaya|Sorumluluğun çoğu yönetimdedir.
14|17|Neden|Meslek hastalıkları süreçle ortaya çıktığı için ne yapılmalıdır?|Rutin sağlık kontrolleri|Ücret artışı|Tatil|Terfi|Rutin sağlık kontrolü yapılmalıdır.
14|18|Stres|Hangi sorun “çağımızın hastalığı” olarak nitelendirilir?|Stres|Alkolizm|Grip|Obezite|Stres çağımızın hastalığıdır.
14|19|Stres|Aile ve ekonomik sıkıntılar stresin hangi nedenlerindendir?|Bireysel|Örgütsel|Fiziksel|Kimyasal|Bunlar bireysel nedenlerdir.
14|20|Stres|Rol çatışmaları stresin hangi nedenlerindendir?|Örgütsel|Bireysel|Biyolojik|Kalıtsal|Rol çatışması örgütsel nedendir.
14|21|Alkol|Alkolizm uzmanlar tarafından nasıl tanımlanır?|Hastalık|Alışkanlık|Suç|Hobi|Alkolizm bir hastalıktır.
14|21|Alkol|Alkolizm insan sağlığına etkisi bakımından kaçıncı sıradadır?|Dördüncü|Birinci|İkinci|Onuncu|Alkolizm dördüncü sıradadır.
14|22|Alkol|Alkol ve uyuşturucu kullanımına iten nedenlerin başında ne gelir?|Psikolojik faktörler|Biyolojik faktörler|Demografik faktörler|Coğrafi faktörler|Başta psikolojik faktörler gelir.
14|23|Alkol|Araştırmalar alkolizmin neyle ilişkili olduğunu ortaya çıkarmıştır?|Kalıtımla|Hava durumuyla|Boy uzunluğuyla|Meslek unvanıyla|Alkolizm kalıtımla ilişkilidir.
14|23|Alkol|Hangi yaş grubunda alkol bağımlılığı daha yüksektir?|Orta yaş|Çocukluk|Gençlik|İleri yaş|Orta yaşta daha yüksektir.
14|25|Alkol|İşgören Destek Programları neden yaygın uygulanır?|Önleme maliyeti sorun maliyetinden düşük olduğu için|Yasal zorunluluk olduğu için|Ucuz olduğu için|Moda olduğu için|Önlemek daha ucuzdur.
14|26|Kaza|ILO’ya göre dünyada her yıl kaç iş kazası olur?|270 milyon|27 milyon|2,7 milyon|160 milyon|Her yıl 270 milyon kaza olur.
14|26|Kaza|ILO’ya göre her gün yaklaşık kaç kişi iş kazası ya da meslek hastalığıyla ölür?|6 bin 300|630|63 bin|600 bin|Her gün yaklaşık 6 bin 300 kişi ölür.
14|26|Kaza|ILO’ya göre kaç kişi meslek hastalığına yakalanır?|160 milyon|270 milyon|16 milyon|1 milyon|160 milyon kişi yakalanır.
14|26|Kaza|Türkiye iş kazaları bakımından dünyada nerededir?|Üst sıralarda|En alt sırada|Ortada|Hiç kaza yok|Türkiye üst sıralardadır.
14|27|Kaza|İş kazalarının yaklaşık yüzde kaçı güvensiz hareketlerden kaynaklanır?|%80|%20|%50|%57|Yaklaşık %80’i güvensiz hareketlerdendir.
14|28|Kaza|İş kazalarının yaklaşık yüzde kaçı güvensiz şartlardan kaynaklanır?|%20|%80|%50|%5|Yaklaşık %20’si güvensiz şartlardandır.
14|28|Kaza|Makinelerin bakımsızlığı hangi kaza nedenidir?|Güvensiz şartlar|Güvensiz hareketler|Kalıtım|Stres|Bu güvensiz şarttır.
14|29|Önleme|Türkiye’de iş kazalarıyla ilgili hangi inanç hâlâ vardır?|Kader ve alın yazısı olduğu|Yalnız eğitim eksikliğinin sonucu olduğu|Sadece üretim hedefleri nedeniyle ortaya çıktığı|Ancak işyerinin eski oluşundan kaynaklandığı|Kader inancı hâlâ vardır.|Çalışma şartlarından bağımsız yalnız yaşa bağlı olduğu
14|29|Önleme|2002’de Metal iş kolunda kazaların yüzde kaçı kurallara uymamaktan kaynaklandı?|%57|%80|%20|%99|Bu oran %57’dir.
14|30|Önleme|İş kazalarını önlemek kimin sorumluluğudur?|Hem işgörenin hem yönetimin|Yalnız işgörenin, yönetimden bağımsız|Yalnız yönetimin, işgöreni sürece katmadan|Yalnız işyeri dışındaki kamu denetçilerinin|İki tarafın da sorumluluğudur.|Yalnız çalışan temsilcisinin, yönetim ve çalışanlardan bağımsız
14|30|Önleme|İSG kurallarına uymayı bir yaşam biçimi olarak kabul etmeye ne denir?|İSG kültürü|İş rotasyonu|Performans değerlendirme|Ücret yönetimi|Bu İSG kültürüdür.
14|31|Program|Sağlık ve güvenlik programlarının temel amacı nedir?|Sorunları ortaya çıkmadan önlemek|Sorun çıktıktan sonra ceza vermek|Ücret belirlemek|Reklam yapmak|Amaç önlemektir.
14|31|Program|İSG Yönetim Sistemi hangi yaklaşım çerçevesinde çalışır?|Sürekli iyileştirme|Tek seferlik çözüm|Cezalandırma|Bekle gör|Sürekli iyileştirme yaklaşımıdır.
14|32|Program|Aşağıdakilerden hangisi etkili güvenlik programının gereklerindendir?|Bütçeden pay ayırmak|Eğitimi kaldırmak|Denetimi azaltmak|Katılımı engellemek|Bütçeden pay ayrılmalıdır.
14|35|Tarih|Osmanlı’da İSG düzenlemeleri ilk hangi sektörde çıktı?|Maden|Tekstil|Tarım|Bankacılık|İlk düzenlemeler madendedir.
14|35|Tarih|Dilaver Paşa Nizamnamesi hangi yıl hazırlandı?|1865|1924|1930|1871|Nizamname 1865’tedir.
14|35|Tarih|Dilaver Paşa Nizamnamesi kaç maddeden oluşur?|100|50|332|20|Nizamname 100 maddedir.
14|36|Tarih|Cumhuriyet’in ilk İSG ile ilgili yasal düzenlemesi hangisidir?|394 sayılı Hafta Tatili Yasası|Borçlar Yasası|Umumi Hıfzısıhha Yasası|6331 sayılı kanun|İlk düzenleme Hafta Tatili Yasasıdır.
14|36|Tarih|Borçlar Yasası’nın hangi maddesi işverenin sorumluluğunu getirdi?|332|11|173|50|Bu 332. maddedir.
14|37|Tarih|İşyerlerine sağlık hizmeti götürme görüşü hangi yasayla başladı?|1593 sayılı Umumi Hıfzısıhha Yasası|394 sayılı yasa|4857 sayılı yasa|506 sayılı yasa|Bu Umumi Hıfzısıhha Yasasıyla başladı.
14|38|Yasa|Anayasa’nın hangi maddesi sağlıklı çevrede yaşama hakkını belirtir?|56|50|18|61|Bu 56. maddedir.
14|39|Yasa|Türkiye’de müstakil İSG kanunu hangi yıl çıkarıldı?|2012|1930|2003|1983|Müstakil kanun 2012’de çıktı.
14|39|Yasa|Müstakil İş Sağlığı ve Güvenliği Kanunu’nun sayısı nedir?|6331|4857|506|1593|Kanun 6331 sayılıdır.
14|39|Yasa|6331 sayılı kanun kimlere uygulanır?|Çırak ve stajyerler dahil tüm çalışanlara|Sadece iş sözleşmesi olan yetişkinlere; stajyerler dışında|Yalnız kamu personeline ve kamudaki stajyerlere|Yalnız özel sektördeki tam zamanlı işçilere|Kanun tüm çalışanlara uygulanır.|Yalnız ağır ve tehlikeli işlerdeki kadrolu çalışanlara
`;
