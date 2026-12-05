// Ünite 4 · Birinci Dünya Savaşı. Kaynak: inkilap-tarihi/pdf/ati101_unite4.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'Birinci Dünya Savaşı',
  short: 'I. Dünya Savaşı',
  color: '#5C4B8A',
  e: '💣',
  cards: [
    { id: '4-almanya', e: '🦅', t: 'Almanya’nın yükselişi', p: 2,
      s: ['19. yüzyılın ikinci yarısında **Almanya ve İtalya** yeni bir denge unsuru oldu; rekabet başladı.',
          'Almanya **1871**’de **Fransa’yı yenerek** birliğini kurdu.',
          'Yer altı kaynakları zengin **Alsace-Lorraine**’i Fransa’dan aldı.',
          'Üretimi artırdı, ordusunu büyüttü; donanması kısa sürede **dünyanın ikinci büyüğü** oldu (birincisi İngiltere).',
          'Bu silahlanma diğer devletleri de **silahlanma yarışına** itti.'],
      q: 'Almanya 1871’de Fransa’dan hangi bölgeyi aldı?', a: 'Alsace-Lorraine',
      h: 'Alsace-Lorraine = Fransa’nın yarası. 1871: Almanya birleşti, Fransa toprak kaybetti, intikam tohumu ekildi.' },
    { id: '4-bloklar', e: '🧱', t: 'Bloklaşma: İttifak ve İtilaf', p: 4,
      s: ['**1879** Almanya + Avusturya-Macaristan ittifakı; **1881**’de Rusya katıldı.',
          'Rusya ile Avusturya’nın **Balkan** çatışması yüzünden Rusya çekildi.',
          'Boşalan yeri **1882**’de **İtalya** doldurdu → **Üçlü İttifak** (Almanya, Avusturya-Macaristan, İtalya).',
          'Fransa **1894**’te Rusya ile ittifak yaptı; İngiltere **1904**’te Fransa, **1907**’de Rusya ile anlaştı.',
          'Böylece **Üçlü İtilaf** (İngiltere, Fransa, Rusya) doğdu.'],
      x: ['Üçlü **İttifak**: Almanya + Avusturya-Macaristan + İtalya', 'Üçlü **İtilaf**: İngiltere + Fransa + Rusya', 'Osmanlı savaşa **İttifak** tarafında (Almanya’nın yanında) girdi.'],
      q: 'Üçlü İtilaf’ı oluşturan devletler hangileridir?', a: 'İngiltere, Fransa ve Rusya',
      h: 'İtilaf = İngiltere’nin “İ”si. İttifak’ta Almanya var: “Alman ittifak”. İtalya önce İttifak’tı, sonra taraf değiştirdi.' },
    { id: '4-somurge', e: '🌍', t: 'Ekonomi ve sömürgecilik', p: 5,
      s: ['Sanayi inkılabıyla **seri üretim** başladı; **üretim fazlası** ve **hammadde** ihtiyacı rekabet doğurdu.',
          'Bu yarış **15. yüzyılda** yeni ülkelerin zenginliklerinin ele geçirilmesiyle başlamıştı.',
          'İngiltere’nin sömürgeleri kendi toprağının **104 katı**ydı: **“üzerinde güneş batmayan imparatorluk”**.',
          'Geç kalan **Almanya ve İtalya** da sömürge aradı; Almanya İngiliz sömürge yollarına göz dikti.',
          'Almanya’nın **Anadolu’daki yatırımları** İngiltere’yi tedbir almaya itti.'],
      q: 'İngiltere’ye neden “üzerinde güneş batmayan imparatorluk” denirdi?', a: 'Sömürgeleri kendi toprağının 104 katı olup dünyanın her yerine yayıldığı için',
      h: 'Dünyanın her saatinde bir İngiliz sömürgesinde güneş var: 104 kat.' },
    { id: '4-milliyetcilik', e: '🗼', t: 'Milliyetçilik', p: 7,
      s: ['**1789 Fransız İnkılabı**’nın milliyetçiliği sürekli sorun çıkardı.',
          '“**Hürriyet, eşitlik, kardeşlik**” kavramları **ulus devlet** isteğini doğurdu.',
          'Çok uluslu **Avusturya-Macaristan** ve **Osmanlı**’da isyanlar çıktı; bunları karşı blok destekledi.',
          'Sunumda simge: Eugene Delacroix’in **“Halka Yol Gösteren Özgürlük”** tablosu.',
          '**Haziran 1914**’te Avusturya veliahdının bir **Sırp milliyetçisi** tarafından öldürülmesi savaşı başlattı.'],
      q: 'Fransız İnkılabı’nın yaydığı kavramlar hangi isteği doğurdu?', a: 'Ulus devlet kurma isteğini',
      h: 'Üç kelime: Hürriyet, Eşitlik, Kardeşlik → bir sonuç: Ulus devlet.' },
    { id: '4-hanedan', e: '👑', t: 'Hanedanlar ve rekabetler', p: 9,
      s: ['Savaştan önce Avrupa’da **Fransa dışındaki** bütün devletler **monarşiydi**.',
          'Hanedanlar: İngiltere **Hannover**, Avusturya-Macaristan **Habsburg**, Rusya **Romanof**, Almanya **Hohenzollern**.',
          'Akraba aileler arasında **İspanya tahtı** konusunda sorun çıktı.',
          '**Alsace-Lorraine**, Fransızların **milli davası** oldu.',
          'Balkanlarda Rusya **Pan-Slavizm** ile Slavları birleştirmek istedi; bu **Avusturya-Macaristan**’ın birliğini tehdit etti.'],
      x: ['İngiltere → **Hannover**', 'Rusya → **Romanof**', 'Almanya → **Hohenzollern** · Avusturya → **Habsburg**'],
      q: 'I. Dünya Savaşı öncesi Avrupa’da monarşiyle yönetilmeyen tek büyük devlet hangisidir?', a: 'Fransa',
      h: 'Fransa ihtilal yaptı, kral yok. Diğer dördünün hanedanı: H-H-R-H.' },
    { id: '4-osmanlipay', e: '🛢️', t: 'Osmanlı’yı paylaşma isteği', p: 11,
      s: ['Coğrafi-stratejik konumu, **pazar ve hammadde** bakirliği Osmanlı’yı savaşın önemli nedenlerinden biri yaptı.',
          'Petrolün enerji olduğu çağda Osmanlı **dünyanın en büyük petrol rezervine** sahipti.',
          '19. yüzyıldan beri paylaşılıyordu: **Fas, Cezayir → Fransa**; **Mısır, Kıbrıs → İngiltere**; **Trablusgarp → İtalya**.',
          'Elde kalan: **Hicaz, Filistin, Lübnan, Suriye, Irak, Anadolu**.',
          'Bu topraklar için asıl rekabet **İngiltere ile Almanya** arasındaydı.'],
      q: 'Osmanlı topraklarına yönelik en ciddi rekabet hangi iki devlet arasındaydı?', a: 'İngiltere ve Almanya',
      h: 'Petrol + pazar = Osmanlı pastası. Pastaya en çok İngiliz ve Alman çatalı uzandı.' },
    { id: '4-baslangic', e: '🔫', t: 'Savaşın başlaması', p: 12,
      s: ['**28 Haziran 1914**: Avusturya veliahdı **François Ferdinand** bir Sırp milliyetçisince öldürüldü.',
          '**23 Temmuz**: Avusturya Sırbistan’a **48 saatlik ültimatom** verdi; Sırbistan Rusya’ya güvenip seferberlik ilan etti.',
          '**28 Temmuz**: Avusturya **Belgrad**’ı bombaladı; Rusya seferberlik ilan etti.',
          '**1 Ağustos** Almanya Rusya’ya, **3 Ağustos** Fransa’ya savaş ilan etti.',
          '**4 Ağustos** Almanya **Belçika**’ya girdi; aynı gün **İngiltere** Almanya’ya savaş ilan etti.'],
      x: ['Barut fıçısı = sebepler (bloklar, silahlanma, sömürge, milliyetçilik)', 'Kıvılcım = **Saraybosna suikastı** (28 Haziran 1914)'],
      q: 'I. Dünya Savaşı’nın kıvılcımı olan olay nedir?', a: 'Avusturya veliahdı François Ferdinand’ın bir Sırp milliyetçisince öldürülmesi',
      h: 'Ferdinand vuruldu → ültimatom → Belgrad bombası → domino gibi savaş ilanları.' },
    { id: '4-osmanligirisi', e: '🤝', t: 'Osmanlı neden Almanya’yı seçti?', p: 14,
      s: ['Savaş başladığında Osmanlı **tarafsızdı**.',
          'Maliye Bakanı **Cavit Bey** İngiltere’ye ittifak teklif etti: “Şimdilik yeni siyasi bağlar altına giremeyiz.”',
          'Bahriye Nazırı **Cemal Paşa** Haziran 1914’te **Fransa**’ya teklif etti; **Rusya’nın onayı** şart koşuldu.',
          'Geriye **Almanya dışında seçenek kalmadı**.',
          'Görüşmeler **27 Temmuz 1914**’te başladı, antlaşma **2 Ağustos 1914**’te imzalandı.'],
      q: 'Osmanlı-Almanya ittifak antlaşması hangi tarihte imzalandı?', a: '2 Ağustos 1914',
      h: 'Kapı kapı dolaşma: İngiltere “hayır”, Fransa “Rusya’ya sor”, Almanya “gel”. 2 Ağustos.' },
    { id: '4-goben', e: '🚢', t: 'Goben ve Breslau', p: 15,
      s: ['İngilizlerden kaçan Alman gemileri **Goben** ve **Breslau**, **Enver Paşa**’nın izniyle Çanakkale’den girip Marmara’ya demirledi.',
          'Osmanlı gemileri **satın aldığını** açıkladı: Goben → **Yavuz**, Breslau → **Midilli**.',
          '**22 Ekim 1914** Enver Paşa, Amiral **Souchon**’a Rus filosuna savaş ilan etmeden saldırma emri verdi.',
          '**29 Ekim 1914** Souchon Rus gemilerini batırdı, **Sivastopol ve Odessa**’yı bombaladı.',
          'Rusya **1 Kasım**, İngiltere ve Fransa **5 Kasım 1914**’te savaş ilan etti.'],
      x: ['**Goben** → Yavuz', '**Breslau** → Midilli'],
      q: 'Goben ve Breslau gemilerine Osmanlı’da hangi adlar verildi?', a: 'Yavuz ve Midilli',
      h: 'G-Y, B-M: “Goben Yavuz’dur, Breslau Midilli’dir.” Karadeniz baskını = Osmanlı savaşın içinde.' },
    { id: '4-cihat', e: '📣', t: 'Cihat ilanı ve cepheler', p: 16,
      s: ['Padişah **V. Mehmet Reşat**, **halife** sıfatıyla **11 Kasım 1914**’te **cihat** ilan etti.',
          'Osmanlı resmen **İttifak bloğunda** savaşa girdi.',
          '1915 sonuna kadar yaklaşık **2,5 milyon kişi** silah altına alındı.',
          'Başlıca cepheler: **Kafkasya, Galiçya, Çanakkale, Suriye, Filistin, Irak** (ayrıca Kanal ve Hicaz).'],
      x: ['Saldırı cepheleri: **Kafkasya**, **Kanal**', 'Savunma cepheleri: **Çanakkale**, **Irak**, **Filistin-Suriye**, **Hicaz**', 'Yardım cephesi (Osmanlı dışında): **Galiçya**'],
      q: 'V. Mehmet Reşat cihat ilanını hangi sıfatla yaptı?', a: 'Halife sıfatıyla',
      h: 'Halife = bütün Müslümanlara seslenir. Ama 1915’te çağrıya çok az kişi uydu.' },
    { id: '4-kafkas', e: '❄️', t: 'Kafkas Cephesi', p: 17,
      s: ['**Enver Paşa** komutasındaki ordu **21 Aralık 1914**’te **Sarıkamış** üzerinden Rusya’ya yöneldi.',
          'Teçhizat yetersizliği ve kış yüzünden Rus kaynaklarına göre yaklaşık **30.000** asker donarak ve savaşarak şehit oldu (**90.000 doğru değildir**).',
          '1916’da **Erzurum, Bitlis, Muş, Trabzon, Erzincan** Rus işgaline uğradı.',
          'Ağustos 1916’da **Mustafa Kemal Paşa** komutasında **Bitlis ve Muş** geri alındı.'],
      q: 'Kafkas Cephesi’nde Bitlis ve Muş’u kim geri aldı?', a: 'Mustafa Kemal Paşa',
      h: 'Sarıkamış = kar + Enver. Bitlis-Muş = Mustafa Kemal’in kurtarışı. “30 bin” sayısını unutma (90 bin yanlış).' },
    { id: '4-kanal', e: '🏜️', t: 'Kanal Cephesi', p: 18,
      s: ['Amaç: İngilizlerin sevkiyat yolu **Süveyş Kanalı**’nı ele geçirmek; **Alman Genelkurmayı**’nın planı, **saldırı cephesi**.',
          'Komutan: Bahriye Nazırı **Cemal Paşa**; **4. Ordu**, **35 bin** kişi.',
          '**Sina Çölü** bir haftada geçildi; ama **2-3 Şubat 1915** gecesi kanalın karşısına ancak **yüzlerce** asker geçebildi.',
          'İkinci saldırı **Temmuz 1916**’da; ordunun **dörtte biri** yok edildi.',
          'Büyük yenilgi; İngilizler durdurulamadı, **Arapların desteği** de sağlanamadı.'],
      q: 'Kanal Cephesi’nin komutanı kimdir?', a: 'Cemal Paşa',
      h: 'Kanal = Cemal (ikisi de “a” ile: kAnAl, CemAl). Çöl geçildi ama kanal geçilemedi.' },
    { id: '4-canakkale', e: '⚓', t: 'Çanakkale Cephesi', p: 19,
      s: ['Rus Çarı **II. Nikola** boğazlardan yardım istedi; **Rus petrolü** Avrupa’ya taşınacaktı; hedef **İstanbul**’du.',
          'Savaş **19 Şubat 1915**’te başladı; **18 Mart**’ta **6 saat 45 dakika** süren deniz savaşında İtilaf donanması geçemedi.',
          '**25 Nisan 1915**’ten itibaren kara çıkarmaları; 26-28 Nisan’da **Gelibolu**’ya da çıkıldı.',
          'Denizde **Nusret mayın gemisi** ve **Seyit Onbaşı**; karada **7-8 Ağustos Anafartalar**’da **Albay Mustafa Kemal** kilit rol oynadı.',
          'Yaklaşık **8 ay** sürdü; çekilme **20 Aralık**’ta başlayıp **9 Ocak 1916**’da bitti.'],
      q: 'Çanakkale deniz savaşı hangi tarihte kazanıldı?', a: '18 Mart 1915',
      h: '18 Mart = deniz zaferi (Nusret, Seyit Onbaşı). 25 Nisan = kara çıkarması. Anafartalar = Mustafa Kemal.' },
    { id: '4-canakkalesonuc', e: '🏅', t: 'Çanakkale’nin sonuçları', p: 20,
      s: ['I. Dünya Savaşı **en az iki yıl uzadı**.',
          'Boğazlar geçilemediği için Osmanlı topraklarının **tamamı işgalden kurtuldu**.',
          'Rusya müttefiklerinden yardım alamadı; iç huzursuzluk büyüdü.',
          '**1917 Bolşevik İhtilali** ile **Çarlık rejimi yıkıldı**.'],
      x: ['Sebep → sonuç zinciri: Boğaz kapalı → Rusya’ya yardım yok → **1917 Bolşevik İhtilali**'],
      q: 'Çanakkale zaferinin Rusya’ya etkisi ne oldu?', a: 'Yardım alamayan Rusya’da 1917 Bolşevik İhtilali ile Çarlık yıkıldı',
      h: 'Çanakkale’nin kapısı kapanınca Rus çarının tahtı yıkıldı.' },
    { id: '4-irak', e: '🌴', t: 'Irak Cephesi', p: 21,
      s: ['Irak, **Hint deniz yolu** ve **petrol** için stratejikti; İngiltere burada **Rusya ile buluşmak** istedi.',
          'İngilizler Arap aşiretlerini isyan ettirdi; **22 Kasım 1914 Basra**, **9 Aralık Kurna**’yı aldı.',
          '**29 Nisan 1916 Kûtülamâre**: **Halil Paşa** komutasındaki Türk kuvvetleri **General Townshend** dahil **13 general, 481 subay, 13.300 er**i esir aldı.',
          'Takviye alan İngilizler **Mart 1917**’de **Bağdat**’ı işgal etti.',
          '**Mondros**’tan sonra **Musul**’u aldılar.'],
      q: 'Kûtülamâre’de İngiliz ordusunu esir alan Türk komutan kimdir?', a: 'Halil Paşa',
      h: 'Kût zaferi = Halil Paşa + Townshend esir. Ama Bağdat 1917’de gitti.' },
    { id: '4-galicya', e: '🌲', t: 'Galiçya ve Hicaz cepheleri', p: 22,
      s: ['**Galiçya**: Osmanlı topraklarının **dışında**, müttefiklerle birlikte Ruslara karşı savaşılan cephe.',
          '**17 Ağustos 1916**’da Romanya İtilaf’a katılınca zor durumdaki Avusturya’ya **seçkin bir kolordu** gönderildi; Ruslar durdurulamadı.',
          '**Hicaz**: İngiliz ajanı **Lawrence** Arapları kışkırttı; **Şerif Hüseyin** Haziran 1916’da Cidde, Mekke, Taif’te isyan etti.',
          '**Fahrettin Paşa** **Medine**’yi savaş sonuna kadar bırakmadı; ancak mütareke gereği çekildi.'],
      q: 'Medine savunmasını yöneten Türk komutan kimdir?', a: 'Fahrettin Paşa',
      h: 'Medine Müdafii = Fahrettin Paşa. Lawrence kışkırttı, Şerif Hüseyin isyan etti.' },
    { id: '4-filistin', e: '🕍', t: 'Filistin-Suriye Cephesi', p: 23,
      s: ['Kanal harekâtları başarısız olunca savaşın ağırlığı **Filistin ve Suriye**’ye kaydı.',
          '**Gazze**’de Türk ordusu başarılı savunma savaşları yaptı.',
          '**Kasım 1917**’de **200 bin** İngiliz askeri **40 bin** kişilik Türk ordusunu mevzilerinden çıkardı.',
          'İngilizler **Aralık 1917**’de **Kudüs**’ü ele geçirdi.'],
      q: 'İngilizler Kudüs’ü ne zaman ele geçirdi?', a: 'Aralık 1917',
      h: '200 bine 40 bin: beşe bir. Gazze tuttu, Kudüs 1917 sonunda düştü.' },
    { id: '4-gizli', e: '🤫', t: 'Gizli paylaşım antlaşmaları (1)', p: 23,
      s: ['İtilaf devletleri Osmanlı’yı **kâğıt üzerinde** paylaştı; antlaşmalar **Rusya savaştan çekilince** ortaya çıktı.',
          '**Şerif Hüseyin-Mac Mahon (Ocak 1916)**: İngiltere’nin Mısır Valisi Mac Mahon, Şerif Hüseyin’in **Lübnan hariç** taleplerini kabul etti.',
          'İngiltere’nin amacı: Halifenin **cihat çağrısının etkisini kırmak**, Irak-Suriye-Filistin cephelerinde rahatlamak.',
          '**İstanbul Antlaşması (10 Nisan 1915)**: **Boğazlar Rusya’ya**; Rusya da İngiltere-Fransa’nın Anadolu ve Ortadoğu’daki haklarını tanıyacaktı.'],
      q: 'İstanbul Antlaşması’na göre Boğazların kontrolü kime verilecekti?', a: 'Rusya’ya',
      h: 'İstanbul Antlaşması = İstanbul Rusya’ya. Mac Mahon = Araplara krallık sözü.' },
    { id: '4-gizli2', e: '🗺️', t: 'Gizli paylaşım antlaşmaları (2)', p: 25,
      s: ['**Londra Antlaşması (26 Nisan 1915)**: İtalya İtilaf’a geçerse **On İki Ada** ve **Antalya** çevresi ona verilecek.',
          '**Sykes-Picot (1-6 Mayıs 1916)**: **Fransa** → Harput, Kilikya, Suriye, Musul; **İngiltere** → Hayfa, Akka, Irak.',
          'İmzalayanlar: Fransız **François Georges Picot** ve İngiliz **Sir Mark Sykes**.',
          '**St. Jean de Maurienne (19 Nisan 1917)**: **Antalya, Konya, Aydın, İzmir** çevresi İtalya’ya.',
          'Rusya çekilip antlaşmaları tanımayınca İngiltere **İzmir**’i İtalya’ya vermekten kurtuldu.'],
      x: ['**Londra** → İtalya: On İki Ada + Antalya', '**Sykes-Picot** → Fransa: Suriye, Musul · İngiltere: Irak', '**St. Jean de Maurienne** → İtalya: Antalya, Konya, Aydın, İzmir'],
      q: 'Sykes-Picot Antlaşması’na göre Irak kime bırakılacaktı?', a: 'İngiltere’ye',
      h: 'Sykes (İngiliz) + Picot (Fransız). Saint Jean = İtalya’ya İzmir sözü (tutulmadı).' },
    { id: '4-son', e: '🏳️', t: 'Savaşın sonu', p: 27,
      s: ['1918’de İttifak devletlerinin **savaşacak gücü kalmadı**.',
          'ABD Başkanı **Woodrow Wilson** **8 Ocak 1918**’de **14 maddelik** ilkelerini açıkladı.',
          '**29 Eylül 1918** Bulgaristan → **Selanik Mütarekesi**.',
          '**30 Ekim 1918** Osmanlı → **Mondros Mütarekesi**.',
          '**3 Kasım** Avusturya-Macaristan → **Villa Giusti**; **11 Kasım** Almanya → **Rethondes**.'],
      x: ['Bulgaristan → **Selanik**', 'Osmanlı → **Mondros**', 'Avusturya → **Villa Giusti** · Almanya → **Rethondes**'],
      q: 'Osmanlı Devleti I. Dünya Savaşı’ndan hangi mütarekeyle çekildi?', a: 'Mondros Mütarekesi (30 Ekim 1918)',
      h: 'Çekilme sırası: Bulgar → Osmanlı → Avusturya → Almanya. “S-M-V-R: Sonra Mondros, Viyana, Rethondes.”' },
  ],
  timeline: [
    [1871, '1871', 'Almanya birliğini kurdu, Alsace-Lorraine’i aldı'],
    [1882, '1882', 'İtalya katıldı: Üçlü İttifak oluştu'],
    [1907, '1907', 'İngiltere-Rusya anlaşması: Üçlü İtilaf tamamlandı'],
    [1914.49, '28 Haziran 1914', 'Saraybosna suikastı'],
    [1914.58, '2 Ağustos 1914', 'Osmanlı-Almanya ittifakı'],
    [1914.83, '29 Ekim 1914', 'Karadeniz baskını: Osmanlı savaşa girdi'],
    [1915.21, '18 Mart 1915', 'Çanakkale deniz zaferi'],
    [1916.33, '29 Nisan 1916', 'Kûtülamâre zaferi'],
    [1916.35, 'Mayıs 1916', 'Sykes-Picot Antlaşması'],
    [1917.9, 'Aralık 1917', 'Kudüs düştü'],
    [1918.02, '8 Ocak 1918', 'Wilson İlkeleri açıklandı'],
    [1918.83, '30 Ekim 1918', 'Mondros Mütarekesi'],
  ],
  pairs: [
    ['Kafkas Cephesi', 'Sarıkamış, Enver Paşa'], ['Kanal Cephesi', 'Cemal Paşa'], ['Irak Cephesi', 'Kûtülamâre, Halil Paşa'],
    ['Hicaz Cephesi', 'Medine, Fahrettin Paşa'], ['Çanakkale', 'Anafartalar, Mustafa Kemal'], ['Goben', 'Yavuz'],
    ['Breslau', 'Midilli'], ['Sykes-Picot', 'İngiltere-Fransa paylaşımı'], ['İstanbul Antlaşması', 'Boğazlar Rusya’ya'],
    ['Mondros', 'Osmanlı’nın çekildiği mütareke'],
  ],
};

export const rows = `
4|2|Sebepler|Almanya siyasi birliğini hangi yıl ve kimi yenerek sağladı?|1871’de Fransa’yı yenerek|1861’de Avusturya’yı yenerek|1878’de Rusya’yı yenerek|1882’de İtalya’yı yenerek|Almanya 1871’de Fransa’yı yenip birliğini kurdu.
4|2|Sebepler|Almanya 1871’de Fransa’dan hangi bölgeyi aldı?|Alsace-Lorraine|Bavyera|Kilikya|Galiçya|Yer altı kaynakları zengin Alsace-Lorraine alındı.
4|3|Sebepler|Savaş öncesinde dünyanın en büyük donanması hangi ülkedeydi?|İngiltere|Almanya|Fransa|Rusya|En büyük donanma İngiltere’deydi; Almanya ikinci sıraya yükseldi.
4|3|Sebepler|Almanya’nın hızla silahlanmasına en çok hangi ülke tepki gösterdi?|İngiltere|İtalya|Avusturya-Macaristan|Osmanlı|Statükodan yana olan başta İngiltere tepki gösterdi.
4|4|Bloklar|Rusya Almanya-Avusturya ittifakından neden çekildi?|Avusturya ile Balkan politikaları çatıştığı için|Fransa ile savaştığı için|İngiltere ile ittifak yaptığı için|Almanya onu ittifaktan attığı için|Rusya ile Avusturya’nın Balkan çatışması ittifakı bozdu.
4|4|Bloklar|Üçlü İttifak’ı tamamlayan devlet hangi yıl katıldı?|İtalya, 1882|Rusya, 1881|İngiltere, 1907|Osmanlı, 1914|1882’de İtalya katılınca Üçlü İttifak oluştu.
4|4|Bloklar|Üçlü İtilaf’ı oluşturan devletler hangileridir?|İngiltere, Fransa, Rusya|Almanya, Avusturya-Macaristan, İtalya|İngiltere, İtalya, ABD|Fransa, Osmanlı, Rusya|Üçlü İtilaf İngiltere, Fransa ve Rusya’dan oluştu.
4|4|Bloklar|Fransa Almanya’ya karşı hangi yıl Rusya ile ittifak yaptı?|1894|1871|1904|1907|Fransa 1894’te Rusya ile ittifak yaptı.
4|6|Ekonomi|İngiltere’nin sömürgeleri kendi topraklarının kaç katıydı?|104|10|50|1000|Sömürgeler İngiltere’nin 104 katıydı.
4|6|Ekonomi|“Üzerinde güneş batmayan imparatorluk” hangi devlet için söylenmiştir?|İngiltere|Fransa|Osmanlı|Rusya|Geniş sömürgeleri yüzünden İngiltere için söylenir.
4|7|Ekonomi|Sömürge yarışına geç katılan iki devlet hangileridir?|Almanya ve İtalya|İngiltere ve Fransa|Hollanda ve Portekiz|İspanya ve Rusya|Almanya ve İtalya geç güçlenip sömürge aradı.
4|8|Milliyetçilik|Fransız İnkılabı’nın yaydığı kavramlar zamanla hangi kavramı ortaya çıkardı?|Ulus devlet|Feodalite|Mutlak monarşi|Kapitülasyon|Hürriyet, eşitlik, kardeşlik ulus devlet isteğini doğurdu.
4|8|Milliyetçilik|Milliyetçilik akımından en çok hangi tür devletler etkilendi?|Avusturya-Macaristan ve Osmanlı gibi çok uluslu devletler|Fransa gibi cumhuriyetler|İngiltere gibi ada devletleri|Küçük şehir devletleri|Çok uluslu devletlerde isyanlar çıktı.
4|9|Hanedan|Savaş öncesinde Rusya’yı yöneten hanedan hangisidir?|Romanof|Habsburg|Hohenzollern|Hannover|Rusya’da Romanof hanedanı vardı.
4|9|Hanedan|Savaş öncesinde Almanya’yı yöneten hanedan hangisidir?|Hohenzollern|Romanof|Habsburg|Hannover|Almanya’da Hohenzollern hanedanı vardı.
4|9|Hanedan|Savaş öncesinde Avrupa’da monarşiyle yönetilmeyen devlet hangisidir?|Fransa|İngiltere|Rusya|Almanya|Fransa dışındaki bütün devletler monarşiydi.
4|10|Rekabet|Rusya’nın Balkanlarda Slavları birleştirme politikasına ne denir?|Pan-Slavizm|Pan-Cermenizm|Pan-İslamizm|Sömürgecilik|Rusya Pan-Slavizm politikası izledi.
4|10|Rekabet|Pan-Slavizm en çok hangi devletin siyasi birliğini tehdit ediyordu?|Avusturya-Macaristan|İngiltere|Fransa|İtalya|Çok sayıda Slav barındıran Avusturya-Macaristan tehdit altındaydı.
4|11|Paylaşım|Osmanlı Devleti’ni savaşın nedenlerinden biri yapan özelliklerden biri hangisidir?|Dünyanın en büyük petrol rezervine sahip olması|En büyük donanmaya sahip olması|Sanayisinin çok gelişmiş olması|Sömürgelerinin çok olması|Petrol ve stratejik konum Osmanlı’yı hedef yaptı.
4|12|Paylaşım|Savaştan önce Mısır ve Kıbrıs hangi devletin eline geçmişti?|İngiltere|Fransa|İtalya|Rusya|Mısır ve Kıbrıs İngilizlere geçmişti.
4|12|Paylaşım|Savaştan önce Fas ve Cezayir hangi devletin eline geçmişti?|Fransa|İngiltere|İtalya|İspanya|Fas ve Cezayir Fransızlara geçmişti.
4|12|Başlangıç|I. Dünya Savaşı’nı başlatan olay hangisidir?|Avusturya veliahdı François Ferdinand’ın öldürülmesi|Almanya’nın Belçika’ya girmesi|Goben ve Breslau’nun Çanakkale’ye girmesi|Rusya’nın Osmanlı’ya saldırması|28 Haziran 1914 suikastı savaşın kıvılcımı oldu.
4|12|Başlangıç|Avusturya veliahdı hangi tarihte öldürüldü?|28 Haziran 1914|1 Ağustos 1914|29 Ekim 1914|23 Temmuz 1914|Suikast 28 Haziran 1914’te oldu.
4|13|Başlangıç|Avusturya-Macaristan Sırbistan’a kaç saatlik ültimatom verdi?|48 saat|24 saat|72 saat|12 saat|23 Temmuz 1914’te 48 saatlik ültimatom verildi.
4|13|Başlangıç|Avusturya-Macaristan 28 Temmuz 1914’te hangi şehri bombaladı?|Belgrad|Saraybosna|Sofya|Bükreş|Avusturya Sırbistan’ın başkenti Belgrad’ı bombaladı.
4|13|Başlangıç|İngiltere’nin Almanya’ya savaş ilan etmesine yol açan olay nedir?|Almanya’nın Belçika’ya girmesi|Almanya’nın Rusya’ya savaş açması|Osmanlı’nın savaşa girmesi|Goben’in Akdeniz’e kaçması|4 Ağustos’ta Almanya Belçika’ya girince İngiltere savaş ilan etti.
4|14|Osmanlı|Savaş başladığında Osmanlı’nın durumu neydi?|Tarafsızdı|İtilaf’taydı|Almanya ile savaştaydı|Rusya ile ittifaktaydı|Osmanlı savaş başında tarafsızdı.
4|14|Osmanlı|İngiltere’ye ittifak teklif eden Osmanlı Maliye Bakanı kimdir?|Cavit Bey|Cemal Paşa|Enver Paşa|Talat Paşa|Cavit Bey aracılığıyla İngiltere’ye teklif yapıldı.
4|14|Osmanlı|Fransa’ya ittifak teklifi neden sonuçsuz kaldı?|Rusya’nın onayı şart koşulduğu için|Fransa savaşa girmediği için|Almanya engel olduğu için|Padişah istemediği için|Fransa Rusya’nın onayını şart koştu.
4|14|Osmanlı|Osmanlı-Almanya ittifak antlaşması hangi tarihte imzalandı?|2 Ağustos 1914|27 Temmuz 1914|29 Ekim 1914|11 Kasım 1914|Görüşmeler 27 Temmuz’da başladı, antlaşma 2 Ağustos’ta imzalandı.
4|15|Osmanlı|Goben ve Breslau gemilerine Osmanlı’da hangi adlar verildi?|Yavuz ve Midilli|Hamidiye ve Mecidiye|Nusret ve Yavuz|Midilli ve Ertuğrul|Goben Yavuz, Breslau Midilli adını aldı.
4|15|Osmanlı|Goben ve Breslau’nun Çanakkale’den girmesine kim izin verdi?|Enver Paşa|Cemal Paşa|Talat Paşa|Mehmet Reşat|Gemiler Enver Paşa’nın özel izniyle girdi.
4|16|Osmanlı|29 Ekim 1914’te Rus limanlarını bombalayan amiral kimdir?|Wilhelm Souchon|Townshend|Mac Mahon|Liman von Sanders|Amiral Souchon Sivastopol ve Odessa’yı bombaladı.
4|16|Osmanlı|Osmanlı gemilerinin bombaladığı Rus limanları hangileridir?|Sivastopol ve Odessa|Batum ve Poti|Kırım ve Kerç|Novorossisk ve Soçi|Sivastopol ve Odessa bombalandı.
4|16|Osmanlı|V. Mehmet Reşat hangi tarihte cihat ilan etti?|11 Kasım 1914|29 Ekim 1914|1 Kasım 1914|5 Kasım 1914|Padişah halife sıfatıyla 11 Kasım 1914’te cihat ilan etti.
4|16|Osmanlı|1915 sonuna kadar Osmanlı’da yaklaşık kaç kişi silah altına alındı?|2,5 milyon|500 bin|10 milyon|1 milyon|Yaklaşık 2,5 milyon kişi silah altına alındı.
4|17|Kafkas|Sarıkamış harekâtını yöneten komutan kimdir?|Enver Paşa|Cemal Paşa|Mustafa Kemal|Halil Paşa|Kafkas Cephesi’nde ordu Enver Paşa komutasındaydı.
4|17|Kafkas|Rus kaynaklarına göre Sarıkamış’ta yaklaşık kaç Türk askeri şehit oldu?|30.000|90.000|3.000|300.000|Sunumda 30.000 doğru kabul edilir; 90.000 doğru bilgi değildir.
4|17|Kafkas|Kafkas Cephesi’nde Bitlis ve Muş’u geri alan komutan kimdir?|Mustafa Kemal Paşa|Enver Paşa|Kâzım Karabekir|Fahrettin Paşa|Ağustos 1916’da Mustafa Kemal Paşa Bitlis ve Muş’u geri aldı.
4|18|Kanal|Kanal Cephesi’nin amacı nedir?|Süveyş Kanalı’nı ele geçirmek|Boğazları savunmak|Kafkasya’yı almak|Medine’yi korumak|Hedef İngilizlerin sevkiyat yolu Süveyş Kanalı’ydı.
4|18|Kanal|Kanal Cephesi’nde komutan kimdir?|Cemal Paşa|Enver Paşa|Halil Paşa|Mustafa Kemal|Bahriye Nazırı Cemal Paşa komutan oldu.
4|18|Kanal|Kanal Cephesi’nde Türk ordusunun geçmesi gereken çöl hangisidir?|Sina Çölü|Sahra Çölü|Nefud Çölü|Gobi Çölü|4. Ordu Sina Çölü’nü bir haftada geçti.
4|19|Çanakkale|Çanakkale Cephesi’nin açılmasının nedenlerinden biri nedir?|Rusya’ya boğazlardan yardım ulaştırmak|Süveyş Kanalı’nı almak|Kafkasya’yı korumak|Bağdat’ı işgal etmek|Rus Çarı boğazlardan yardım istemişti.
4|19|Çanakkale|Çanakkale deniz savaşı hangi tarihte kazanıldı?|18 Mart 1915|25 Nisan 1915|19 Şubat 1915|9 Ocak 1916|18 Mart’ta İtilaf donanması boğazı geçemedi.
4|19|Çanakkale|18 Mart deniz savaşı ne kadar sürdü?|6 saat 45 dakika|3 gün|1 hafta|12 saat|Deniz harbi 6 saat 45 dakika sürdü.
4|20|Çanakkale|İtilaf kara kuvvetleri Çanakkale’ye çıkarmaya hangi tarihte başladı?|25 Nisan 1915|18 Mart 1915|7 Ağustos 1915|20 Aralık 1915|Kara çıkarmaları 25 Nisan 1915’te başladı.
4|20|Çanakkale|Çanakkale deniz savaşlarında kilit rol oynayan mayın gemisi hangisidir?|Nusret|Yavuz|Midilli|Hamidiye|Nusret mayın gemisi kilit rol oynadı.
4|20|Çanakkale|Anafartalar Muharebesi’nde kilit rol oynayan komutan kimdir?|Albay Mustafa Kemal Bey|Enver Paşa|Cevat Paşa|Halil Paşa|7-8 Ağustos 1915’te Albay Mustafa Kemal kilit rol oynadı.
4|20|Çanakkale|İtilaf kuvvetlerinin Çanakkale’den çekilmesi hangi tarihte tamamlandı?|9 Ocak 1916|20 Aralık 1915|18 Mart 1915|30 Ekim 1918|Çekilme 20 Aralık’ta başlayıp 9 Ocak 1916’da bitti.
4|20|Çanakkale|Aşağıdakilerden hangisi Çanakkale zaferinin sonuçlarından biridir?|Rusya’da 1917 Bolşevik İhtilali’nin olması|Almanya’nın savaşı kazanması|Süveyş Kanalı’nın alınması|Bağdat’ın kurtarılması|Yardım alamayan Rusya’da Çarlık yıkıldı.
4|20|Çanakkale|Çanakkale zaferi I. Dünya Savaşı’nın süresini nasıl etkiledi?|En az iki yıl uzattı|Hemen bitirdi|Bir ay kısalttı|Etkilemedi|Zafer savaşı en az iki yıl uzattı.
4|21|Irak|İngilizlerin Irak Cephesi’ndeki temel amacı nedir?|Kontrolü sağlayıp kuzeyde Rusya ile buluşmak|Süveyş’i korumak|Medine’yi almak|İstanbul’u işgal etmek|İngiltere Irak’tan kuzeye çıkıp Rusya ile buluşmak istedi.
4|21|Irak|Kûtülamâre’de İngiliz birliğini esir alan Türk komutan kimdir?|Halil Paşa|Fahrettin Paşa|Cemal Paşa|Enver Paşa|29 Nisan 1916’da Halil Paşa Townshend’i esir aldı.
4|21|Irak|Kûtülamâre’de esir alınan İngiliz generali kimdir?|Townshend|Allenby|Mac Mahon|Sykes|General Townshend ve birliği esir alındı.
4|21|Irak|İngilizler Bağdat’ı hangi tarihte işgal etti?|Mart 1917|Nisan 1916|Kasım 1914|Ekim 1918|Takviye alan İngilizler Mart 1917’de Bağdat’ı aldı.
4|21|Irak|Musul hangi olaydan sonra İngilizlerce işgal edildi?|Mondros Mütarekesi|Bağdat Muharebesi|Kûtülamâre|Sykes-Picot|İngilizler Musul’u Mondros’tan sonra aldı.
4|22|Galiçya|Türk kuvvetlerinin Osmanlı toprakları dışında savaştığı cephe hangisidir?|Galiçya|Kafkas|Irak|Hicaz|Galiçya’da müttefiklerle Ruslara karşı savaşıldı.
4|22|Hicaz|Arapları Osmanlı’ya karşı kışkırtan İngiliz ajan kimdir?|Lawrence|Townshend|Mac Mahon|Sykes|İngiliz ajan Lawrence Arapları kışkırttı.
4|22|Hicaz|Haziran 1916’da Osmanlı’ya karşı isyan başlatan kimdir?|Şerif Hüseyin|Fahrettin Paşa|Halil Paşa|Lawrence|Şerif Hüseyin Cidde, Mekke ve Taif’te isyan başlattı.
4|22|Hicaz|Medine’yi savaş sonuna kadar savunan komutan kimdir?|Fahrettin Paşa|Halil Paşa|Cemal Paşa|Enver Paşa|Fahrettin Paşa mütarekeye kadar Medine’yi bırakmadı.
4|23|Filistin|İngilizler Kudüs’ü ne zaman ele geçirdi?|Aralık 1917|Mart 1917|Nisan 1916|Ekim 1918|Kasım 1917 saldırısından sonra Aralık’ta Kudüs düştü.
4|23|Gizli|Gizli paylaşım antlaşmaları nasıl ortaya çıktı?|Rusya’nın savaştan çekilmesiyle|Osmanlı casuslarıyla|Almanya’nın yayınlamasıyla|ABD’nin açıklamasıyla|Rusya savaştan çekilince antlaşmaları ifşa etti.
4|24|Gizli|Şerif Hüseyin-Mac Mahon Antlaşması’nda İngiltere hangi bölge dışındaki talepleri kabul etti?|Lübnan|Irak|Suriye|Hicaz|İngiltere Lübnan hariç talepleri kabul etti.
4|24|Gizli|İngiltere’nin Şerif Hüseyin ile anlaşmasının amaçlarından biri nedir?|Halifenin cihat çağrısının etkisini kırmak|Rusya’yı savaştan çıkarmak|Süveyş’i Osmanlı’ya vermek|Almanya ile barış yapmak|Anlaşma cihat çağrısının etkisini kıracaktı.
4|25|Gizli|İstanbul Antlaşması’na göre Boğazlar kime verilecekti?|Rusya|İngiltere|Fransa|İtalya|Boğazların kontrolü Rusya’ya verilecekti.
4|25|Gizli|Londra Antlaşması’na göre İtalya’ya ne verilecekti?|On İki Ada ve Antalya çevresi|Musul ve Suriye|Boğazlar|Irak ve Filistin|İtalya İtilaf’a geçerse On İki Ada ve Antalya alacaktı.
4|26|Gizli|Sykes-Picot Antlaşması’na göre Musul kime bırakılacaktı?|Fransa|İngiltere|Rusya|İtalya|Fransa Harput, Kilikya, Suriye ve Musul’u alacaktı.
4|26|Gizli|St. Jean de Maurienne Antlaşması ile İtalya’ya hangi yerler vaat edildi?|Antalya, Konya, Aydın ve İzmir çevresi|Boğazlar ve İstanbul|Irak ve Musul|Suriye ve Lübnan|19 Nisan 1917 antlaşması bu yerleri İtalya’ya bıraktı.
4|27|Son|Wilson İlkeleri kaç maddedir?|14|12|10|20|ABD Başkanı Wilson 14 maddelik ilkelerini açıkladı.
4|27|Son|Bulgaristan savaştan hangi mütarekeyle çekildi?|Selanik Mütarekesi|Mondros Mütarekesi|Villa Giusti Mütarekesi|Rethondes Mütarekesi|Bulgaristan 29 Eylül 1918’de Selanik Mütarekesi’ni imzaladı.
4|27|Son|Osmanlı Devleti hangi tarihte Mondros Mütarekesi’ni imzaladı?|30 Ekim 1918|11 Kasım 1918|29 Eylül 1918|3 Kasım 1918|Mondros 30 Ekim 1918’de imzalandı.
4|27|Son|Almanya savaştan hangi mütarekeyle çekildi?|Rethondes|Villa Giusti|Mondros|Selanik|Almanya 11 Kasım’da Rethondes Mütarekesi’ni imzaladı.
`;
