// Ünite 14 · Gazetecilikte Ahlak ve Etik. Kaynak: temel-gazetecilik/pdf/unite14.pdf ("p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Gazetecilikte Ahlak ve Etik',
  short: 'Meslek ahlakı, sorumluluk ve doğru davranış kuralları',
  color: '#7A5C2E',
  e: '⚖️',
  cards: [
    { id: '14-ahlak', e: '⚖️', t: 'Ahlak ve etik', p: 3,
      s: ['Gazetecinin görevi araştırarak **gerçek verileri** kurgulamaktır.',
          '**Johannes Gross**’a göre gazetecilik etiği bir **hizmet etiğidir**.',
          '“Ahlak” Arapça “**hulk**” kelimesinin **çoğuludur**.',
          'Ahlak doğru ve yanlış, **iyi ve kötü** ile ilgilidir.',
          '**Etik**, ahlakı konu edinen felsefe dalıdır.'],
      q: '“Ahlak” kelimesi hangi kelimenin çoğuludur?', a: 'Arapça “hulk” kelimesinin',
      h: 'Hulk tekil, ahlak çoğul.' },
    { id: '14-meslek', e: '🩺', t: 'Meslek ahlakı', p: 3,
      s: ['Meslek ahlak ilkeleri üyelere **rehberlik eder** ama **bağlayıcı değildir**.',
          'Bazı meslek kuralları **yazılı değildir**, yılların deneyimiyle oluşur.',
          'En eski ve ünlü meslek ilkesi doktorların **Hipokrat Yeminidir**.',
          '**Hipokrates** M.Ö. **460-377** yılları arasında yaşadı.',
          'Hipokrates **geleneksel tıbbın babası** sayılır.'],
      q: 'Meslek ahlak ilkelerinin en eskisi ve en ünlüsü hangisidir?', a: 'Hipokrat Yemini',
      h: 'Doktorun yemini, ilk meslek ahlakı.' },
    { id: '14-yazili', e: '📰', t: 'Yazılı iletişimin ahlak kuralları', p: 3,
      s: ['Gazetecilik Batı’da **19. yüzyıl sonu** ile 20. yüzyıl başında önemli meslek oldu.',
          'Bazı ülkelerde kuralları **birlikler ve sendikalar** belirler.',
          'Bazı ülkelerde kurallar **siyasal iktidar** tarafından zorunlu kılınır.',
          'Basın ahlakının ilk maddesi **doğruluk ve dürüstlüktür**.'],
      x: ['1. bölüm, bilginin içeriği: olaylara saygı, çarpıtmamak, yanlışı tekzip', '2. bölüm, çalışma yöntemi: vefa, kişilere saygı, gizlilik', '3. bölüm, güç ilişkileri: bağımsızlık, haber ile reklamı ayırmak'],
      q: 'Basın meslek ahlak kurallarının ilk maddesi nedir?', a: 'Doğruluk ve dürüstlük',
      h: 'İçerik, yöntem, güç.' },
    { id: '14-neden', e: '🗳️', t: 'Neden ahlaklı medya?', p: 4,
      s: ['Ayna, objektif ve tarafsız olmak gibi düşüncelerin **efsane** olduğu görüldü.',
          'Gazetecilikte **sorumluluk ve ahlak** eşanlamlı sayılır.',
          'Ahlaklı medya kamuoyunun **özgürce oluşmasına** katkı yapar.',
          'Demokrasinin yılda bir **sandığa gitmeye** indirgenmesini önler.'],
      q: 'Ahlaklı medya neye katkıda bulunur?', a: 'Kamuoyunun özgürce oluşmasına',
      h: 'Ahlaklı medya kamuoyunu yönetmez, özgür bırakır.' },
    { id: '14-sorumluluk', e: '🤝', t: 'Gazetecinin sorumluluğu', p: 4,
      s: ['Gazeteci meslek özellikleri nedeniyle **tüm topluma** karşı sorumludur.',
          'Bu sorumluluğa karşılık gazetecinin bazı **hakları** da vardır.',
          'Gazetecinin özgürlüğünü koruması için **ahlaksal değerler** gerekir.',
          'Ahlak ve sorumluluk olmazsa **özgürlük anlam taşımaz**.',
          'Baskıcı rejimde ahlak yasası **gazeteciyi**, liberal rejimde **halkı** korur.'],
      q: 'Gazeteci meslek özellikleri nedeniyle kime karşı sorumludur?', a: 'Tüm topluma',
      h: 'Özgürlük ahlakla anlam kazanır.' },
    { id: '14-yarar', e: '👥', t: 'Ahlak yasasından yararlananlar', p: 4,
      s: ['Ahlak yasalarından **üç** kesim doğrudan yararlanır.',
          'Birincisi **okuyuculardır**. Doğru haber onları yönlendirilmekten korur.',
          'İkincisi gazeteciye **bilgi veren** kişilerdir.',
          'Üçüncüsü **haberin konusu** olan kişilerdir.'],
      x: ['Örnek: Bilgi verenin adı açıklanmaz.', 'Örnek: Haberin konusu olan kişinin özel hayatına girilmez.'],
      q: 'Ahlak yasalarından doğrudan yararlanan ilk kesim kimdir?', a: 'Okuyucular',
      h: 'Okur, kaynak, haberdeki kişi.' },
    { id: '14-tarih', e: '🕰️', t: 'İlk gazeteler ve ilk birlik', p: 4,
      s: ['Basın mesleği Avrupa’da **17. yüzyıl** başında gazetelerle ortaya çıktı.',
          'İlk gazetelerden biri **1609**’da Almanya’daki **Avisa Relation Oder Zeitung**’dur.',
          'Medyada etik anlayışı gazeteciliğin ilk geliştiği **Batı**’da doğdu.',
          'Etik, gazetecilerin **okurun güvenini** kazanmak için uyduğu kurallardır.',
          'İlk gazeteci birliği **1874**’te **İsveç Basın Birliği** ile kuruldu.'],
      q: 'Gazetecilikte ilk birlik hangi yıl ve nerede kuruldu?', a: '1874, İsveç Basın Birliği',
      h: '1609 ilk gazete, 1874 ilk birlik.' },
    { id: '14-haber', e: '🗞️', t: 'Doğru davranış: haber ve yargı', p: 5,
      s: ['Türkiye Gazetecileri **Hak ve Sorumluluk Bildirgesi**’ne ek kurallar vardır.',
          '**Haber ile yorum** ayrımı açık yapılmalıdır.',
          '**Haber ile reklam** hiçbir karışıklığa yer bırakmadan ayrılmalıdır.',
          'Gazeteci yargı sürecinde **taraf olmamalıdır**.',
          'Karar kesinleşmedikçe sanık **suçlu ilan edilmemelidir**.'],
      q: 'Yargı kararı kesinleşmeden bir sanık için ne yapılmamalıdır?', a: 'Suçlu ilan edilmemelidir',
      h: 'Haber, yorum, reklam ayrı. Sanık suçlu değil.' },
    { id: '14-cocuk', e: '🧒', t: 'Çocuk, cinsel saldırı, kimlik', p: 5,
      s: ['Çocuklarla ilgili suçlarda **18 yaşından küçüklerin** adı ve fotoğrafı yayımlanmaz.',
          'Gazeteci **aile büyüğünün izni** olmadan çocukla röportaj yapmamalıdır.',
          'Cinsel saldırı mağdurlarının kimliği **açık kamu yararı** olmadıkça yayımlanmaz.',
          'Suç kişinin **ırkına, dinine** ya da hastalığına dayandırılmamalıdır.'],
      q: 'Çocuklarla ilgili suçlarda kaç yaşından küçüklerin adı yayımlanmamalıdır?', a: '18',
      h: 'Çocuğu ve mağduru koru.' },
    { id: '14-saglik', e: '🏥', t: 'Sağlık, hediye, özeleştiri', p: 6,
      s: ['Sağlık haberlerinde **sansasyondan** kaçınılmalıdır.',
          'Tıbbi araştırmalar **kesinleşmiş sonuç** gibi yayımlanmamalıdır.',
          'Kuşku yaratacak her türlü **kişisel hediye** reddedilmelidir.',
          'Gazeteci tekzip zorunluluğu dışında da **yanlışları düzeltmelidir**.',
          'Taraf olan yayın organı konumunu **açıkça belirtmelidir**.'],
      q: 'Kuşku yaratacak kişisel hediyeler için gazeteci ne yapmalıdır?', a: 'Reddetmelidir',
      h: 'Hediye alma, yanlışı düzelt.' },
    { id: '14-ozel', e: '🔒', t: 'Özel hayat ve bilgi', p: 6,
      s: ['Özel hayat konusunda asıl olan **kamu yararıdır**.',
          'Büyük bir **suç ya da yolsuzluk** araştırmasında gizlilik geçersiz sayılabilir.',
          'Gazeteci belge için sanık ya da tanığa **para teklif etmemelidir**.',
          'İntihar olaylarını gösteren **fotoğraf ve film** yayımlanmamalıdır.',
          'Sarsıcı durumlarda **duygu sömürüsünden** kaçınılmalıdır.'],
      q: 'Gazeteci belge almak için sanık ya da tanığa ne yapmamalıdır?', a: 'Para teklif etmemeli ve vermemelidir',
      h: 'Kamu yararı yoksa özel hayat özeldir.' },
    { id: '14-offrecord', e: '🤫', t: 'Off the record, rekabet, kaynak', p: 7,
      s: ['Gazeteci **off the record**, yani açıklanmama şartıyla verilen bilgiyi yayımlamamalıdır.',
          'Gazeteci kaynağın istediği **yayım tarihine** uymalıdır. Buna **ambargo** denir.',
          'Ekonomik bilgiyi kendi çıkarı için **kullanmamalıdır**.',
          'Başka yayının bilgisini kullanınca **kaynağı belirtmelidir**.',
          'Gazeteci önce gazetecidir, **polis ya da kulüp sözcüsü** gibi davranmamalıdır.'],
      q: 'Açıklanmaması kaydıyla verilen bilgiye ne denir?', a: 'Off the record',
      h: 'Off the record = yayımlama.' }
  ],
  timeline: [
    [1609, '1609', 'Almanya’da Avisa Relation Oder Zeitung yayımlandı'],
    [1631, '1631', 'Fransa’da La Gazette yayımlandı'],
    [1640, '1640', 'İtalya’da Gazetta Publica yayımlandı'],
    [1874, '1874', 'İlk gazeteci birliği İsveç Basın Birliği kuruldu']
  ],
  pairs: [
    ['Hulk', 'Ahlakın tekili'], ['Etik', 'Ahlak felsefesi'], ['Hipokrat Yemini', 'En eski meslek ilkesi'], ['Johannes Gross', 'Hizmet etiği'],
    ['1874', 'İsveç Basın Birliği'], ['18 yaş altı', 'Adı yayımlanmaz'], ['Off the record', 'Yayımlanmaz'], ['Ambargo', 'Yayım tarihine uymak'],
    ['Hediye', 'Reddedilir'], ['Özeleştiri', 'Yanlışı düzeltmek']
  ]
};

export const rows = `
14|3|Ahlak|Johannes Gross’a göre gazetecilik etiği nasıl bir etiktir?|Hizmet etiği|Ticaret etiği|Savaş etiği|Siyaset etiği|Gazetecilik etiği bir hizmet etiğidir.
14|3|Ahlak|Gazetecinin görevi nedir?|Araştırma yaparak gerçek verileri kurgulamak|Kanaat pazarlamak|Kargaşa yaratmak|Reklam yapmak|Görev gerçek verileri kurgulamaktır.
14|3|Ahlak|“Ahlak” kelimesi hangi kelimenin çoğuludur?|Hulk|Halk|Hakk|Hukuk|Ahlak hulk kelimesinin çoğuludur.
14|3|Ahlak|Ahlakı konu edinen felsefe dalına ne denir?|Etik|Estetik|Mantık|Ontoloji|Bu etiktir.
14|3|Meslek|Meslek ahlak ilkeleri nasıl bir özelliğe sahiptir?|Rehberlik eder ama bağlayıcı değildir|Hukuk yasasıdır|Ceza kanunudur|Sadece doktorlar içindir|Meslek ahlakı rehberdir, bağlayıcı değildir.
14|3|Meslek|Meslek ilkelerinin en eskisi ve en ünlüsü hangisidir?|Hipokrat Yemini|Basın Kanunu|Anayasa|Hak ve Sorumluluk Bildirgesi|En eskisi Hipokrat Yeminidir.
14|3|Meslek|Geleneksel tıbbın babası kimdir?|Hipokrates|Aristo|Platon|Sokrates|Geleneksel tıbbın babası Hipokrates’tir.
14|3|Yazılı|Gazetecilik Batı’da ne zaman önemli bir meslek olarak belirdi?|19. yüzyıl sonu ile 20. yüzyıl başı|15. yüzyıl|17. yüzyıl başı|21. yüzyıl|Gazetecilik 19. yüzyıl sonunda meslek oldu.
14|3|Yazılı|Basın meslek ahlak kurallarının ilk maddesi nedir?|Doğruluk ve dürüstlük|Hız|Kâr|Reklam|İlk madde doğruluk ve dürüstlüktür.
14|3|Yazılı|Yanlışların tekzibi basın ahlak kurallarının hangi bölümündedir?|Bilginin içeriği bölümünde|Güç ilişkileri bölümünde|Çalışma yöntemi bölümünde|Hiçbirinde|Tekzip bilginin içeriği bölümündedir.
14|3|Yazılı|Haberle reklam arasında ayrım yapabilmek hangi bölümdedir?|Güç ilişkileri|Bilginin içeriği|Çalışma yöntemi|Giriş|Bu güç ilişkileri bölümündedir.
14|3|Yazılı|Mesleki gizlilik hangi bölümde yer alır?|Çalışma yöntemleri|Güç ilişkileri|Bilginin içeriği|Reklam|Gizlilik çalışma yöntemleri bölümündedir.
14|4|Neden|Gazetecilikte hangi iki kavram eşanlamlı sayılır?|Sorumluluk ve ahlak|Hız ve kâr|Reklam ve haber|Yorum ve haber|Sorumluluk ve ahlak eşanlamlıdır.
14|4|Neden|Ahlaklı medya neye katkıda bulunur?|Kamuoyunun özgürce oluşmasına|Kamuoyunu yönlendirmeye|Reklam gelirine|Sansüre|Ahlaklı medya kamuoyunun özgür oluşmasına katkı yapar.
14|4|Neden|Ahlaklı medya demokrasinin neye indirgenmesini önler?|Yılda bir sandığa gitmeye|Mahkemeye|Gazete okumaya|Vergi ödemeye|Demokrasi sadece sandığa indirgenmez.
14|4|Sorumluluk|Gazeteci meslek özellikleri nedeniyle kime karşı sorumludur?|Tüm topluma|Yalnızca kendisini görevlendiren haber kuruluşuna|Yalnızca haberin konusu olan kişilere|Yalnızca resmî yayın izinlerini veren kurumlara|Gazeteci tüm topluma sorumludur.|Sadece düzenli abonelik ödeyen okuyuculara
14|4|Sorumluluk|Ahlak ve sorumluluktan yoksun bir gazeteci için ne anlam taşımaz?|Özgürlük|Maaş|Unvan|Kamera|Özgürlük anlam taşımaz.
14|4|Sorumluluk|Liberal rejimlerde ahlak yasaları ağırlıklı olarak kimi korur?|Halktan kişileri|Gazetecileri|Patronları|Devleti|Liberal rejimde halk korunur.
14|4|Sorumluluk|Baskıcı rejimlerde ahlak yasası neye yol olabilir?|Mağdur gazetecilere destek ve dayanışmaya|Sansüre|Reklama|Rekabete|Baskıcı rejimde gazeteciye destek olur.
14|4|Yarar|Ahlak yasalarından doğrudan yararlanan kaç kesim vardır?|Üç|İki|Dört|Beş|Üç kesim yararlanır.
14|4|Yarar|Ahlak yasalarından yararlanan ilk kesim kimdir?|Okuyucular|Patronlar|Reklamcılar|Siyasetçiler|İlk kesim okuyuculardır.
14|4|Yarar|Bilgi veren kişinin adının açıklanmaması kimi korur?|Haber malzemesi sağlayan kişiyi|Okuyucuyu|Patronu|Rakip gazeteyi|Bu bilgi vereni korur.
14|4|Tarih|Basın mesleği Avrupa’da ne zaman ortaya çıktı?|17. yüzyıl başında|15. yüzyılda|19. yüzyıl sonunda|20. yüzyılda|Basın 17. yüzyıl başında çıktı.
14|4|Tarih|1609’da Almanya’da yayımlanan gazete hangisidir?|Avisa Relation Oder Zeitung|La Gazette|Gazetta Publica|Nieuwe Tijdingen|1609’da Avisa yayımlandı.
14|4|Tarih|La Gazette hangi ülkede yayımlandı?|Fransa|İtalya|Hollanda|Almanya|La Gazette Fransa’dadır.
14|5|Tarih|Medyada etik anlayışı ilk nerede ortaya çıktı?|Batı’da|Doğu’da|Afrika’da|Güney Amerika’da|Etik Batı’da doğdu.
14|5|Tarih|Gazetecilikte ilk birlik hangi yıl kuruldu?|1874|1609|1924|1961|İlk birlik 1874’te kuruldu.
14|5|Tarih|İlk gazeteci birliği hangisidir?|İsveç Basın Birliği|Türkiye Gazeteciler Cemiyeti|Fransız Basın Birliği|Alman Gazeteciler Sendikası|İlk birlik İsveç Basın Birliğidir.
14|5|Kural|Haber ile yorum ayrımı nasıl yapılmalıdır?|Açık biçimde|Gizli biçimde|Hiç yapılmamalı|Sadece başlıkta|Ayrım açık yapılmalıdır.
14|5|Kural|Gazeteci yargı sürecinde nasıl davranmalıdır?|Taraf olmamalıdır|Taraf tutmalıdır|Karar vermelidir|Sanığı suçlamalıdır|Gazeteci taraf olmamalıdır.
14|5|Kural|Yargı kararı kesinleşmeden sanık için ne yapılmamalıdır?|Suçlu ilan edilmemelidir|Adı yazılmamalıdır|Haber yapılmamalıdır|Fotoğrafı çekilmemelidir|Sanık suçlu ilan edilmez.
14|5|Kural|Çocuklarla ilgili suçlarda kaç yaşından küçüklerin adı yayımlanmaz?|18|12|15|21|18 yaş altı korunur.
14|5|Kural|Cinsel saldırı mağdurlarının kimliği ne zaman yayımlanabilir?|Açık kamu yararı olduğunda|Her zaman|Hiçbir zaman sorgusuz|Gazeteci isterse|Sadece açık kamu yararı varsa.
14|6|Kural|Sağlık haberlerinde neden kaçınılmalıdır?|Sansasyondan|Doğruluktan|Uzmandan|Kaynaktan|Sansasyondan kaçınılmalıdır.
14|6|Kural|Tıbbi araştırmalar nasıl yayımlanmamalıdır?|Kesinleşmiş sonuç gibi|Uzmana sorularak|Kaynak gösterilerek|Dikkatle|Araştırmalar kesin sonuç gibi sunulmaz.
14|6|Kural|Gazeteci kuşku yaratacak kişisel hediyeleri ne yapmalıdır?|Reddetmelidir|Kabul etmelidir|Saklamalıdır|Satmalıdır|Hediye reddedilmelidir.
14|6|Kural|Gazeteci tekzip zorunluluğu dışında da ne yapmalıdır?|Yanlışları düzeltip özeleştiri yapmalı|Yanlışları gizlemeli|Susmalı|Rakibi suçlamalı|Gazeteci özeleştiri yapmalıdır.
14|6|Kural|Özel hayat konusunda asıl olan nedir?|Kamu yararı|Okur sayısı|Reklam geliri|Sansasyon|Asıl olan kamu yararıdır.
14|6|Kural|Gazeteci belge için sanık ya da tanığa ne yapmamalıdır?|Para teklif etmemelidir|Soru sormamalıdır|Selam vermemelidir|Fotoğrafını çekmemelidir|Para teklif edilmez.
14|6|Kural|İntihar olaylarında ne yayımlanmamalıdır?|Olayı gösteren fotoğraf ve film|Kısa haber|İstatistik|Uzman görüşü|Olay görüntüsü yayımlanmaz.
14|7|Kural|Açıklanmaması kaydıyla verilen bilgiye ne denir?|Off the record|Ambargo|Tekzip|Manşet|Bu off the record bilgidir.
14|7|Kural|Gazeteci başka bir yayının bilgisini kullandığında ne yapmalıdır?|Kaynağı belirtmelidir|Gizlemelidir|Kendi bilgisi gibi sunmalıdır|Değiştirmelidir|Kaynak mutlaka belirtilir.
14|7|Kural|Polis muhabiri nasıl davranmamalıdır?|Polis ya da sözcüsü gibi|Gazeteci gibi|Tarafsız|Dikkatli|Gazeteci önce gazetecidir.
`;
