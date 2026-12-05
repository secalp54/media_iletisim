// Ünite 6 · Paris Barış Konferansı, İzmir’in işgali ve cemiyetler. Kaynak: inkilap-tarihi/pdf/ati101_unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'Paris Konferansı, İzmir’in İşgali ve Cemiyetler',
  short: 'Paris ve cemiyetler',
  color: '#3B5B7A',
  e: '🕊️',
  cards: [
    { id: '6-paris', e: '🕊️', t: 'Paris Barış Konferansı', p: 4,
      s: ['I. Dünya Savaşı’ndan sonra **yeni bir düzen** kurmak için Paris’te toplandı.',
          'Başlangıç: **18 Ocak 1919**. Bitiş: **21 Ocak 1920** (bir yıl sürdü).',
          'Toplam **32 devletten** temsilci katıldı.',
          '**Yenilen devletler** konferansa çağrılmadı; sadece hazırlanan antlaşmayı **imzalamak için** çağrıldılar.',
          'Mondros’tan **iki-iki buçuk ay sonra** açıldı; sebep: İtilaf devletlerinin kendi aralarında uzlaşma çabaları.'],
      q: 'Paris Barış Konferansı hangi tarihte başladı?', a: '18 Ocak 1919',
      h: '18 Ocak 1919 başladı, 21 Ocak 1920 bitti. 32 devlet var, yenilenler yok.' },
    { id: '6-18ocak', e: '📅', t: 'Neden 18 Ocak?', p: 4,
      s: ['**18 Ocak 1871**, Fransızların Prusya’ya yenilip **Alman İmparatorluğu’nun kurulduğu** gündür.',
          'Müttefikler bu günü Fransa adına Almanlara karşı bir **rövanş** (intikam) saydı.'],
      q: 'Konferansın 18 Ocak’ta başlatılmasının sebebi nedir?', a: 'Alman İmparatorluğu’nun kuruluş yıldönümüne denk getirilip Almanlara rövanş alınmak istenmesi',
      h: '18 Ocak = Almanya’nın doğum günü. Fransa o gün intikamını aldı.' },
    { id: '6-konsey', e: '🏛️', t: 'Konseyler: Onlar → Beşler → Dörtler → Üçler', p: 4,
      s: ['Asıl söz sahibi 5 devlet: **ABD, İngiltere, Fransa, İtalya, Japonya**.',
          '**Onlar Konseyi**: bu 5 devletin başkan/başbakanları **+ dışişleri başkanları**.',
          '**Beşler Konseyi**: sadece 5 devletin başkan/başbakanları.',
          '**Dörtler Konseyi**: Avrupa sorunlarına karışmak istemeyen **Japonya çıkınca** kaldı.',
          '**Üçler Konseyi**: **İtalya da çekilince** ABD, İngiltere ve Fransa kaldı.'],
      x: ['**Onlar** = 5 başkan + 5 dışişleri = 10 kişi',
          '**Dörtler** = Beşler − **Japonya**',
          '**Üçler** = Dörtler − **İtalya** → ABD, İngiltere, Fransa'],
      q: 'Japonya’nın ayrılmasıyla oluşan konsey hangisidir?', a: 'Dörtler Konseyi',
      h: 'Her konseyde bir ülke düşer: önce Japonya, sonra İtalya. Son kalan üç: ABD-İngiltere-Fransa.' },
    { id: '6-gundem', e: '📋', t: 'Konferansın gündemi ve manda', p: 5,
      s: ['Üç büyük konu: **Orta Avrupa Barışı**, **Manda Meselesi**, **Türkiye Barışı**.',
          'Osmanlı’yı en çok ilgilendiren konu: **manda**.',
          'Yenilenlerden ayrılan ülkeler **Milletler Cemiyeti**’ne bağlı **manda** rejimine konulacaktı; en kararlı isim ABD Başkanı **Wilson**.',
          '**30 Ocak 1919**: Ermenistan, Suriye, Irak, Kürdistan, Filistin ve Arabistan’ın Türk İmparatorluğu’ndan **tamamen ayrılmasında** uzlaşıldı.'],
      x: ['Manda: Bir ülkeyi “**kendini yönetene kadar**” büyük bir devletin yönetmesi',
          '30 Ocak listesi: **E**rmenistan, **S**uriye, **I**rak, **K**ürdistan, **F**ilistin, **A**rabistan'],
      q: 'Paris Konferansı’nda Osmanlı’yı en yakından ilgilendiren konu hangisidir?', a: 'Manda meselesi',
      h: 'Manda = Milletler Cemiyeti + Wilson. 30 Ocak 1919 = altı bölge ayrılsın kararı.' },
    { id: '6-venizelos', e: '🇬🇷', t: 'Venizelos’un istekleri', p: 5,
      s: ['**3-4 Şubat 1919**’da Yunan Başbakanı **Venizelos** isteklerini sundu.',
          'İstedikleri: **bütün Trakya**, Batı Anadolu’nun bir kısmı, **Kıbrıs**, On İki Ada, Rodos, Meis, Bozcaada.',
          'İtalya itiraz etti: bu topraklar ona **Londra** ve **Saint-Jean-de-Maurienne** gizli antlaşmalarıyla vaat edilmişti.',
          'İngilizler İtalya’yı **Antalya**’ya sıkıştırıp Yunanistan’ı açıkça destekledi.'],
      q: 'İtalya, Venizelos’un istediği toprakların kendisine hangi antlaşmalarla verildiğini söyledi?', a: 'Londra ve Saint-Jean-de-Maurienne gizli antlaşmaları',
      h: 'Venizelos çok istedi; İtalya “bunlar bana söz verildi” dedi; İngiltere Yunanistan’ın yanında durdu.' },
    { id: '6-izmirkarar', e: '⚖️', t: 'İzmir’in Yunanistan’a verilmesi kararı', p: 5,
      s: ['İtalya **24 Nisan 1919**’da konferanstan bir süre **çekildi**.',
          'İngiliz Başbakanı **Lloyd George**, Lord Curzon’un aksine Yunanistan’ı destekledi.',
          '**5 Mayıs 1919**: Lloyd George Üçler Konseyi’nde İtalyanların doğudaki hareketlerinin **şüpheli** olduğunu söyledi, İzmir’in Yunanistan’a verilmesini istedi.',
          '**7 Mayıs 1919**: Yunanistan’ın **İzmir’i işgal etmesine karar** verildi.',
          'İngiltere güçlü İtalya yerine **zayıf ve kendine muhtaç** Yunanistan’ı seçti: bu, İngiliz diplomasisinin başarısıydı.'],
      q: 'İzmir’in Yunanlılarca işgaline hangi tarihte karar verildi?', a: '7 Mayıs 1919',
      h: '24 Nisan İtalya çekildi, 5 Mayıs Lloyd George önerdi, 7 Mayıs karar, 15 Mayıs işgal.' },
    { id: '6-talepler', e: '🗺️', t: 'Ermeni, Pontus ve Kürt talepleri', p: 6,
      s: ['**Ermeni** delegeler: Doğu Anadolu ile Diyarbakır, Maraş, Adana ve İskenderun’un ayrılıp **20 yıl** büyük devletlerin ortak himayesine verilmesini istedi.',
          'Konferans bu istekleri **aşırı** buldu; Ermenistan’ın bir **manda** altında olmasını önerdi.',
          'Trabzon Metropoliti **Hrisantos**: Trabzon, Amasya, Sinop, Kastamonu, Sivas’ı **Pontus** bölgesi sayıp Rum memleketi olmasını istedi.',
          'Bazı **Kürt delegeler** bağımsız bir Kürdistan devleti istedi.'],
      q: 'Konferansta Pontus bölgesinin Rum memleketi olmasını isteyen kimdir?', a: 'Trabzon Metropoliti Hrisantos',
      h: 'Hrisantos = Pontus. Ermeniler 20 yıl himaye istedi, konferans “aşırı” dedi.' },
    { id: '6-ferit', e: '🎩', t: 'Damat Ferit Paşa Paris’te', p: 6,
      s: ['**30 Mayıs 1919**: Yüksek konsey, Osmanlı heyetinin dinlenmesine karar verdi (Şehzade **Abdülmecid Efendi**’nin girişimiyle).',
          'Heyette: Damat Ferit, Tevfik Paşa, Ali Kemal, Rıza Tevfik, İzzet Fuat Paşa. **Tevfik Paşa gitmedi.**',
          '**17 Haziran 1919**: Damat Ferit “Onlar Meclisi”nde bir nutuk okudu.',
          'Doğu Anadolu’da **Ermenistan kurulmasına itiraz etmedi**; ama **Hicaz**’ın Osmanlı içinde özerk vilayet kalmasını savundu.',
          'Bu tavır, Mustafa Kemal’in **Türk milliyetçiliğine dayanan** Anadolu hareketiyle tamamen çelişiyordu.'],
      q: 'Damat Ferit Paşa Paris’te hangi konuya itiraz etmedi?', a: 'Doğu Anadolu’da Ermenistan kurulmasına',
      h: 'Ferit: Doğu’yu verdi, Hicaz’ı istedi. Anadolu hareketinin tam tersi.' },
    { id: '6-versay', e: '🇩🇪', t: 'Versailles (Versay) – Almanya', p: 6,
      s: ['Paris’te imzalanan **ilk** barış antlaşması: **28 Haziran 1919**.',
          'Almanlar savaşın **tek suçlusu** sayıldı; antlaşma **ültimatom** gibi imzalatıldı.',
          '**440 madde**. Belçika ve Fransa’dan alınan topraklar geri verildi; tüm **sömürgeler** manda altına girdi.',
          '**Mecburi askerlik kaldırıldı**, ordu **100 bin** kişi; Avusturya ile **birleşmesi yasak**.',
          'Ödenmesi imkânsız **savaş tazminatı** yüklendi.'],
      q: 'Versailles Antlaşması’na göre Alman ordusu kaç kişiyle sınırlandı?', a: '100 bin',
      h: 'Versay = Almanya, ilk antlaşma, 440 madde, 100 bin asker.' },
    { id: '6-digerleri', e: '📜', t: 'Saint Germain, Neuilly, Trianon', p: 7,
      s: ['**Saint Germain** (Sen Cermen) – **Avusturya** – **10 Eylül 1919**: 381 madde, ordu **30 bin**; Almanya ile birleşme yasak.',
          'Avusturya’nın toprağı **576.000 km²**’den **84.000 km²**’ye, nüfusu 50 milyondan **7 milyona** düştü.',
          '**Neuilly** (Nöyyi) – **Bulgaristan** – **27 Kasım 1919**: 296 madde, ordu **25 bin**; Batı Trakya Yunanistan’a geçti, **Ege ile bağı koptu**.',
          '**Trianon** – **Macaristan** – **4 Haziran 1920**: 364 madde, ordu **35 bin**; ülkedeki ayaklanma yüzünden geç kaldı.'],
      x: ['**V**ersay → **A**lmanya → 100 bin',
          '**S**aint Germain → **A**vusturya → 30 bin',
          '**N**euilly → **B**ulgaristan → 25 bin',
          '**T**rianon → **M**acaristan → 35 bin'],
      q: 'Bulgaristan ile imzalanan barış antlaşması hangisidir?', a: 'Neuilly (Nöyyi)',
      h: 'Sıra: Versay (Haziran 1919) → Saint Germain (Eylül) → Neuilly (Kasım) → Trianon (Haziran 1920).' },
    { id: '6-trianon', e: '💔', t: 'Trianon: Macaristan’ın yarası', p: 8,
      s: ['Toprak **330.000 km²**’den **92.000 km²**’ye, nüfus 22 milyondan **7,5 milyona** indi.',
          'Sanayisinin **%80**’ini, ormanlarının **%83**’ünü kaybetti.',
          'Macarlar için bu travma ancak **1526 Mohaç Savaşı** yenilgisiyle karşılaştırılabilir.',
          'Paris kararlarını **hiç uygulatmayan** ve bağımsızlığını **millet-ordu gücüyle** alan tek ülke: **Mustafa Kemal’in Türkiyesi**.',
          'Ağır şartlar yeni bir savaşa, **II. Dünya Savaşı**’na yol açacaktı.'],
      q: 'Paris Konferansı kararlarını uygulatmayan tek ülke hangisidir?', a: 'Mustafa Kemal Paşa liderliğindeki Türkiye',
      h: 'Herkes imzaladı, Türkiye savaştı ve kazandı.' },
    { id: '6-izmironcesi', e: '📰', t: 'İzmir’in işgaline doğru', p: 8,
      s: ['**3 Mart 1919**: Tevfik Paşa istifa etti, **Damat Ferit** sadrazam oldu.',
          '**St. Jean de Maurienne** Anlaşması’na göre İzmir aslında **İtalya**’ya bırakılmıştı.',
          '**23 Ocak 1919** tarihli **Anadolu gazetesi**, İzmir’in Yunanlılarca işgal edileceğini yazınca endişe arttı.',
          'Halk **İzmir Müdafaa-i Hukuk-ı Osmaniye Cemiyeti**’ni kurdu.',
          '17. Kolordu Komutanı **Nurettin Paşa** İstanbul’a sordu; cevap: “Söylentiler **asılsız**.” Mart’taki kongrede **redd-i ilhak** kararlaştırıldı.'],
      x: ['Redd-i ilhak: “**Ele geçirilmeyi** (bir ülkeye katılmayı) **reddetmek**”'],
      q: 'İzmir’in işgal edileceğini yazan gazete hangisidir?', a: 'Anadolu gazetesi (23 Ocak 1919)',
      h: 'Gazete haber verdi → halk cemiyet kurdu → redd-i ilhak dedi.' },
    { id: '6-nurettin', e: '🔁', t: 'Nurettin Paşa’nın azli ve İtalya', p: 8,
      s: ['Damat Ferit hükümeti **Nurettin Paşa**’yı görevden aldı.',
          'Yerine 17. Kolordu’ya **Ali Nadir Paşa**, İzmir valiliğine **Kambur İzzet Bey** atandı.',
          'İtalya “karar St. Jean de Maurienne’e aykırı” dedi; itiraz reddedildi, çünkü anlaşmayı **Çarlık Rusya imzalamamıştı**.',
          'İngiltere ve Fransa **Doğu Akdeniz’de güçlü** bir devlet istemiyordu.',
          'İtalya da **Fethiye, Marmaris, Bodrum, Kuşadası**’nı işgal etti.'],
      q: 'İtalya’nın St. Jean de Maurienne itirazı neden reddedildi?', a: 'Anlaşmayı Çarlık Rusya imzalamadığı için geçersiz sayıldı',
      h: 'Rusya imzası yok = anlaşma yok. İtalya da güneyde dört kıyı kentini aldı.' },
    { id: '6-iknota', e: '📨', t: 'İki aşamalı hile: iki nota', p: 9,
      s: ['İşgal **Mondros’a ve devletler hukukuna aykırı**, **hileli** iki aşamalı bir planla yapıldı.',
          '**12 Mayıs**: İngiliz Yüksek Komiseri **Amiral Calthorpe** İzmir’e gelip hazırlıkları denetledi.',
          '**14 Mayıs saat 11.00**: 1. nota → şehir değil, **koruma sistemleri** İtilaf askerlerince işgal edilecek. Hükümet bunu mütarekeye aykırı görmedi.',
          '**14 Mayıs saat 21.30**: 2. nota → **İzmir şehri 15 Mayıs sabahı Yunanlılarca** işgal edilecek. Hükümet **şoke** oldu.'],
      x: ['1. nota (sabah): “**Tabyaları** alacağız.”',
          '2. nota (akşam): “**Şehri Yunanlılar** alacak.”'],
      q: 'İzmir’in işgalinde verilen ilk notada ne bildirildi?', a: 'Şehrin değil, koruma sistemlerinin İtilaf birliklerince işgal edileceği',
      h: 'Sabah tabyalar, akşam şehir. Önce kapıyı aldılar, sonra evi verdiler.' },
    { id: '6-isgal', e: '🔥', t: '15 Mayıs 1919: İzmir işgal edildi', p: 9,
      s: ['Haber gelince Müdafaa-i Hukuk öncülüğünde halk **Bahri Baba Parkı**’nda toplandı, **redd-i ilhak** kararı aldı.',
          '**15 Mayıs** sabahı İngiliz, Fransız ve ABD donanmalarının desteğiyle **Yunan kuvvetleri** çıktı.',
          'Pek çok sivil sorgulandı, tutuklandı ya da öldürüldü; dükkânlar yağmalandı.',
          'Türk halkı büyük **tepki** gösterdi: her yerde **mitingler**, işgali kınayan **telgraflar**.'],
      q: 'İzmir’in işgalinden önce halk nerede toplanıp redd-i ilhak kararı aldı?', a: 'Bahri Baba Parkı',
      h: 'Bahri Baba = son itiraz. Ertesi sabah 15 Mayıs işgal.' },
    { id: '6-miting', e: '📣', t: 'Mitingler ve Havza', p: 9,
      s: ['İstanbul’da **19 Mayıs Harbiye** ve **23 Mayıs Sultanahmet** mitinglerinde on binler toplandı.',
          'Hükümet **25 Mayıs**’ta mitingleri **yasakladı**; halk “şehitlere dua” görüntüsüyle sürdürdü.',
          'Mustafa Kemal **28 Mayıs**’ta **Havza Genelgesi** ile her yerde mitingle işgallerin kınanmasını istedi.',
          '**30 Mayıs**’ta **Havza mitingi**ni düzenletti. Basın da halkı bilgilendirdi.',
          'Tepkinin iki sebebi: işgalin **ilhaka** dönüşmesi ve **zulüm-katliam** korkusu; Yunanistan **komşuydu ve kalıcı olmak isterdi**.'],
      q: 'Mustafa Kemal’in mitinglerle işgallerin kınanmasını istediği genelge hangisidir?', a: 'Havza Genelgesi (28 Mayıs 1919)',
      h: 'Harbiye 19, Sultanahmet 23, yasak 25, Havza Genelgesi 28, Havza mitingi 30 Mayıs.' },
    { id: '6-sura', e: '👑', t: 'Saltanat Şûrası (26 Mayıs 1919)', p: 10,
      s: ['Savaş-barış gibi konularda padişahın da katıldığı **danışma** toplantısıdır; **anayasal değil**, kararları **bağlayıcı değil**.',
          'Milli Mücadele’de **iki kez** toplandı: **26 Mayıs 1919** (İzmir’in işgali) ve **22 Temmuz 1920** (Sevr).',
          'İkisinde de padişah **Vahdettin**, sadrazam **Damat Ferit**; Meclis kapalıydı.',
          'Gündem: İzmir **işgal mi ilhak mı**, **Amerikan mandası**, **İngiliz himayesi**, **Ermeni sorunu**.',
          'Kararlar: **1)** Bir **milli şûra** kurulmalı, hükümet **millet iradesine** dayanmalı. **2)** Türk hakları Paris’te etkin savunulmalı.'],
      q: 'Saltanat Şûrası’nın kararları neden bağlayıcı değildir?', a: 'Anayasal bir kurum olmadığı, danışma kurulu niteliğinde olduğu için',
      h: 'Şûra = danışma. İki şûra: İzmir (1919) ve Sevr (1920). 4 gündem, 2 karar.' },
    { id: '6-tepki', e: '✊', t: 'Türk milletinin iki yoldan tepkisi', p: 10,
      s: ['Padişah ve hükümet duruma hâkim olamayınca millet **iki alanda** harekete geçti:',
          '**Siyasi**: Müdafaa-i Hukuk hareketi ve **kongreler**.',
          '**Askeri**: **Kuva-yı Milliye**’nin oluşturulması.'],
      x: ['**Siyasi** yol → cemiyet kur, **kongre** topla',
          '**Askeri** yol → silahlan, **Kuva-yı Milliye** ol'],
      q: 'İşgallere karşı askeri alandaki tepki hangisidir?', a: 'Kuva-yı Milliye’nin oluşturulması',
      h: 'Kalemle Müdafaa-i Hukuk, silahla Kuva-yı Milliye.' },
    { id: '6-rumlar', e: '⛪', t: 'Rumların faaliyetleri', p: 11,
      s: ['Rumların örgütlenmesinde **din adamları** ve **Patrikhane** rol oynadı.',
          '**Mavri Mira Cemiyeti** doğrudan **Venizelos**’tan emir aldı, Rumları silahlandırdı.',
          '**Yunan Kızılhaç**’ı ilaç yardımı maskesiyle **silah ve cephane** gönderdi.',
          'Venizelos’un temsilcileri Patrikhanede **Rum Mahkemesi** kurup Rumlara Türk mahkemelerine gitmemeyi, **vergi vermemeyi** söyledi.',
          '**Pontus Cemiyeti**’nin amacı **Rize’den İstanbul Boğazı’na** kadar bir Pontus devleti kurmaktı.'],
      q: 'Rumları silahlandıran ve Venizelos’tan doğrudan emir alan cemiyet hangisidir?', a: 'Mavri Mira Cemiyeti',
      h: 'Mavri Mira = Venizelos’un eli. Pontus = Rize’den Boğaz’a.' },
    { id: '6-ermeniler', e: '🔔', t: 'Ermeni komiteleri', p: 12,
      s: ['Patrik **Zaven Efendi**, Mavri Mira ile birlikte çalıştı.',
          '**Hınçak** (anlamı **Çan sesi**): **1887**’de kuruldu; Doğu Anadolu’yu merkezi **Erivan** olan Ermenistan’a katmak istedi.',
          '**Taşnak** (anlamı **Hançer**): Rusların **Tiflis**’te kurduğu ihtilalci komite.',
          'İkisi birleşip **Taşnak-Sutyun** oldu; hedef Hazar’dan Antalya’ya **Birleşik Ermenistan**.',
          'Zaven Efendi **Şubat 1919**’da: “Büyük Ermenistan’ın başkenti **Erzurum** olacaktır.”'],
      x: ['**Hınçak** → **çan** sesi → 1887',
          '**Taşnak** → **hançer** → Tiflis'],
      q: '“Hınçak” kelimesinin anlamı nedir?', a: 'Çan sesi',
      h: 'Hınçak çan çalar, Taşnak hançer saplar.' },
    { id: '6-musevi', e: '✡️', t: 'Museviler', p: 12,
      s: ['Yahudiler **Filistin**’in kendilerine verileceğine güvendikleri için Türkiye’den **toprak istemedi**.',
          'Ticaret, din ve kültür imtiyazlarını korumak için **“Makabi”** adlı cemiyeti kurdular.'],
      q: 'Musevilerin kurduğu cemiyet hangisidir?', a: 'Makabi',
      h: 'Museviler toprak istemedi; Makabi ile haklarını korudu.' },
    { id: '6-milli1', e: '🛡️', t: 'Milli cemiyetler (1): Trakya ve Kars', p: 13,
      s: ['**Trakya-Paşaeli Müdafaa-i Hukuk**: **Aralık 1918**, destek: I. Kolordu Komutanı **Cafer Tayyar**. **9-13 Mayıs 1920 Edirne Kongresi**. Trakya işgal edilince (Temmuz 1920) dağıldı.',
          '**Kars Milli İslam Şûrası**: **Kasım 1918**, destek: 9. Ordu Komutanı **Yakup Şevki Paşa**.',
          'Kars’ta **17 Ocak 1919** büyük kongresinde **Cenub-i Garbi Kafkas Hükümeti** kuruldu.',
          '**13 Nisan 1919**’da İngilizler meclisi basıp hükümeti dağıttı; önemli kişiler **Malta**’ya sürüldü, yönetim **Ermenilere** verildi.'],
      x: ['Cenub-i Garbi = **Güney Batı**. Yani: Güneybatı Kafkas Geçici Milli Hükümeti'],
      q: 'Cenub-i Garbi Kafkas Hükümeti’ni kuran cemiyet hangisidir?', a: 'Kars Milli İslam Şûrası',
      h: 'Kars = hükümet kurdu, İngilizler dağıttı. Trakya = Cafer Tayyar + Edirne Kongresi.' },
    { id: '6-milli2', e: '🛡️', t: 'Milli cemiyetler (2): Doğu, Trabzon, İzmir', p: 13,
      s: ['**Doğu Vilayetleri Müdafaa-i Hukuk**: **Aralık 1918**, **İstanbul**’da kuruldu; amaç **altı vilayetin** Ermenilere verilmesini önlemek. **10 Mart 1919** Erzurum şubesi. Destek: **Kazım Karabekir**.',
          '**Trabzon Muhafaza-i Hukuk**: **Şubat 1919**; Erzurum’daki cemiyetle **Erzurum Kongresi**’ni yaptı.',
          '**İzmir Müdafaa-i Hukuk-ı Osmaniye**: 1918 sonu; destek: **Nurettin Paşa**; 17 Mart 1919 kongresi.',
          'İzmir cemiyeti **redd-i ilhak** ilkesini yaydı; bölgedeki cemiyetler bu adı isimlerine ekledi. İzmir’in işgali üzerine dağıldı.'],
      q: 'Redd-i ilhak ilkesini ilk benimseyip yayan cemiyet hangisidir?', a: 'İzmir Müdafaa-i Hukuk-ı Osmaniye Cemiyeti',
      h: 'Doğu + Trabzon → Erzurum Kongresi. İzmir → redd-i ilhak.' },
    { id: '6-milli3', e: '👩', t: 'Milli Kongre ve Anadolu Kadınları', p: 14,
      s: ['**Milli Kongre**: **Kasım 1918**, İstanbul, kurucu göz hekimi **Esat Paşa**.',
          'Amacı Türk milletinin haklı sesini **dünyaya duyurmak**; **7 Aralık 1918** beyannamesi, **29 Ocak 1919** büyük kongre.',
          '**Anadolu Kadınları Müdafaa-i Vatan**: **Aralık 1919**, **Sivas**, kurucu Vali Reşit Paşa’nın eşi **Melek Reşit Hanım**.',
          'Mustafa Kemal ile telgrafla haberleşti, milli orduya **maddi destek** verdi, protesto telgrafları çekti.'],
      q: 'Anadolu Kadınları Müdafaa-i Vatan Cemiyeti nerede kuruldu?', a: 'Sivas',
      h: 'Kadınlar = Sivas, Melek Reşit Hanım. Milli Kongre = göz hekimi Esat Paşa.' },
    { id: '6-zararli1', e: '⚠️', t: 'Zararlı cemiyetler: azınlıklar', p: 14,
      s: ['**Etniki Eterya** (“Milli Cemiyet”): **1814**, **Odesa**; Çarlık Rusya destekledi.',
          'Eterya’nın 3 aşaması: **Mora’nın bağımsızlığı** → Yunan yarımadası → **iki kıtada, beş denize açılan** büyük Yunanistan.',
          '**1904**’te **Pontus Cemiyeti**’nin kurulmasını sağladı.',
          '**Pontus Cemiyeti**: Karadeniz kıyısında Pontus devleti; **4 Mart 1919**’dan itibaren “Pontus” gazetesi.',
          '**Mavri Mira** (“**Kara baht**”): **Aralık 1918**, Rum kilisesi etrafında; başkanı Rum **patrik vekili**. Hedef: **İnebolu-Muğla hattının batısı** Yunanistan’a.'],
      x: ['**Etniki Eterya** → milli cemiyet → 1814 Odesa',
          '**Mavri Mira** → kara baht → İnebolu-Muğla batısı'],
      q: '“Kara baht” anlamına gelen cemiyet hangisidir?', a: 'Mavri Mira',
      h: 'Eterya anne (1814), Pontus kızı (1904), Mavri Mira kara baht (1918).' },
    { id: '6-zararli2', e: '🇺🇸', t: 'Zararlı cemiyetler: Müslümanlar', p: 15,
      s: ['**Wilson Prensipleri Cemiyeti**: **4 Aralık 1918**, Vakit gazetesi idarehanesi. Kurucular: **Halide Edip**, Bekir Sami, Kara Vasıf, Yunus Nadi... Amaç: **Amerikan mandası**.',
          'Erzurum ve Sivas Kongrelerine mektup yazıp manda kararı istediler; **olumlu cevap alamadılar**.',
          '**İslam Teali**: **Şubat 1919**, bir grup **medreseli**; kurtuluş **dini esaslara** bağlılıktadır.',
          '**Kürt Teali**: **Mayıs 1919**, İstanbul; Güneydoğuda Kürt devleti.',
          '**İngiliz Muhipleri**: **20 Mayıs 1919**; İngilizler “**kavm-i necip**” (soylu millet); **Hürriyet ve İtilaf** ile bağlantılı.'],
      x: ['**Wilson** Prensipleri → **Amerikan** mandası',
          '**İngiliz** Muhipleri → **İngiliz** himayesi',
          'Muhip = **seven**. İngiliz Muhipleri = İngilizleri **sevenler**'],
      q: 'Amerikan mandasını savunan cemiyet hangisidir?', a: 'Wilson Prensipleri Cemiyeti',
      h: 'Wilson = Amerika. Muhip = seven. Teali = yükselme.' },
    { id: '6-hurriyet', e: '🎭', t: 'Hürriyet ve İtilaf ve Nutuk’taki karar', p: 16,
      s: ['**Hürriyet ve İtilaf Fırkası**: **1911**’de İttihat ve Terakki’ye karşı **muhalefet** partisi.',
          'Mütarekeyle İstanbul’a döndüler; muhalefet **düşmanla işbirliğine** kadar gitti. Milli Mücadele’yi **İttihatçı** bir hareket saydılar.',
          'Atatürk Nutuk’ta üç kurtuluş çaresi saydı: **İngiliz himayesi**, **Amerikan mandası**, **yerel kurtuluş** çareleri.',
          'Kendi kararı: “Hâkimiyet-i milliyeye dayanan, **kayıtsız şartsız bağımsız yeni bir Türk Devleti** kurmak.”'],
      q: 'Atatürk’ün Nutuk’ta açıkladığı kendi kararı nedir?', a: 'Milli egemenliğe dayanan, kayıtsız şartsız bağımsız yeni bir Türk Devleti kurmak',
      h: 'Üç yanlış çare (İngiliz, Amerikan, yerel) + bir doğru: tam bağımsız yeni Türk Devleti.' },
  ],
  timeline: [
    [1918.92, '4 Aralık 1918', 'Wilson Prensipleri Cemiyeti kuruldu'],
    [1919.05, '18 Ocak 1919', 'Paris Barış Konferansı başladı'],
    [1919.08, '30 Ocak 1919', 'Altı bölgenin Osmanlı’dan ayrılması kararı'],
    [1919.17, '3 Mart 1919', 'Damat Ferit sadrazam oldu'],
    [1919.31, '24 Nisan 1919', 'İtalya konferanstan çekildi'],
    [1919.35, '7 Mayıs 1919', 'İzmir’in Yunanlılarca işgaline karar verildi'],
    [1919.37, '15 Mayıs 1919', 'İzmir işgal edildi'],
    [1919.4, '26 Mayıs 1919', 'Saltanat Şûrası toplandı'],
    [1919.41, '28 Mayıs 1919', 'Havza Genelgesi'],
    [1919.49, '28 Haziran 1919', 'Versailles Antlaşması (Almanya)'],
    [1919.69, '10 Eylül 1919', 'Saint Germain Antlaşması (Avusturya)'],
    [1919.91, '27 Kasım 1919', 'Neuilly Antlaşması (Bulgaristan)'],
    [1920.05, '21 Ocak 1920', 'Paris Barış Konferansı sona erdi'],
    [1920.43, '4 Haziran 1920', 'Trianon Antlaşması (Macaristan)'],
  ],
  pairs: [
    ['Versailles', 'Almanya'], ['Saint Germain', 'Avusturya'], ['Neuilly', 'Bulgaristan'], ['Trianon', 'Macaristan'],
    ['Mavri Mira', 'Kara baht'], ['Hınçak', 'Çan sesi'], ['Taşnak', 'Hançer'], ['Makabi', 'Museviler'],
    ['Melek Reşit Hanım', 'Anadolu Kadınları Müdafaa-i Vatan'], ['Esat Paşa', 'Milli Kongre'],
    ['Cafer Tayyar', 'Trakya-Paşaeli'], ['Yakup Şevki Paşa', 'Kars Milli İslam Şûrası'],
  ],
};

export const rows = `
6|4|Paris|Paris Barış Konferansı hangi tarihte başladı?|18 Ocak 1919|30 Ekim 1918|15 Mayıs 1919|28 Haziran 1919|Konferans 18 Ocak 1919’da başladı.
6|8|Paris|Paris Barış Konferansı hangi tarihte tamamlandı?|21 Ocak 1920|18 Ocak 1919|10 Ağustos 1920|24 Temmuz 1923|Bir yıllık faaliyetten sonra 21 Ocak 1920’de bitti.
6|4|Paris|Paris Barış Konferansı’na kaç devletten temsilci katıldı?|32|5|14|52|Konferansa 32 devletten temsilci katıldı.
6|4|Paris|Paris Barış Konferansı için hangisi doğrudur?|Yenilen devletler müzakereye çağrılmadı|Yenilen devletler eşit söz hakkıyla katıldı|Osmanlı Devleti en baştan konsey üyesiydi|Konferans Mondros’tan hemen bir gün sonra açıldı|Mağluplar sadece antlaşmayı imzalamaya çağrıldı.
6|4|Paris|Konferansın başlangıcı için 18 Ocak’ın seçilmesinin sebebi nedir?|Alman İmparatorluğu’nun kuruluş yıldönümüne rövanş olarak denk getirilmesi|Wilson’un doğum günü olması|Mondros’un imzalandığı gün olması|Rusya’da devrimin yıldönümü olması|18 Ocak 1871 Alman İmparatorluğu’nun kuruluş günüdür.
6|4|Paris|Konferansın Mondros’tan uzun süre sonra açılmasının başlıca sebebi nedir?|İtilaf devletlerinin kendi aralarında uzlaşma çabaları ve hazırlıkların uzaması|Osmanlı’nın konferansı reddetmesi|ABD’nin savaşa yeni girmesi|Paris’te salgın çıkması|Yöntem konusunda uzlaşma çabaları süreci uzattı.
6|4|Konsey|Paris Konferansı’nda en önemli konularda söz sahibi olan beş devlet hangi seçenekte doğru verilmiştir?|ABD, İngiltere, Fransa, İtalya, Japonya|ABD, İngiltere, Fransa, Rusya, Japonya|İngiltere, Fransa, Almanya, İtalya, Japonya|ABD, İngiltere, Fransa, İtalya, Yunanistan|Beş büyük: ABD, İngiltere, Fransa, İtalya, Japonya.
6|4|Konsey|Beş devletin başkan veya başbakanları ile dışişleri başkanlarından oluşan kurul hangisidir?|Onlar Konseyi|Beşler Konseyi|Dörtler Konseyi|Üçler Konseyi|5 başkan + 5 dışişleri = Onlar Konseyi.
6|4|Konsey|Sadece beş devletin başkan veya başbakanlarından oluşan kurul hangisidir?|Beşler Konseyi|Onlar Konseyi|Dörtler Konseyi|Üçler Konseyi|Dışişleri başkanları olmadan beş lider: Beşler Konseyi.
6|4|Konsey|Dörtler Konseyi hangi devletin ayrılmasıyla oluştu?|Japonya|İtalya|ABD|Fransa|Avrupa sorunlarına karışmak istemeyen Japonya ayrıldı.
6|4|Konsey|Üçler Konseyi hangi devletin çekilmesiyle oluştu?|İtalya|Japonya|İngiltere|ABD|İtalyanlar çekilince ABD, İngiltere ve Fransa kaldı.
6|4|Konsey|Üçler Konseyi’ni oluşturan devletler hangileridir?|ABD, İngiltere, Fransa|İngiltere, Fransa, İtalya|ABD, İngiltere, Japonya|Fransa, İtalya, Japonya|Üçler: ABD, İngiltere ve Fransa.
6|4|Konsey|İtalya’nın neden yeterince dikkate alınmadığı belirtilir?|Savaşta müttefiklerine beklenen yardımı sağlayamadığı için|Savaşa hiç katılmadığı için|Konferansa geç geldiği için|Osmanlı’yı desteklediği için|İtalya müttefiklerine beklenen yardımı sağlayamamıştı.
6|5|Manda|Paris Konferansı’nın gündemindeki üç önemli mesele hangi seçenekte verilmiştir?|Orta Avrupa Barışı, Manda Meselesi, Türkiye Barışı|Boğazlar, Kapitülasyonlar, Musul|Silahsızlanma, Ticaret, Sömürgeler|Rusya Barışı, Balkanlar, Kafkasya|Üç mesele: Orta Avrupa Barışı, Manda, Türkiye Barışı.
6|5|Manda|Konferansta Osmanlı Devleti’ni en yakından ilgilendiren konu hangisidir?|Manda meselesi|Orta Avrupa Barışı|Silahsızlanma|Alman sömürgeleri|Osmanlı’yı en çok manda meselesi ilgilendiriyordu.
6|5|Manda|Manda yönetimi konusunda en kararlı olan devlet adamı kimdir?|ABD Başkanı Wilson|Lloyd George|Clemenceau|Venizelos|Wilson Milletler Cemiyeti ve manda konusunda kararlıydı.
6|5|Manda|Yenilen devletlerden ayrılacak ülkeler hangi örgüte bağlı manda rejimine konulacaktı?|Milletler Cemiyeti|Birleşmiş Milletler|NATO|Avrupa Konseyi|Kurulması planlanan Milletler Cemiyeti’ne bağlı olacaklardı.
6|5|Manda|30 Ocak 1919 görüşmelerinde Türk İmparatorluğu’ndan tamamen ayrılması kararlaştırılan bölgeler arasında hangisi yoktur?|Trakya|Suriye|Irak|Filistin|Liste: Ermenistan, Suriye, Irak, Kürdistan, Filistin, Arabistan.
6|5|Venizelos|Venizelos isteklerini hangi tarihlerde bildirdi?|3-4 Şubat 1919|18 Ocak 1919|7 Mayıs 1919|17 Haziran 1919|Venizelos 3-4 Şubat 1919’da taleplerini bildirdi.
6|5|Venizelos|Venizelos’un istekleri arasında hangisi yoktur?|Antalya|Bütün Trakya|Kıbrıs|Bozcaada|Antalya İtalya’ya bırakılmak istenen bölgeydi.
6|5|Venizelos|İtalya, Venizelos’un istediği toprakların kendisine hangi antlaşmalarla vaat edildiğini ileri sürdü?|Londra ve Saint-Jean-de-Maurienne|Sykes-Picot ve Londra|Mondros ve Sevr|Versailles ve Trianon|İtalya, Londra ve Saint-Jean-de-Maurienne gizli antlaşmalarına dayandı.
6|5|Venizelos|İngilizler Venizelos’un istekleri karşısında İtalya’yı hangi bölgeyle sınırlandırdı?|Antalya|İzmir|Trakya|Kıbrıs|İngilizler İtalyanları daha çok Antalya bölgesinde sınırlandırdı.
6|5|İzmir kararı|İtalya konferanslardan hangi tarihte bir süre çekildi?|24 Nisan 1919|18 Ocak 1919|15 Mayıs 1919|28 Haziran 1919|İtalya 24 Nisan’da çekildi.
6|5|İzmir kararı|İzmir’in Yunanistan’a verilmesini Üçler Konseyi’nde öneren kimdir?|Lloyd George|Lord Curzon|Wilson|Calthorpe|Lloyd George 5 Mayıs 1919’da bunu önerdi.
6|5|İzmir kararı|Yunanistan’ı desteklemeyen İngiliz kabine üyesi kimdir?|Lord Curzon|Lloyd George|Calthorpe|Townshend|Lloyd George, Lord Curzon’un aksine Yunanistan’ı destekledi.
6|5|İzmir kararı|Yunanistan’ın İzmir’i işgaline hangi tarihte karar verildi?|7 Mayıs 1919|5 Mayıs 1919|15 Mayıs 1919|30 Ekim 1918|7 Mayıs 1919’da karar verildi.
6|5|İzmir kararı|İngilizlerin Batı Anadolu için Yunanistan’ı seçmesi neyi gösterir?|Zayıf ve kendine muhtaç bir devleti tercih eden İngiliz diplomasisinin başarısını|İtalya ile ittifak kurduklarını|Fransa’nın konferansa hâkim olduğunu|ABD’nin Yunanistan’ı yönettiğini|Güçlü İtalya yerine zayıf Yunanistan yeğlendi.
6|5|Talepler|Ermeni delegeler istedikleri bölgelerin kaç yıl büyük devletlerin ortak himayesinde kalmasını istedi?|20 yıl|5 yıl|50 yıl|100 yıl|20 yıl süreyle ortak himaye istediler.
6|5|Talepler|Konferans üyeleri Ermenilerin istekleri için hangi öneriyi yaptı?|Ermenistan’ın bir manda altında bulunmasını|Ermenistan’ın hemen bağımsız olmasını|Bütün isteklerin kabulünü|İsteklerin Osmanlı’ya sorulmasını|İstekler aşırı bulundu, manda önerildi.
6|6|Talepler|Trabzon, Amasya, Sinop gibi illeri Pontus bölgesi olarak tanımlayan kimdir?|Trabzon Metropoliti Hrisantos|Patrik Zaven Efendi|Venizelos|Kokalidis|Hrisantos bu illerin Rum memleketi olmasını istedi.
6|6|Ferit|Osmanlı heyetinin Paris’te dinlenmesi kimin girişimiyle sağlandı?|Şehzade Abdülmecid Efendi|Vahdettin|Mustafa Kemal|Rauf Bey|Şehzade Abdülmecid Efendi’nin girişimleri etkili oldu.
6|6|Ferit|Paris’e giden Osmanlı heyetinin başkanı kimdir?|Damat Ferit Paşa|Tevfik Paşa|Ali Kemal|Rıza Tevfik|Heyete sadrazam Damat Ferit başkanlık etti.
6|6|Ferit|Osmanlı heyetinde olup Paris’e gitmeyen kimdir?|Tevfik Paşa|Damat Ferit Paşa|Ali Kemal|Rıza Tevfik|Tevfik Paşa dışındaki delegeler Paris’e gitti.
6|6|Ferit|Damat Ferit Paşa Paris’te hangi bölgenin Osmanlı sınırları içinde özerk vilayet olarak kalmasını savundu?|Hicaz|Doğu Anadolu|Trakya|İzmir|Kutsal şehirlerin bulunduğu Hicaz’ın kalmasını savundu.
6|6|Ferit|Damat Ferit’in Paris’teki tutumu hangi hareketle çelişiyordu?|Mustafa Kemal liderliğindeki Anadolu hareketi|Hürriyet ve İtilaf Fırkası|Wilson Prensipleri Cemiyeti|İngiliz Muhipleri Cemiyeti|Türk milliyetçiliğine dayanan Anadolu hareketiyle tam çelişkideydi.
6|6|Versay|Paris’te imzalanan ilk barış antlaşması hangisidir?|Versailles|Saint Germain|Neuilly|Trianon|İlk antlaşma Almanya ile Versailles’dır.
6|6|Versay|Versailles Antlaşması hangi tarihte imzalandı?|28 Haziran 1919|10 Eylül 1919|27 Kasım 1919|4 Haziran 1920|Versailles 28 Haziran 1919’da imzalandı.
6|6|Versay|Versailles Antlaşması kaç maddeden oluşur?|440|381|296|364|Versailles 440 maddelik bir antlaşmadır.
6|7|Versay|Versailles Antlaşması ile Alman ordusu kaç kişiyle sınırlandı?|100 bin|30 bin|25 bin|35 bin|Almanya 100 bin kişilik orduyla yetinecekti.
6|7|Versay|Versailles Antlaşması’na göre Almanya’nın hangi ülkeyle birleşmesi yasaklandı?|Avusturya|Macaristan|Bulgaristan|Polonya|Almanya’nın Avusturya ile birleşmesi yasaklandı.
6|6|Versay|Versailles ile Almanya’nın sömürgeleri ne oldu?|Galip devletlerin mandası altına girdi|Almanya’da kaldı|Bağımsız oldu|Osmanlı’ya verildi|Sömürgeler İngiltere, Fransa, Japonya mandasına girdi.
6|7|Antlaşmalar|Avusturya ile imzalanan antlaşma hangisidir?|Saint Germain|Versailles|Neuilly|Trianon|Avusturya ile Saint Germain imzalandı.
6|7|Antlaşmalar|Saint Germain Antlaşması ile Avusturya ordusu kaç kişiye indirildi?|30 bin|100 bin|25 bin|35 bin|Avusturya ordusu 30 bin kişiye indi.
6|7|Antlaşmalar|Saint Germain ile Avusturya’nın nüfusu kaç milyona geriledi?|7 milyon|22 milyon|50 milyon|84 milyon|Nüfus 50 milyondan 7 milyona düştü.
6|7|Antlaşmalar|Bulgaristan ile imzalanan antlaşma hangisidir?|Neuilly|Trianon|Saint Germain|Versailles|Bulgaristan ile Neuilly imzalandı.
6|7|Antlaşmalar|Neuilly Antlaşması hangi tarihte imzalandı?|27 Kasım 1919|10 Eylül 1919|28 Haziran 1919|4 Haziran 1920|Neuilly 27 Kasım 1919’da imzalandı.
6|7|Antlaşmalar|Neuilly Antlaşması’nın Bulgaristan için en önemli sonucu hangisidir?|Ege ile bağının kalmaması|Avusturya ile birleşmesi|Ordusunun 100 bine çıkması|Romanya’dan toprak alması|Batı Trakya Yunanistan’a geçince Ege bağı koptu.
6|7|Antlaşmalar|Neuilly ile Bulgar ordusu kaç kişiye indirildi?|25 bin|30 bin|35 bin|100 bin|Bulgar ordusu 25 bine indi.
6|7|Antlaşmalar|Macaristan ile imzalanan antlaşma hangisidir?|Trianon|Neuilly|Saint Germain|Sevr|Macaristan ile Trianon imzalandı.
6|7|Antlaşmalar|Trianon Antlaşması neden geç kalmıştır?|Mütarekeden sonra Macaristan’da çıkan ayaklanma nedeniyle|Macaristan savaşa devam ettiği için|ABD itiraz ettiği için|Konferans dağıldığı için|Ülkedeki ayaklanma antlaşmayı geciktirdi.
6|7|Antlaşmalar|Trianon Antlaşması ile Macar ordusu kaç kişiye indirildi?|35 bin|25 bin|30 bin|100 bin|Macar ordusu 35 bine indi.
6|7|Antlaşmalar|Paris antlaşmalarının hepsinde ortak olan hüküm hangisidir?|Mecburi askerliğin kaldırılması|Ordunun 100 bine çıkarılması|Almanya ile birleşme izni|Tazminattan muaf tutulma|Hepsinde mecburi askerlik kaldırıldı.
6|8|Trianon|Macarların Trianon travması tarihte hangi yenilgiyle karşılaştırılır?|1526 Mohaç Savaşı|1683 Viyana Kuşatması|1071 Malazgirt|1878 Berlin|Trianon travması Mohaç’la karşılaştırılabilir.
6|8|Trianon|Paris Konferansı kararlarını hiç uygulatmayan ve bağımsızlığını millet-ordu gücüyle alan ülke hangisidir?|Mustafa Kemal liderliğindeki Türkiye|Almanya|Bulgaristan|Macaristan|Bunu yalnızca Türkiye başarabildi.
6|8|Trianon|Paris antlaşmalarının ağır şartları neye sebep olacaktır?|Yeni bir dünya savaşına|Kalıcı barışa|Milletler Cemiyeti’nin güçlenmesine|Osmanlı’nın yeniden büyümesine|Ağır şartlar II. Dünya Savaşı’na zemin hazırladı.
6|8|İzmir|Ahmet Tevfik Paşa’nın istifasından sonra kim sadrazam oldu?|Damat Ferit Paşa|Ali Rıza Paşa|Ahmet İzzet Paşa|Salih Paşa|3 Mart 1919’da Damat Ferit sadrazam oldu.
6|8|İzmir|St. Jean de Maurienne Anlaşması’na göre İzmir kime bırakılmıştı?|İtalya|Yunanistan|İngiltere|Fransa|İzmir ve çevresi İtalyanlara bırakılmıştı.
6|8|İzmir|İzmir’in Yunanlılarca işgal edileceğini 23 Ocak 1919’da yazan gazete hangisidir?|Anadolu|Vakit|Pontus|İrade-i Milliye|Anadolu gazetesi bu haberi yazdı.
6|8|İzmir|İzmir’deki işgal söylentilerini İstanbul’a soran kimdir?|17. Kolordu Komutanı Nurettin Paşa|Ali Nadir Paşa|Kambur İzzet Bey|Cafer Tayyar|Nurettin Paşa durumu İstanbul’a bildirdi.
6|8|İzmir|İstanbul hükümeti İzmir’deki işgal söylentilerine nasıl cevap verdi?|Söylentilerin asılsız olduğunu, Türkleri bölgeden çıkarmak için uydurulduğunu söyledi|İşgali onayladı|Askerin savaşmasını emretti|Halkı göçe çağırdı|Cevap: söylentilerin esası yoktur.
6|8|İzmir|Nurettin Paşa’nın yerine 17. Kolordu Komutanlığına kim atandı?|Ali Nadir Paşa|Kambur İzzet Bey|Kazım Karabekir|Yakup Şevki Paşa|Ali Nadir Paşa atandı; valiliğe Kambur İzzet geldi.
6|9|İzmir|İtalya’nın St. Jean de Maurienne’e dayanan itirazı hangi gerekçeyle reddedildi?|Anlaşmayı Çarlık Rusya imzalamadığı için|Anlaşma gizli olduğu için|ABD imzalamadığı için|Anlaşmanın süresi dolduğu için|Bir müttefik (Çarlık Rusya) imzalamamıştı.
6|9|İzmir|İtalya’nın işgal ettiği yerler arasında hangisi yoktur?|İzmir|Fethiye|Marmaris|Bodrum|İtalya Fethiye, Marmaris, Bodrum ve Kuşadası’nı işgal etti.
6|9|İki nota|İzmir’in işgali için İzmir’e gelip hazırlıkları denetleyen İngiliz yetkili kimdir?|Amiral Calthorpe|Lloyd George|General Townshend|Lord Curzon|Calthorpe 12 Mayıs’ta İzmir’e geldi.
6|9|İki nota|14 Mayıs sabahı verilen ilk notada ne bildirildi?|Şehrin değil, koruma sistemlerinin İtilaf birliklerince işgal edileceği|Şehrin Yunanlılarca işgal edileceği|Osmanlı ordusunun terhis edileceği|Mebuslar Meclisi’nin kapatılacağı|İlk notada sadece koruma sistemleri söz konusuydu.
6|9|İki nota|14 Mayıs akşamı verilen ikinci notada ne bildirildi?|İzmir şehrinin 15 Mayıs sabahından itibaren Yunanlılarca işgal edileceği|Tabyaların İngilizlerce alınacağı|Saltanat Şûrası’nın toplanacağı|İtalyanların Antalya’ya çıkacağı|İkinci nota hükümette şok etkisi yarattı.
6|9|İki nota|İzmir’in işgali için hangisi doğrudur?|Mondros’a ve devletler hukukuna aykırı, hileli iki aşamalı bir planla yapıldı|Mondros’un 7. maddesine tamamen uygundu|Osmanlı hükümetinin isteğiyle yapıldı|İtalyan askerleriyle yapıldı|İşgal hileli ve aldatmacalı bir planla gerçekleşti.
6|9|İşgal|İzmir’in işgalinden önce halkın toplanıp redd-i ilhak kararı aldığı yer neresidir?|Bahri Baba Parkı|Sultanahmet Meydanı|Harbiye|Mantika Palas|Halk Bahri Baba Parkı’nda toplandı.
6|9|İşgal|İzmir’e Yunan kuvvetleri hangi tarihte çıkarıldı?|15 Mayıs 1919|7 Mayıs 1919|19 Mayıs 1919|9 Eylül 1922|15 Mayıs 1919 sabahı işgal edildi.
6|9|Miting|İzmir’in işgalinden sonra İstanbul’da yapılan mitingler hangileridir?|Harbiye ve Sultanahmet|Havza ve Amasya|Erzurum ve Sivas|Bahri Baba ve Kordon|19 Mayıs Harbiye, 23 Mayıs Sultanahmet mitingleri yapıldı.
6|9|Miting|Hükümet mitingleri hangi tarihte yasakladı?|25 Mayıs 1919|19 Mayıs 1919|30 Mayıs 1919|15 Mayıs 1919|Hükümet 25 Mayıs’ta mitingleri yasakladı.
6|9|Miting|Mustafa Kemal’in işgallerin mitinglerle kınanmasını istediği genelge hangisidir?|Havza Genelgesi|Amasya Genelgesi|Erzurum Genelgesi|Sivas Genelgesi|28 Mayıs 1919 Havza Genelgesi.
6|9|Miting|Havza mitingi hangi tarihte yapıldı?|30 Mayıs 1919|19 Mayıs 1919|23 Mayıs 1919|28 Mayıs 1919|Mustafa Kemal 30 Mayıs’ta Havza mitingini düzenletti.
6|9|Miting|Türk halkının İzmir’in işgaline büyük tepki göstermesinin sebeplerinden biri hangisidir?|Yunanistan’ın komşu olup kalıcı olmak istemesi|Yunanistan’ın uzak bir ülke olması|İşgalin geçici olacağının bilinmesi|İtalya’nın şehri koruması|Diğerleri çekilip giderdi ama Yunanistan kalıcı olmak isterdi.
6|10|Şûra|Saltanat Şûrası nedir?|Önemli konularda padişahın da katıldığı danışma toplantısı|Anayasal bir yasama meclisi|Askeri bir mahkeme|Bir milli cemiyet|Bilgi ve ehliyet sahiplerinin görüşüne başvurulan toplantıdır.
6|10|Şûra|Milli Mücadele yıllarında ilk Saltanat Şûrası hangi tarihte toplandı?|26 Mayıs 1919|22 Temmuz 1920|15 Mayıs 1919|18 Ocak 1919|İlki İzmir’in işgali üzerine 26 Mayıs 1919’da toplandı.
6|10|Şûra|İkinci Saltanat Şûrası hangi konuyla ilgili toplandı?|Sevr Antlaşması süreci|İzmir’in işgali|Mondros Mütarekesi|Paris Konferansı’nın açılışı|22 Temmuz 1920 şûrası Sevr ile ilgiliydi.
6|10|Şûra|Saltanat Şûrası’nın kararları neden bağlayıcı değildir?|Anayasal bir kurum olmadığı için|Padişah katılmadığı için|Gizli yapıldığı için|Yabancılar katıldığı için|Anayasal olmadığından bağlayıcı karar alamazdı.
6|10|Şûra|İlk Saltanat Şûrası’nın gündeminde hangisi yoktur?|Hilafetin kaldırılması|Amerikan mandası|İngiliz himayesi|Ermeni sorunu|Gündem: İzmir, Amerikan mandası, İngiliz himayesi, Ermeni sorunu.
6|10|Şûra|Saltanat Şûrası’nda alınan kararlardan biri hangisidir?|Bir milli şûra kurulmalı, hükümet millet iradesine dayanmalıdır|Ordu hemen terhis edilmelidir|Amerikan mandası kabul edilmelidir|Mustafa Kemal geri çağrılmalıdır|İki karar: milli şûra ve Paris’te hakların savunulması.
6|10|Şûra|Saltanat Şûrası nerede toplandı?|Yıldız Sarayı|Dolmabahçe Sarayı|Topkapı Sarayı|Babıali|Toplantı Yıldız Sarayı’nda saat 15.00’te açıldı.
6|10|Tepki|Türk milletinin işgallere karşı siyasi alandaki tepkisi hangisidir?|Müdafaa-i Hukuk hareketi ve kongreler|Kuva-yı Milliye|Saltanat Şûrası|Mebuslar Meclisi|Siyasi alanda Müdafaa-i Hukuk ve kongreler vardı.
6|10|Tepki|Türk milletinin işgallere karşı askeri alandaki tepkisi hangisidir?|Kuva-yı Milliye’nin oluşturulması|Müdafaa-i Hukuk cemiyetleri|Saltanat Şûrası|Paris’e heyet gönderilmesi|Askeri alanda Kuva-yı Milliye oluşturuldu.
6|11|Rumlar|Venizelos’tan doğrudan direktif alıp Rumları silahlandıran cemiyet hangisidir?|Mavri Mira|Makabi|Hınçak|Milli Kongre|Mavri Mira Venizelos’tan direktif alıyordu.
6|11|Rumlar|İlaç yardımı maskesi altında silah ve cephane gönderen kuruluş hangisidir?|Yunan Kızılhaç’ı|Patrikhane|Pontus Cemiyeti|Makabi|Yunan Kızılhaç’ı silah ve cephane gönderiyordu.
6|11|Rumlar|Venizelos’un temsilcilerinin Patrikhanede kurdukları Rum Mahkemesi’nin kararları arasında hangisi yoktur?|Rumların Türk ordusuna katılması|Rumların Türk mahkemelerine gitmemesi|Türklere vergi verilmemesi|Cezaevlerindeki Rumların serbest bırakılması|Rumların Türk ordusuna katılması kararlar arasında yoktur.
6|11|Rumlar|Pontus Cemiyeti’nin amacı nedir?|Rize’den İstanbul Boğazı’na kadar bir Pontus devleti kurmak|İzmir’i Yunanistan’a katmak|Trakya’yı savunmak|Filistin’i almak|Kuzey Anadolu’da Pontus devleti kurmak istiyordu.
6|11|Rumlar|Beyoğlu’ndaki Yunan Kulübünde demeç veren Yunan amirali kimdir?|Kokalidis|Hrisantos|Venizelos|Calthorpe|18 Kasım 1918’de Amiral Kokalidis demeç verdi.
6|12|Ermeniler|Hınçak cemiyetinin adının anlamı nedir?|Çan sesi|Hançer|Kara baht|Milli cemiyet|Hınçak “çan sesi” demektir.
6|12|Ermeniler|Taşnak cemiyetinin adının anlamı nedir?|Hançer|Çan sesi|Kara baht|Soylu millet|Taşnak “hançer” demektir.
6|12|Ermeniler|Hınçak cemiyeti hangi yıl kuruldu?|1887|1814|1904|1911|Hınçak 1887’de kuruldu.
6|12|Ermeniler|Taşnak komitesini kim, nerede kurdu?|Ruslar, Tiflis’te|İngilizler, Londra’da|Fransızlar, Paris’te|Ermeniler, Erivan’da|Ruslar Tiflis’te Taşnak komitesini kurdu.
6|12|Ermeniler|Hınçak ve Taşnak’ın birleşmesiyle oluşan yapı hangisidir?|Taşnak-Sutyun|Mavri Mira|Etniki Eterya|Makabi|İkisi Taşnak-Sutyun adıyla birleşti.
6|12|Ermeniler|“Büyük Ermenistan’ın başkenti Erzurum olacaktır.” diyen kimdir?|Patrik Zaven Efendi|Hrisantos|Venizelos|Kokalidis|Zaven Efendi Şubat 1919’da bu beyanatı verdi.
6|12|Musevi|Musevilerin Türkiye’den toprak istememelerinin sebebi nedir?|Filistin’in kendilerine verileceğine güvenmeleri|Osmanlı’yı desteklemeleri|Sayılarının az olması|Avrupa’ya göç etmeleri|Filistin’e güvendikleri için toprak istemediler.
6|12|Musevi|Musevilerin imtiyazlarını korumak için kurdukları cemiyet hangisidir?|Makabi|Hınçak|Mavri Mira|Pontus|Musevilerin cemiyeti Makabi’dir.
6|13|Milli cemiyet|Trakya-Paşaeli Müdafaa-i Hukuk Cemiyeti’ni destekleyen komutan kimdir?|Cafer Tayyar Bey|Kazım Karabekir|Nurettin Paşa|Yakup Şevki Paşa|I. Kolordu Komutanı Cafer Tayyar destekledi.
6|13|Milli cemiyet|Trakya-Paşaeli Cemiyeti’nin topladığı kongre hangisidir?|Edirne Kongresi|Erzurum Kongresi|Sivas Kongresi|Balıkesir Kongresi|9-13 Mayıs 1920’de Edirne Kongresi toplandı.
6|13|Milli cemiyet|Kars Milli İslam Şûrası’nı destekleyen komutan kimdir?|Yakup Şevki Paşa|Cafer Tayyar Bey|Kazım Karabekir|Ali Fuat Paşa|9. Ordu Komutanı Yakup Şevki Paşa destekledi.
6|13|Milli cemiyet|Kars’ta kurulan geçici milli hükümetin adı nedir?|Cenub-i Garbi Kafkas Hükümeti|Pontus Hükümeti|Heyet-i Temsiliye|Milli Kongre|17 Ocak 1919 kongresinde bu hükümet kurulmasına karar verildi.
6|13|Milli cemiyet|Cenub-i Garbi Kafkas Hükümeti’nin sonu nasıl oldu?|İngilizler meclisi basıp hükümeti dağıttı|Kendiliğinden feshedildi|TBMM’ye katıldı|Ruslar tarafından tanındı|13 Nisan 1919’da İngilizler baskınla dağıttı.
6|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti nerede kuruldu?|İstanbul|Erzurum|Trabzon|Kars|Aralık 1918’de İstanbul’da kuruldu.
6|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti’nin amacı nedir?|Altı vilayetin işgalini ve Ermenilere bırakılmasını önlemek|Trakya’yı savunmak|Amerikan mandasını sağlamak|İzmir’i korumak|Altı vilayetin Ermenilere verilmesini önlemek istedi.
6|13|Milli cemiyet|Doğu Vilayetleri Müdafaa-i Hukuk Cemiyeti’ni destekleyen komutan kimdir?|Kazım Karabekir Paşa|Cafer Tayyar Bey|Nurettin Paşa|Ali Nadir Paşa|15. Kolordu Komutanı Kazım Karabekir destekledi.
6|14|Milli cemiyet|Erzurum Kongresi’ni hangi iki cemiyet birlikte yaptı?|Doğu Vilayetleri Müdafaa-i Hukuk ve Trabzon Muhafaza-i Hukuk|Trakya-Paşaeli ve Milli Kongre|İzmir Müdafaa-i Hukuk ve Kars İslam Şûrası|Wilson Prensipleri ve İslam Teali|Erzurum’daki cemiyet ile Trabzon cemiyeti birlikte yaptı.
6|14|Milli cemiyet|Redd-i ilhak ilkesini yayan cemiyet hangisidir?|İzmir Müdafaa-i Hukuk-ı Osmaniye|Milli Kongre|Trakya-Paşaeli|Kars Milli İslam Şûrası|Bu ilke İzmir cemiyetinden her yere yayıldı.
6|14|Milli cemiyet|Milli Kongre Cemiyeti’ni kuran kimdir?|Göz hekimi Esat Paşa|Melek Reşit Hanım|Halide Edip|Cafer Tayyar|Kasım 1918’de İstanbul’da Esat Paşa kurdu.
6|14|Milli cemiyet|Milli Kongre Cemiyeti’nin amacı nedir?|Türk milletinin haklı sesini dünyaya duyurmak|Amerikan mandasını sağlamak|Pontus devleti kurmak|Trakya’yı Yunanistan’a katmak|Bütün cemiyetlerin ortak kongresini yapıp sesi duyurmaktı.
6|14|Milli cemiyet|Anadolu Kadınları Müdafaa-i Vatan Cemiyeti’ni kuran kimdir?|Melek Reşit Hanım|Halide Edip|Nene Hatun|Kara Fatma|Vali Reşit Paşa’nın eşi Melek Reşit Hanım kurdu.
6|14|Milli cemiyet|Anadolu Kadınları Müdafaa-i Vatan Cemiyeti nerede ve ne zaman kuruldu?|Sivas, Aralık 1919|İstanbul, Kasım 1918|İzmir, Mayıs 1919|Erzurum, Mart 1919|Aralık 1919’da Sivas’ta kuruldu.
6|14|Zararlı|“Milli Cemiyet” anlamına gelen ve 1814’te Odesa’da kurulan cemiyet hangisidir?|Etniki Eterya|Mavri Mira|Pontus|Taşnak|Etniki Eterya 1814’te Odesa’da kuruldu.
6|14|Zararlı|Etniki Eterya’yı destekleyen devlet hangisidir?|Çarlık Rusya|İngiltere|Fransa|ABD|Cemiyet Çarlık Rusya’sı tarafından destekleniyordu.
6|14|Zararlı|Etniki Eterya’nın planının ilk aşaması hangisidir?|Mora’nın bağımsızlığı|İstanbul’un alınması|Pontus devleti|İzmir’in işgali|Planın ilk aşaması Mora’nın bağımsızlığıydı.
6|14|Zararlı|Etniki Eterya 1904’te hangi cemiyetin kurulmasını sağladı?|Pontus Cemiyeti|Mavri Mira|Hınçak|Makabi|1904’te Pontus Cemiyeti’ni kurdurdu.
6|15|Zararlı|“Kara baht” anlamına gelen cemiyet hangisidir?|Mavri Mira|Etniki Eterya|Taşnak|Hınçak|Mavri Mira “kara baht” demektir.
6|15|Zararlı|Mavri Mira’nın başkanlığını kim yapıyordu?|Rum patrik vekili|Venizelos|Hrisantos|Zaven Efendi|Başkanlığı Rum patrik vekili yapıyordu.
6|15|Zararlı|Mavri Mira hangi hattın batısının Yunanistan’a katılmasını amaçlıyordu?|İnebolu-Muğla|Rize-Hatay|Samsun-Antalya|Trabzon-Adana|İnebolu-Muğla hattının batısı hedeflendi.
6|15|Zararlı|Pontus Cemiyeti İstanbul’da hangi tarihten itibaren gazete çıkardı?|4 Mart 1919|18 Ocak 1919|15 Mayıs 1919|4 Aralık 1918|4 Mart 1919’dan itibaren Pontus gazetesi çıktı.
6|15|Zararlı|Wilson Prensipleri Cemiyeti’nin amacı nedir?|ABD’ye dayanarak Osmanlı’nın kurtuluşunu sağlamak|İngiliz himayesini sağlamak|Dini esaslara dönmek|Kürt devleti kurmak|Amerikan mandası istiyorlardı.
6|15|Zararlı|Wilson Prensipleri Cemiyeti nerede kuruldu?|Vakit gazetesinin idarehanesinde|Yıldız Sarayı’nda|Patrikhanede|Bahri Baba Parkı’nda|4 Aralık 1918’de Vakit gazetesi idarehanesinde kuruldu.
6|15|Zararlı|Wilson Prensipleri Cemiyeti’nin kurucuları arasında hangisi yoktur?|Melek Reşit Hanım|Halide Edip|Yunus Nadi|Kara Vasıf|Melek Reşit Hanım Anadolu Kadınları cemiyetini kurdu.
6|15|Zararlı|Wilson Prensipleri Cemiyeti mensupları hangi kongrelere mektup yazdı?|Erzurum ve Sivas|Edirne ve Balıkesir|Havza ve Amasya|Paris ve Londra|Erzurum ve Sivas Kongrelerine Amerikan mandası için yazdılar.
6|15|Zararlı|Bir grup medreseli tarafından kurulan cemiyet hangisidir?|İslam Teali|Kürt Teali|Wilson Prensipleri|İngiliz Muhipleri|İslam Teali Şubat 1919’da medreselilerce kuruldu.
6|15|Zararlı|Güneydoğuda bir Kürt devleti kurmayı amaçlayan cemiyet hangisidir?|Kürt Teali|İslam Teali|İngiliz Muhipleri|Milli Kongre|Kürt Teali Mayıs 1919’da kuruldu.
6|16|Zararlı|İngilizleri “kavm-i necip” (soylu millet) sayan cemiyet hangisidir?|İngiliz Muhipleri|Wilson Prensipleri|İslam Teali|Hürriyet ve İtilaf|İngiliz Muhipleri 20 Mayıs 1919’da kuruldu.
6|16|Zararlı|İngiliz Muhipleri Cemiyeti hangi partiyle bağlantılıydı?|Hürriyet ve İtilaf Fırkası|İttihat ve Terakki|Cumhuriyet Halk Fırkası|Terakkiperver Fırka|Hürriyet ve İtilaf ile bağlantılı olduğu bilinmektedir.
6|16|Zararlı|Hürriyet ve İtilaf Fırkası hangi yıl kuruldu?|1911|1889|1918|1923|1911’de İttihat ve Terakki’ye karşı kuruldu.
6|16|Zararlı|Hürriyet ve İtilafçılar Milli Mücadele’yi nasıl görüyordu?|İttihatçı bir hareket olarak|Milli bir kurtuluş olarak|Padişahın hareketi olarak|Amerikan projesi olarak|Milli Mücadele’yi İttihatçı bir hareket saydılar.
6|16|Nutuk|Atatürk’ün Nutuk’ta saydığı kurtuluş çareleri arasında hangisi yoktur?|Rus himayesi|İngiliz himayesi|Amerikan mandası|Yerel kurtuluş çareleri|Üç çare: İngiliz himayesi, Amerikan mandası, yerel çareler.
6|16|Nutuk|Atatürk’ün Nutuk’ta açıkladığı kendi kararı hangisidir?|Milli egemenliğe dayanan, kayıtsız şartsız bağımsız yeni bir Türk Devleti kurmak|Amerikan mandasını kabul etmek|İngiliz himayesine girmek|Osmanlı’yı eski haliyle korumak|Karar: bağımsız yeni bir Türk Devleti kurmak.
`;
