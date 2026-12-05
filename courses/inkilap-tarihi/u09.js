// Ünite 9 · TBMM’nin açılışı, isyanlar ve Milli Mücadele basını. Kaynak: inkilap-tarihi/pdf/ati101_unite9.pdf (sunum; "p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'TBMM’nin Açılışı ve İç İsyanlar',
  short: 'TBMM',
  color: '#B22234',
  e: '🏛️',
  cards: [
    { id: '9-yol', e: '🛤️', t: 'Meclise giden yol: 17 Mart genelgesi', p: 2,
      s: ['İtilaf 16 Mart 1920’deki işgali “**geçici**” diye duyurdu; ama Meclis-i Mebusan **basıldı**, iki milletvekili tutuklandı.',
          '**17 Mart 1920**: Mustafa Kemal kolordu komutanlıklarına genelge gönderdi.',
          '“Kanun-ı Esasi’nin koruduğu **yasama ve yürütme gücü artık yok**.”',
          '“Bir **Meclis-i Müessisan** (**Kurucu Meclis**) oluşturmak zorunludur.” Meclis **15 gün** içinde toplanmalı.'],
      x: ['Müessisan = **kuran**. Meclis-i Müessisan = **Kurucu** Meclis'],
      q: 'Mustafa Kemal 17 Mart 1920 genelgesinde nasıl bir meclis istedi?', a: 'Meclis-i Müessisan (Kurucu Meclis)',
      h: '17 Mart: “Kurucu meclis lazım.” Tepki gelince ad değişti.' },
    { id: '9-secim', e: '🗳️', t: '19 Mart 1920 seçim genelgesi', p: 3,
      s: ['“Kurucu” vurgusuna **tepki** gelince meclisin adı **Büyük Millet Meclisi** oldu.',
          '**19 Mart 1920**: seçim kanunu niteliğinde yeni genelge.',
          'Ankara’da **olağanüstü yetkili** bir meclis toplanacak; seçim bölgesi **sancak**; her sancaktan **5 üye**.',
          'Her parti, zümre ve dernek aday gösterebilir; herkes **bağımsız aday** olabilir.',
          'Seçim **gizli oy** ve **salt çoğunlukla**; **15 gün** içinde bitirilecek.'],
      x: ['Amasya Genelgesi: her sancaktan **3** delege (Sivas için)',
          '19 Mart Genelgesi: her sancaktan **5** üye (Ankara için)'],
      q: '19 Mart 1920 genelgesine göre her sancaktan kaç üye seçilecekti?', a: '5',
      h: 'Amasya 3, Ankara 5. Seçim bölgesi sancak, oy gizli.' },
    { id: '9-mebusan', e: '🧳', t: 'İstanbul’dan kaçan mebuslar ve bina', p: 6,
      s: ['Seçimler bazı yerlerde kolay, bazı yerlerde İstanbul ve İtilaf **kışkırtmaları** yüzünden zor yapıldı.',
          'İstanbul’dan **kaçıp Ankara’ya ulaşan** Mebusan üyeleri de milletvekili olabilecekti.',
          'Ankara’da meclis binası yoktu: yapımı süren **İttihat ve Terakki Kulübü** binası hızla bitirildi.',
          'Mustafa Kemal: meclis **23 Nisan 1920 Cuma** açılacak; açıldıktan sonra herkesin başvuru yeri **meclis** olacak.'],
      q: 'TBMM için hangi bina kullanıldı?', a: 'Yapımı süren İttihat ve Terakki Kulübü binası',
      h: 'Bina: İttihat ve Terakki Kulübü, Ulus. Mebusan’dan kaçanlar da vekil oldu.' },
    { id: '9-acilis', e: '🎉', t: '23 Nisan 1920: Meclis açıldı', p: 7,
      s: ['**Hacı Bayram-ı Veli Camii**’nde Cuma namazı kılındı; Kuran ve **Buhari**’den hadisler okundu.',
          'Tekbirlerle **Ulus**’taki meclis binasına gelindi; kurbanlar kesildi.',
          'Meclis saat **13.45**’te açıldı.',
          'Açış konuşmasını **en yaşlı üye** olarak **Sinop Milletvekili Şerif Bey** yaptı.',
          'Ankara Milletvekili Mustafa Kemal: meclis **olağanüstü yetkilerle** çalışacak.'],
      x: ['Son Mebusan’ı açan: Dahiliye Nazırı **Şerif Paşa** (12 Ocak 1920)',
          'TBMM’yi açan: en yaşlı üye **Sinop Milletvekili Şerif Bey** (23 Nisan 1920)'],
      q: 'TBMM’nin açış konuşmasını kim yaptı?', a: 'En yaşlı üye Sinop Milletvekili Şerif Bey',
      h: 'Cuma namazı, Hacı Bayram, saat 13.45, en yaşlı Şerif Bey.' },
    { id: '9-baskan', e: '👤', t: '24 Nisan: Başkan ve önerge', p: 7,
      s: ['**24 Nisan 1920**: Mustafa Kemal **meclis başkanı** seçildi.',
          'Önergesi aynen kabul edildi: **1)** Hükümet kurmak **zorunludur**. **2)** Geçici hükümet başkanı ya da **padişaha vekil** seçilemez.',
          '**3)** Meclisteki milli irade vatanın kaderine el koymuştur. **TBMM’nin üstünde bir kuvvet yoktur.**',
          '**4)** TBMM **yasama ve yürütme** yetkilerini kendinde toplar.',
          '**5)** Meclisten seçilen heyet hükümet işlerine bakar; **meclis başkanı bu heyetin de başkanıdır**.'],
      q: 'Mustafa Kemal’in önergesine göre TBMM hangi yetkileri kendinde toplar?', a: 'Yasama ve yürütme',
      h: '“TBMM’nin üstünde kuvvet yoktur.” Meclis hem kanun yapar hem yönetir.' },
    { id: '9-ilkadim', e: '⚖️', t: 'İlk kanunlar ve nota', p: 9,
      s: ['24 Nisan-2 Mayıs arası hükümet kurulamadı; işleri **Mustafa Kemal ve birkaç kişi** yürüttü.',
          '**29 Nisan 1920**: **Hıyanet-i Vataniye Kanunu** kabul edildi, **İstiklal Mahkemeleri** kurulmasına karar verildi.',
          '**30 Nisan**: Avrupa devletlerine nota → Türkiye’de **tek meşru söz sahibi TBMM**’dir; onaylamadığı antlaşma **tanınmaz**.'],
      x: ['Hıyanet-i Vataniye = **Vatana ihanet**',
          'İstiklal Mahkemesi = **Bağımsızlık** mahkemesi'],
      q: 'Hıyanet-i Vataniye Kanunu hangi tarihte kabul edildi?', a: '29 Nisan 1920',
      h: '29 Nisan: hain kanunu + İstiklal Mahkemesi. 30 Nisan: “Tek meşru biz’iz” notası.' },
    { id: '9-hukumet', e: '🗂️', t: 'İlk hükümet: İcra Vekilleri Heyeti', p: 9,
      s: ['**2 Mayıs 1920**: İcra Vekilleri Heyeti (Bakanlar Kurulu) kanunu çıktı. **3 Mayıs**: üyeler **meclis içinden** seçildi.',
          'Reis: **Mustafa Kemal** (Ankara).',
          'Müdafaa-i Milliye: **Fevzi Paşa**. Erkân-ı Harbiye: **İsmet Bey**. Hariciye: **Bekir Sami Bey**.',
          'Maarif: **Rıza Nur**. Sıhhiye: **Dr. Adnan Bey**. Dahiliye: **Cami Bey**. Maliye: **Hakkı Behiç**.'],
      x: ['Vekil = **bakan**. İcra Vekilleri Heyeti = **Bakanlar Kurulu**',
          'Müdafaa-i Milliye = **Milli Savunma**. Hariciye = **Dışişleri**. Maarif = **Eğitim**'],
      q: 'İlk TBMM hükümetinde Müdafaa-i Milliye Vekili kimdir?', a: 'Fevzi Paşa',
      h: 'Savunma Fevzi, Genelkurmay İsmet, Dışişleri Bekir Sami.' },
    { id: '9-nitelik', e: '🧱', t: 'TBMM’nin nitelikleri', p: 10,
      s: ['**Milli**: halkın seçtiği vekillerden oluştu.',
          '**Halkçı**: egemenliği milletten aldı, halkın sorunlarına eğildi.',
          '**Kurucu**: olağanüstü şartlarda kuruldu; **Türkiye Devleti’ni bu meclis kurdu**.',
          '**Kuvvetler birliği** ilkesi ve **meclis hükümeti** sistemi.'],
      x: ['Kuvvetler **birliği**: yasama + yürütme **tek elde** (TBMM)',
          'Kuvvetler **ayrılığı**: yasama, yürütme, yargı **ayrı ellerde**'],
      q: 'TBMM hangi hükümet sistemini benimsedi?', a: 'Meclis hükümeti sistemi (kuvvetler birliği)',
      h: 'Milli, halkçı, kurucu + kuvvetler birliği.' },
    { id: '9-yapi', e: '👥', t: 'Birinci Meclis’in yapısı', p: 11,
      s: ['**390** kişi seçildi ama meclis **hiç tam sayıyla toplanamadı** (vali, subay, öğretmen, doktorlar görevdeydi).',
          'En kalabalık meslekler: **115 memur**, **61 hoca**, **51 subay**, 46 çiftçi.',
          'Gruplar: **İstiklal Grubu**, **Halk Zümresi**, **Tesanüt Grubu**, **Islahat Grubu**.',
          'Bir yıl sonra Mustafa Kemal’in yanındakiler **Müdafaa-i Hukuk Grubu**’nu kurdu = **Birinci Grup**.',
          'Bu grupta olmayanlar **İkinci Grup**; **İttihatçıların** ağır bastığı sert muhalefet.'],
      q: 'Birinci Meclis’te kaç milletvekili seçildi?', a: '390',
      h: '390 vekil, en çok memur (115). Birinci Grup = Müdafaa-i Hukuk, İkinci Grup = muhalefet.' },
    { id: '9-fetva', e: '📿', t: 'Fetvaya karşı fetva', p: 12,
      s: ['**5 Nisan 1920**: İngiliz desteğiyle **Damat Ferit** yeniden sadrazam oldu.',
          '**11 Nisan**: Şeyhülislam **Dürrizade Abdullah Efendi** fetva verdi → milli mücadele padişaha **isyan**, katılanlar **günahkâr**.',
          '**16 Nisan 1920**: Ankara Müftüsü **Mehmet Rıfat (Börekçi)** öncülüğünde yaklaşık **150 müftü** karşı fetva verdi.',
          'Karşı fetva: Halife **tutsaktır**; onu kurtarmak için çaba göstermek Müslümanlara **farzdır**.'],
      x: ['İstanbul fetvası (Dürrizade): “Kuva-yı Milliye **isyancıdır**.”',
          'Ankara fetvası (Börekçi): “Halifeyi **kurtarmak farzdır**.”'],
      q: 'Dürrizade’nin fetvasına karşı fetvayı kim öncülük ederek yayınladı?', a: 'Ankara Müftüsü Mehmet Rıfat (Börekçi) Efendi',
      h: 'Dürrizade “günah” dedi, Börekçi ve 150 müftü “farz” dedi.' },
    { id: '9-isyansebep', e: '🔥', t: 'İsyanların sebepleri', p: 13,
      s: ['**1)** Anadolu’yu kaybeden **İstanbul hükümetinin** teşvikleri.',
          '**2)** Projeleri boşa çıkacak **İngiliz ve İtilaf** kışkırtmaları.',
          '**3)** Otorite boşluğundan yararlanan **eşkıyalar**.',
          '**4)** Ülkeyi bölüp **yeni siyasi yapılar** kurma amacı.',
          '**5)** Önce Kuva-yı Milliyeci iken **kişisel hesaplarla** TBMM’ye karşı çıkanlar.'],
      q: 'TBMM’ye karşı isyanların sebeplerinden biri hangisidir?', a: 'İstanbul hükümetinin ve İtilaf devletlerinin kışkırtmaları',
      h: 'Beş sebep: İstanbul, İtilaf, eşkıya, bölücülük, kişisel hırs.' },
    { id: '9-inzibatiye', e: '⚔️', t: 'Kuva-yı İnzibatiye (Hilafet Ordusu)', p: 14,
      s: ['İsyanlar **1919 ortasından 1921’in ilk aylarına** kadar sürdü.',
          '**Damat Ferit** tarafından kurulan **Kuva-yı İnzibatiye** (**Hilafet Ordusu**), İngiliz desteğiyle Kuva-yı Milliye’yi yok etmek istedi.'],
      x: ['İnzibat = **disiplin, düzen sağlama**. Kuva-yı İnzibatiye = **düzen kuvvetleri**',
          '✅ Kuva-yı **Milliye** → milletin ordusu (Ankara)',
          '❌ Kuva-yı **İnzibatiye** → padişah-Ferit ordusu (İstanbul)'],
      q: 'Kuva-yı İnzibatiye’yi kim kurdu?', a: 'Damat Ferit Paşa',
      h: 'Milliye = millet. İnzibatiye = İstanbul’un “halifeyi koruma” ordusu.' },
    { id: '9-isyan1', e: '🏴', t: 'İsyanlar (1): Bozkır, Anzavur, Ali Batı', p: 15,
      s: ['**Bozkır** (Konya, 1919): **Süleyman Şefik Paşa** ve Konya valisi Cemal Bey; milli kuvvetler **güçlükle** bastırdı.',
          '**Anzavur** (Balıkesir, 1919-1920): Damat Ferit taraftarı **Ahmet Anzavur** iki kez ayaklandı; Ferit ona “**paşa**” unvanı verdi.',
          'Anzavur’u **Çerkez Ethem** ve **Kuva-yı Seyyare** bastırdı.',
          '**Ali Batı** (Mardin-Midyat, 1919): İngiliz destekli **aşiret reisi**; halk desteğini çekince bastırıldı.'],
      q: 'Anzavur isyanlarını hangi birlik bastırdı?', a: 'Çerkez Ethem’in Kuva-yı Seyyare birlikleri',
      h: 'Anzavur’a paşalık Ferit’ten, dayak Çerkez Ethem’den.' },
    { id: '9-isyan2', e: '🏴', t: 'İsyanlar (2): Düzce, Yenihan, Yozgat, Zile', p: 16,
      s: ['**Düzce** (1920): İstanbul’un “Kuva-yı Milliye **İttihatçıdır**, Mustafa Kemal **padişah olmak** istiyor” yalanları; Ömerli Köyü’ndeki Asayiş Müfrezesi’ne baskınla başladı.',
          'Düzce’ye **Çerkez Ethem**, **Ali Fuat** ve **Refet** Paşaların kuvvetleri gönderildi.',
          '**Yenihan** (1920): sabıkalı **Postacı Nazım**; **XV. Kolordu**’nun **5. Tümeni** isyancıları **Zile**’de sıkıştırdı.',
          '**Yozgat** (1920): **Çapanoğulları**; 14 Haziran’da Yozgat’ı işgal ettiler; **Çerkez Ethem** bastırdı.',
          '**Zile** (1920): Küçük Ağa, Deli Hacı, Aynacıoğulları; **Çengelhan**’ı yağmaladılar.'],
      q: 'Yozgat ayaklanmasını çıkaranlar kimlerdir?', a: 'Çapanoğulları',
      h: 'Yozgat = Çapanoğlu. Yenihan = Postacı Nazım. Düzce = yalan propaganda.' },
    { id: '9-isyan3', e: '🏴', t: 'İsyanlar (3): Konya, Cemil Çeto, Koçgiri', p: 19,
      s: ['**Konya** (Ekim-Kasım 1920): **Delibaş Mehmet**; Akşehir ve Beyşehir’e sıçradı.',
          '**Cemil Çeto ve Milli Aşireti** (1920): **Fransız** kışkırtması; Cemil Çeto **Muş**’ta, Milli Aşireti **Urfa**’da.',
          '**Koçgiri** (6 Mart-17 Haziran 1921): Koçgiri Aşireti, **Kürtçülük** eğilimi; yaklaşık **3.000** isyancı.',
          'Koçgiri’yi **Merkez Ordusu** (3.161 asker) bastırdı.'],
      q: 'Konya ayaklanmasını çıkaran asi kimdir?', a: 'Delibaş Mehmet',
      h: 'Konya = Delibaş. Koçgiri = son büyük isyan (1921), Merkez Ordusu bastırdı.' },
    { id: '9-tedbir', e: '🛡️', t: 'İsyanlara karşı tedbirler', p: 21,
      s: ['**29 Nisan 1920**: **Hıyanet-i Vataniye Kanunu**.',
          '**İstiklal Mahkemelerinin** kurulması.'],
      q: 'TBMM’nin isyanlara karşı aldığı iki tedbir nedir?', a: 'Hıyanet-i Vataniye Kanunu ve İstiklal Mahkemeleri',
      h: 'Kanun yazıldı, mahkeme kuruldu: ikisi de 29 Nisan 1920.' },
    { id: '9-basin', e: '📰', t: 'Milli Mücadele basını', p: 21,
      s: ['**Anadolu basını**: **İrade-i Milliye**, **Hâkimiyet-i Milliye**, Öğüt (Afyon), Açıksöz (Kastamonu), İzmir’e Doğru (Balıkesir)...',
          '**İstanbul’da destekleyenler**: Tasvir-i Efkâr, Vakit, İkdam, İleri, Yeni Gün.',
          '**İstanbul’da karşı olanlar**: **Alemdar**, **Peyam-ı Sabah**, Türkçe İstanbul, Aydede, Ümit.',
          '**Anadolu Ajansı**: **6 Nisan 1920** (Mustafa Kemal, Halide Edip, Yunus Nadi).',
          '**Matbuat ve İstihbarat Müdüriyet-i Umumiyesi**: 7 Haziran 1920. **Ceride-i Resmiye**: kuruluş 7 Ekim 1920, ilk yayın 7 Şubat 1921.'],
      x: ['✅ Milli Mücadele’yi destekleyen: **Hâkimiyet-i Milliye**',
          '❌ Milli Mücadele’ye karşı: **Peyam-ı Sabah**'],
      q: 'Anadolu Ajansı hangi tarihte kuruldu?', a: '6 Nisan 1920',
      h: 'Ajans meclisten önce doğdu: 6 Nisan. Alemdar ve Peyam-ı Sabah = karşı cephe.' },
  ],
  timeline: [
    [1920.21, '17 Mart 1920', 'Kurucu meclis genelgesi'],
    [1920.215, '19 Mart 1920', 'Seçim genelgesi'],
    [1920.26, '5 Nisan 1920', 'Damat Ferit yeniden sadrazam'],
    [1920.262, '6 Nisan 1920', 'Anadolu Ajansı kuruldu'],
    [1920.28, '11 Nisan 1920', 'Dürrizade fetvası'],
    [1920.29, '16 Nisan 1920', 'Ankara müftülerinin karşı fetvası'],
    [1920.31, '23 Nisan 1920', 'TBMM açıldı'],
    [1920.312, '24 Nisan 1920', 'Mustafa Kemal meclis başkanı'],
    [1920.33, '29 Nisan 1920', 'Hıyanet-i Vataniye Kanunu'],
    [1920.34, '3 Mayıs 1920', 'İlk İcra Vekilleri Heyeti seçildi'],
    [1920.43, '7 Haziran 1920', 'Matbuat ve İstihbarat Müdürlüğü'],
    [1921.1, '7 Şubat 1921', 'Ceride-i Resmiye ilk kez yayınlandı'],
    [1921.46, '17 Haziran 1921', 'Koçgiri isyanı bastırıldı'],
  ],
  pairs: [
    ['Bozkır', 'Süleyman Şefik Paşa'], ['Anzavur', 'Balıkesir'], ['Yozgat', 'Çapanoğulları'], ['Yenihan', 'Postacı Nazım'],
    ['Konya', 'Delibaş Mehmet'], ['Koçgiri', 'Merkez Ordusu bastırdı'], ['Dürrizade', 'İstanbul fetvası'],
    ['Börekçi', 'Ankara karşı fetvası'], ['Şerif Bey', 'TBMM açış konuşması'], ['Fevzi Paşa', 'Müdafaa-i Milliye Vekili'],
  ],
};

export const rows = `
9|2|Yol|İtilaf devletleri İstanbul’un işgalini dünyaya nasıl duyurdu?|Geçici olarak|Kalıcı olarak|Barış gereği olarak|Osmanlı’nın isteğiyle|İşgal geçici diye duyuruldu.
9|2|Yol|Mustafa Kemal’in kurucu meclis genelgesi hangi tarihlidir?|17 Mart 1920|19 Mart 1920|23 Nisan 1920|16 Mart 1920|17 Mart 1920’de genelge gönderildi.
9|3|Yol|17 Mart genelgesine göre neden yeni bir meclis gerekir?|Kanun-ı Esasi’nin koruduğu yasama ve yürütme gücü artık mevcut olmadığı için|Padişah istediği için|Seçim süresi dolduğu için|İngilizler önerdiği için|Yasama ve yürütme gücü ortadan kalkmıştı.
9|3|Yol|Meclis-i Müessisan ne demektir?|Kurucu Meclis|Danışma Meclisi|Ayan Meclisi|Mebusan Meclisi|Müessisan “kurucu” anlamındadır.
9|3|Yol|17 Mart genelgesine göre meclis kaç gün içinde toplanmalıydı?|15|30|7|60|Meclisin 15 gün içinde toplanması kararlaştırıldı.
9|3|Yol|“Kurucu meclis” vurgusuna tepki gelince meclisin adı ne oldu?|Büyük Millet Meclisi|Meclis-i Müessisan|Meclis-i Mebusan|Heyet-i Temsiliye|Ad Büyük Millet Meclisi olarak belirlendi.
9|3|Seçim|Seçim kanunu niteliğindeki genelge hangi tarihte gönderildi?|19 Mart 1920|17 Mart 1920|28 Mayıs 1919|21/22 Haziran 1919|19 Mart 1920 genelgesi seçim usulünü belirledi.
9|4|Seçim|19 Mart genelgesine göre seçim bölgesi neydi?|Sancak|Köy|Vilayet|Kolordu bölgesi|Sancaklar seçim bölgesi olacaktı.
9|4|Seçim|19 Mart genelgesine göre her sancaktan kaç üye seçilecekti?|5|3|10|1|Her sancaktan beş üye seçilecekti.
9|4|Seçim|19 Mart genelgesine göre Ankara’da nasıl bir meclis toplanacaktı?|Olağanüstü yetkili|Sadece danışma yetkili|Padişaha bağlı|Yalnızca askeri|Olağanüstü yetkili bir meclis toplanacaktı.
9|5|Seçim|19 Mart genelgesine göre adaylık için hangisi doğrudur?|Herkes istediği yerden bağımsız aday olabilir|Sadece Müdafaa-i Hukuk aday gösterebilir|Sadece askerler aday olabilir|Padişah adayları belirler|Her ferdin bağımsız adaylık hakkı vardı.
9|5|Seçim|19 Mart genelgesine göre seçimlere kim başkanlık edecekti?|Her yerin en büyük sivil yöneticisi|Kolordu komutanı|Müftü|Belediye başkanı|En büyük sivil yönetici başkanlık edecekti.
9|5|Seçim|19 Mart genelgesine göre seçim nasıl yapılacaktı?|Gizli oy ve salt çoğunlukla|Açık oyla|Kura ile|Atamayla|Seçim gizli oy, salt çoğunlukla yapılacaktı.
9|5|Seçim|Seçim tutanağı kaç nüsha düzenlenecekti?|3|1|2|5|Üç nüsha tutanak düzenlenecekti.
9|5|Seçim|Seçilen üyelerin geliş yollukları kim tarafından karşılanacaktı?|Mahalli idareler|Padişah|İstanbul hükümeti|Üyeler kendisi|Yolluklar mahalli idarelerce karşılanacaktı.
9|6|Seçim|İstanbul’un işgali üzerine Anadolu’ya kaçabilen Mebusan üyeleri için hangisi doğrudur?|Ankara’ya ulaşabilenler milletvekili olabilecekti|Hiçbiri kabul edilmeyecekti|Tutuklanacaklardı|Yeniden seçime girmeleri şarttı|Ankara’ya ulaşanlar milletvekili olabilecekti.
9|6|Bina|TBMM için hangi bina kullanıldı?|İttihat ve Terakki Kulübü binası|Yıldız Sarayı|Hacı Bayram Camii|Ankara Valiliği|Yapımı süren İttihat ve Terakki Kulübü binası bitirildi.
9|6|Açılış|Mustafa Kemal meclis açıldıktan sonra herkesin başvuru yerinin neresi olacağını duyurdu?|Meclis|Padişah|Temsil Heyeti|Kolordu komutanlıkları|Tüm ulusun başvuru yeri meclis olacaktı.
9|7|Açılış|TBMM hangi tarihte açıldı?|23 Nisan 1920|24 Nisan 1920|19 Mart 1920|12 Ocak 1920|TBMM 23 Nisan 1920 Cuma günü açıldı.
9|7|Açılış|TBMM açılmadan önce Cuma namazı hangi camide kılındı?|Hacı Bayram-ı Veli Camii|Sultanahmet Camii|Yörgüç Paşa Camii|Kocatepe Camii|Namaz Hacı Bayram-ı Veli Camii’nde kılındı.
9|7|Açılış|TBMM saat kaçta açıldı?|13.45|10.00|15.00|09.00|Meclis 13.45’te açıldı.
9|7|Açılış|TBMM’nin açış konuşmasını yapan kimdir?|Sinop Milletvekili Şerif Bey|Mustafa Kemal|Dahiliye Nazırı Şerif Paşa|Fevzi Paşa|En yaşlı üye Şerif Bey açış konuşmasını yaptı.
9|7|Açılış|Şerif Bey açış konuşmasını hangi sıfatla yaptı?|En yaşlı üye|Meclis başkanı|Ankara valisi|Sadrazam|En yaşlı üye sıfatıyla konuştu.
9|7|Başkan|Mustafa Kemal hangi tarihte meclis başkanı seçildi?|24 Nisan 1920|23 Nisan 1920|3 Mayıs 1920|29 Nisan 1920|İkinci gün, 24 Nisan’da seçildi.
9|7|Başkan|Mustafa Kemal TBMM’de hangi ilin milletvekiliydi?|Ankara|Erzurum|Sivas|Samsun|TBMM’de Ankara milletvekiliydi.
9|8|Önerge|Mustafa Kemal’in önergesine göre hangisi mümkün değildir?|Padişaha bir vekil tanımak|Hükümet kurmak|Meclisten heyet seçmek|Yasama yetkisini kullanmak|Geçici hükümet başkanı veya padişah vekili seçilemezdi.
9|8|Önerge|“Büyük Millet Meclisinin üstünde bir kuvvet yoktur.” ifadesi neyi gösterir?|Milli egemenliği|Saltanatı|Hilafeti|Manda yönetimini|Milli irade en üstün güçtür.
9|8|Önerge|Önergeye göre TBMM hangi yetkileri kendinde toplar?|Yasama ve yürütme|Sadece yasama|Sadece yargı|Yürütme ve yargı|Yasama ve yürütme mecliste toplandı.
9|8|Önerge|Önergeye göre hükümet işlerine bakan heyetin başkanı kimdir?|Meclis başkanı|Padişah|Sadrazam|En yaşlı üye|Meclis başkanı bu heyetin de başkanıdır.
9|9|Hükümet|24 Nisan-2 Mayıs 1920 arasında hükümet işlerini kim yürüttü?|Mustafa Kemal ve birkaç yardımcısı|İstanbul hükümeti|Temsil Heyeti üyeleri|Şerif Bey|Hükümet kurulamadığı için işleri Mustafa Kemal yürüttü.
9|9|Kanun|Hıyanet-i Vataniye Kanunu hangi tarihte kabul edildi?|29 Nisan 1920|23 Nisan 1920|2 Mayıs 1920|11 Nisan 1920|29 Nisan 1920’de kabul edildi.
9|9|Kanun|Hıyanet-i Vataniye Kanunu ile aynı gün kabul edilen karar hangisidir?|İstiklal Mahkemelerinin kurulması|Saltanatın kaldırılması|Düzenli ordunun kurulması|Ceride-i Resmiye’nin çıkması|Aynı gün İstiklal Mahkemeleri kabul edildi.
9|9|Kanun|Hıyanet-i Vataniye ne demektir?|Vatana ihanet|Vatan sevgisi|Milli egemenlik|Halk hükümeti|Hıyanet-i Vataniye vatana ihanet demektir.
9|9|Nota|TBMM’nin 30 Nisan 1920’de Avrupa devletlerine gönderdiği notada ne bildirildi?|Türkiye’de tek meşru söz sahibinin TBMM olduğu|Padişaha bağlı kalınacağı|Sevr’in kabul edildiği|Manda istendiği|Onaylamadığı hiçbir antlaşma tanınmayacaktı.
9|9|Hükümet|İcra Vekilleri Heyeti kanunu hangi tarihte çıkarıldı?|2 Mayıs 1920|3 Mayıs 1920|23 Nisan 1920|29 Nisan 1920|Kanun 2 Mayıs 1920’de çıktı.
9|9|Hükümet|İcra Vekilleri Heyeti ne demektir?|Bakanlar Kurulu|Danışma Kurulu|Askeri şûra|Temsil Heyeti|İcra Vekilleri Heyeti Bakanlar Kurulu’dur.
9|10|Hükümet|İlk TBMM hükümetinde Müdafaa-i Milliye Vekili kimdir?|Fevzi Paşa|İsmet Bey|Bekir Sami Bey|Cami Bey|Milli Savunma Bakanı Fevzi Paşa’dır.
9|10|Hükümet|İlk TBMM hükümetinde Hariciye Vekili kimdir?|Bekir Sami Bey|Rıza Nur Bey|Yusuf Kemal Bey|Hakkı Behiç Bey|Dışişleri Bakanı Bekir Sami Bey’dir.
9|10|Hükümet|İlk TBMM hükümetinde Erkân-ı Harbiye-i Umumiye Vekili kimdir?|İsmet Bey|Fevzi Paşa|İsmail Fazıl Paşa|Dr. Adnan Bey|Genelkurmay görevi İsmet Bey’deydi.
9|10|Hükümet|İlk TBMM hükümetinde Maarif Vekili kimdir?|Rıza Nur Bey|Celalettin Arif Bey|Mustafa Fehmi Efendi|Cami Bey|Eğitim Bakanı Rıza Nur Bey’dir.
9|10|Hükümet|İlk TBMM hükümetinde Sıhhiye ve Muavenet-i İçtimaiye Vekili kimdir?|Dr. Adnan Bey|Rıza Nur Bey|Hakkı Behiç Bey|Bekir Sami Bey|Sağlık Bakanı Dr. Adnan Bey’dir.
9|10|Hükümet|İlk TBMM hükümetinde Dahiliye Vekili kimdir?|Cami Bey|Celalettin Arif Bey|Yusuf Kemal Bey|İsmet Bey|İçişleri Bakanı Cami Bey’dir.
9|10|Nitelik|TBMM’nin “milli” bir meclis olmasının sebebi nedir?|Halkın seçtiği vekillerden oluşması|Padişahın atadığı üyeler olması|Yalnız askerlerden oluşması|İstanbul’da toplanması|Vekilleri bizzat halk seçti.
9|10|Nitelik|TBMM’nin “kurucu” meclis sayılmasının sebebi nedir?|Olağanüstü şartlarda kurulup Türkiye Devleti’ni kurması|Osmanlı anayasasını koruması|Padişah tarafından açılması|Sadece bir yıl çalışması|Türkiye Devleti’ni bu meclis kurdu.
9|10|Nitelik|TBMM hangi prensibi esas almıştır?|Kuvvetler birliği|Kuvvetler ayrılığı|Mutlak monarşi|Manda yönetimi|Kuvvetler birliği ve meclis hükümeti benimsendi.
9|10|Nitelik|TBMM’nin nitelikleri arasında hangisi yoktur?|Saltanatçı|Milli|Halkçı|Kurucu|TBMM milli, halkçı ve kurucu bir meclistir.
9|11|Yapı|Birinci Meclis’e kaç kişi seçildi?|390|168|121|450|390 kişi seçildi.
9|11|Yapı|Birinci Meclis neden hiç tam sayıyla toplanamadı?|Vekillerin çoğu vali, subay, öğretmen, doktor gibi görevlerde olduğu için|Meclis binası küçük olduğu için|İngilizler engellediği için|Seçimler iptal edildiği için|Birçok vekil cephede ya da görevdeydi.
9|11|Yapı|Birinci Meclis’te en kalabalık meslek grubu hangisidir?|Memur|Hoca|Subay|Çiftçi|115 memur ile en kalabalık gruptur.
9|11|Yapı|Birinci Meclis’teki gruplaşmalar arasında hangisi yoktur?|Felah-ı Vatan|İstiklal Grubu|Halk Zümresi|Tesanüt Grubu|Felah-ı Vatan Mebusan Meclisi’ndeki gruptu.
9|11|Yapı|Mustafa Kemal ile aynı amacı güden vekillerin kurduğu gruba ne denir?|Birinci Grup (Müdafaa-i Hukuk Grubu)|İkinci Grup|Islahat Grubu|Halk Zümresi|Müdafaa-i Hukuk Grubu’na Birinci Grup dendi.
9|11|Yapı|İkinci Grup için hangisi doğrudur?|İttihatçıların ağırlıkta olduğu sert muhalefet grubudur|Mustafa Kemal’in grubudur|Padişahçıların grubudur|Hiç muhalefet yapmamıştır|İkinci Grup sert muhalefet yaptı.
9|12|Fetva|Damat Ferit hangi tarihte yeniden sadrazam oldu?|5 Nisan 1920|11 Nisan 1920|16 Mart 1920|23 Nisan 1920|İngiliz desteğiyle 5 Nisan 1920’de sadrazam oldu.
9|12|Fetva|Milli Mücadele’yi isyan sayan fetvayı veren şeyhülislam kimdir?|Dürrizade Abdullah Efendi|Mustafa Sabri Efendi|Mehmet Rıfat Börekçi|Vahdettin|11 Nisan’da Dürrizade fetva verdi.
9|12|Fetva|Dürrizade fetvasına karşı fetva hangi tarihte yayınlandı?|16 Nisan 1920|11 Nisan 1920|23 Nisan 1920|29 Nisan 1920|Karşı fetva 16 Nisan 1920’de yayınlandı.
9|12|Fetva|Karşı fetvanın öncüsü kimdir?|Ankara Müftüsü Mehmet Rıfat (Börekçi) Efendi|Şeyhülislam Dürrizade|Şerif Bey|Fevzi Paşa|Ankara Müftüsü Mehmet Rıfat Efendi öncülük etti.
9|12|Fetva|Karşı fetvayı yaklaşık kaç müftü imzaladı?|150|15|50|390|Yaklaşık 150 müftü imzaladı.
9|13|Fetva|Karşı fetvaya göre Müslümanlara farz olan nedir?|Tutsak halifeyi kurtarmak için her türlü çabayı göstermek|İngilizlere itaat etmek|Kuva-yı İnzibatiye’ye katılmak|İstanbul’a göç etmek|Halifeyi kurtarmak farz ilan edildi.
9|13|İsyan|TBMM’ye karşı isyanların sebepleri arasında hangisi yoktur?|TBMM’nin vergileri kaldırması|İstanbul hükümetinin teşvikleri|İtilaf devletlerinin kışkırtmaları|Eşkıyalık|Vergilerin kaldırılması bir sebep değildi.
9|14|İsyan|İsyanlar hangi dönemde sürdü?|1919 ortalarından 1921’in ilk aylarına kadar|1918-1919 arasında|1922-1923 arasında|Sadece 1920 yazında|İsyanlar 1919 ortasından 1921 başlarına kadar sürdü.
9|14|İsyan|Kuva-yı İnzibatiye’nin diğer adı nedir?|Hilafet Ordusu|Kuva-yı Seyyare|Merkez Ordusu|Düzenli Ordu|Kuva-yı İnzibatiye Hilafet Ordusu olarak da bilinir.
9|14|İsyan|Kuva-yı İnzibatiye’yi kim kurdu?|Damat Ferit Paşa|Ahmet Anzavur|Dürrizade|Çerkez Ethem|Damat Ferit kurdurdu.
9|15|İsyan|Bozkır ayaklanmasını çıkaranlardan biri olan Kuva-yı İnzibatiye’nin başı kimdir?|Süleyman Şefik Paşa|Ahmet Anzavur|Delibaş Mehmet|Postacı Nazım|Süleyman Şefik Paşa ve Konya valisi Cemal Bey çıkardı.
9|15|İsyan|Bozkır ayaklanması hangi ilde çıktı?|Konya|Balıkesir|Yozgat|Düzce|Bozkır Konya’nın ilçesidir.
9|15|İsyan|Damat Ferit’in “paşa” unvanı verdiği asi kimdir?|Ahmet Anzavur|Delibaş Mehmet|Postacı Nazım|Cemil Çeto|Anzavur’a Damat Ferit paşalık verdi.
9|15|İsyan|Anzavur ayaklanması hangi bölgede çıktı?|Balıkesir ve çevresi|Mardin ve çevresi|Konya ve çevresi|Yozgat ve çevresi|Anzavur Balıkesir çevresinde ayaklandı.
9|15|İsyan|Anzavur isyanlarını bastıran kimdir?|Çerkez Ethem ve Kuva-yı Seyyare|Merkez Ordusu|XV. Kolordu|Fransızlar|Çerkez Ethem’in Kuva-yı Seyyare birlikleri bastırdı.
9|16|İsyan|Mardin ve çevresinde İngiliz desteğiyle isyan çıkaran aşiret reisi kimdir?|Ali Batı|Cemil Çeto|Delibaş Mehmet|Küçük Ağa|Ali Batı Midyat’ın güneyindeki bir aşiret reisiydi.
9|16|İsyan|Düzce ayaklanmasının başlıca sebebi nedir?|İstanbul hükümetinin gerçeğe aykırı açıklamaları|Fransız işgali|Vergilerin artması|Seçimlerin iptali|Kuva-yı Milliye İttihatçı, Mustafa Kemal padişah olmak istiyor gibi yalanlar yayıldı.
9|17|İsyan|Düzce ayaklanması nerede yapılan baskınla başladı?|Ömerli Köyü’ndeki Asayiş Müfrezesi karargâhı|Bozkır|Ortaköy Bucağı|Çengelhan|Ömerli Köyü’ndeki karargâha baskınla başladı.
9|17|İsyan|Yenihan ayaklanmasını çıkaran kimdir?|Postacı Nazım|Delibaş Mehmet|Ahmet Anzavur|Ali Batı|Sabıkalı Postacı Nazım çıkardı.
9|17|İsyan|Yenihan isyancıları nerede sıkıştırılıp etkisiz hale getirildi?|Zile|Yozgat|Sivas|Tokat|5. Tümen isyancıları Zile’de sıkıştırdı.
9|18|İsyan|Yozgat ayaklanmasını çıkaranlar kimlerdir?|Çapanoğulları|Aynacıoğulları|Koçgiri Aşireti|Milli Aşireti|Yozgat isyanı Çapanoğullarına aittir.
9|18|İsyan|Yozgat ayaklanmasını bastıran kimdir?|Çerkez Ethem Bey’in birlikleri|Merkez Ordusu|XV. Kolordu|Refet Paşa|Çerkez Ethem’in birlikleri bastırdı.
9|18|İsyan|Zile ayaklanmasını çıkaranlar arasında hangisi yoktur?|Postacı Nazım|Küçük Ağa|Deli Hacı|Aynacıoğulları|Zile isyanını Küçük Ağa, Deli Hacı ve Aynacıoğulları çıkardı.
9|18|İsyan|Zile isyancılarının yağmaladığı han hangisidir?|Çengelhan|Yenihan|Akbaş|Taşhan|Amasya-Tokat arasındaki Çengelhan yağmalandı.
9|19|İsyan|Konya ayaklanmasını çıkaran asi kimdir?|Delibaş Mehmet|Ahmet Anzavur|Postacı Nazım|Cemil Çeto|Konya isyanı Delibaş Mehmet’indir.
9|19|İsyan|Konya ayaklanması hangi ilçelere sıçradı?|Akşehir ve Beyşehir|Bozkır ve Ereğli|Zile ve Tokat|Düzce ve Hendek|İsyan Akşehir ve Beyşehir’e sıçradı.
9|19|İsyan|Cemil Çeto ve Milli Aşireti ayaklanmalarını hangi devlet kışkırttı?|Fransa|İngiltere|İtalya|Yunanistan|Fransızlar Güneydoğu’da aşiretleri kullandı.
9|19|İsyan|Milli Aşireti hangi bölgede isyan çıkardı?|Urfa ve çevresi|Muş ve çevresi|Konya ve çevresi|Sivas ve çevresi|Milli Aşireti Urfa’da, Cemil Çeto Muş’ta isyan etti.
9|20|İsyan|Koçgiri ayaklanması hangi tarihler arasında sürdü?|6 Mart-17 Haziran 1921|13 Nisan-31 Mayıs 1920|2 Ekim-15 Kasım 1920|Mayıs-Ağustos 1919|Koçgiri 1921’de çıkan isyandır.
9|20|İsyan|Koçgiri ayaklanmasını bastıran birlik hangisidir?|Merkez Ordusu|Kuva-yı Seyyare|Kuva-yı İnzibatiye|XV. Kolordu|3.161 kişilik Merkez Ordusu bastırdı.
9|20|İsyan|Koçgiri ayaklanması hangi eğilimle çıkmıştır?|Kürtçülük|Saltanatçılık|Bolşeviklik|İttihatçılık|Kürtçülük eğilimiyle çıktı.
9|21|Tedbir|TBMM’nin isyanlara karşı aldığı tedbirler hangileridir?|Hıyanet-i Vataniye Kanunu ve İstiklal Mahkemeleri|Saltanatın kaldırılması ve Cumhuriyet|Tekalif-i Milliye ve Maarif Kongresi|Misak-ı Milli ve Amasya Genelgesi|Tedbirler 29 Nisan 1920’de alındı.
9|21|Basın|Aşağıdakilerden hangisi Anadolu basınından bir gazetedir?|Hâkimiyet-i Milliye|Alemdar|Peyam-ı Sabah|Aydede|Hâkimiyet-i Milliye Anadolu basınındandır.
9|21|Basın|Milli Mücadele’ye karşı olan İstanbul gazetesi hangisidir?|Peyam-ı Sabah|Vakit|İkdam|Tasvir-i Efkâr|Peyam-ı Sabah ve Alemdar karşı yayın yaptı.
9|21|Basın|Milli Mücadele’yi destekleyen İstanbul gazetesi hangisidir?|İkdam|Alemdar|Peyam-ı Sabah|Aydede|İkdam, Vakit, Tasvir-i Efkâr destekleyen gazetelerdi.
9|21|Basın|Açıksöz gazetesi hangi şehirde çıkıyordu?|Kastamonu|Afyon|Balıkesir|Trabzon|Açıksöz Kastamonu’da çıkıyordu.
9|22|Basın|Anadolu Ajansı hangi tarihte kuruldu?|6 Nisan 1920|23 Nisan 1920|7 Haziran 1920|7 Ekim 1920|Anadolu Ajansı 6 Nisan 1920’de kuruldu.
9|22|Basın|Ceride-i Resmiye ilk kez hangi tarihte yayınlandı?|7 Şubat 1921|7 Ekim 1920|6 Nisan 1920|7 Haziran 1920|Kuruluşu 7 Ekim 1920, ilk yayını 7 Şubat 1921’dir.
9|22|Basın|Matbuat ve İstihbarat Müdüriyet-i Umumiyesi hangi tarihte kuruldu?|7 Haziran 1920|6 Nisan 1920|7 Şubat 1921|23 Nisan 1920|7 Haziran 1920’de kuruldu.
`;
