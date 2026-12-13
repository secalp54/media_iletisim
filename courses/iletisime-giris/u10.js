// Ünite 10 · Sempati ve Dinleme. Kaynak: iletisime-giris/pdf/unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Sempati ve Dinleme',
  short: 'Sempati, dinleme katmanları ve türleri',
  color: '#B23A6B',
  e: '👂',
  cards: [
    { id: '10-sempati', e: '💞', t: 'Sempati nedir?', p: 3,
      s: ['**Sempati**, başkalarının özellikle acı durumlarına anlam verip **duygularını paylaşmaktır**.',
          'Sempatide karşımızdakiyle duygularımız **aynıdır**. O üzülürse biz de üzülürüz.',
          'Düşüncelerimiz de onunkine **paraleldir**.',
          'Ama sempati **sağlıklı** düşündüğümüzü göstermez. Çünkü doğruyu **sorgulamayız**.',
          'Sempatinin ileri noktası **fanatizmdir**.'],
      x: ['Fanatizm örnekleri:', 'Takım ölümüne sevilir.', 'Sevgili için kurban olunur.'],
      q: 'Sempatinin ileri noktası olarak ne gösterilir?', a: 'Fanatizm',
      h: 'Sempati: seninle aynı hissediyorum, ama sorgulamıyorum.' },
    { id: '10-fark', e: '⚖️', t: 'Sempati ve empati farkı', p: 3,
      s: ['**Empatide** kendimizi tamamen karşımızdakinin **yerine koyarız**.',
          '**Sempatide** duyguları paylaşırız ama yaşananların **doğruluğunu sorgulamayız**.',
          'Bu yüzden empati sempatiden **daha derin ve gerçekçidir**.'],
      x: ['✅ Empati: anlarım ve doğruyu da sorgularım.', '❌ Sempati: sadece hak veririm, sorgulamam.'],
      q: 'Empati ile sempati arasındaki temel fark nedir?', a: 'Sempatide yaşananların doğruluğu sorgulanmaz',
      h: 'Empati derin, sempati duygusal.' },
    { id: '10-dinleme', e: '👂', t: 'Dinleme', p: 3,
      s: ['Dinleme iletişimin **en temel** konularından biridir.',
          'Karşımızdakini **işitmek yetmez**. Onu anlamaya çalışmak gerekir.',
          'Yarım duyulan mesajlar **zaman kaybına** ve moral bozukluğuna yol açar.',
          'Çoğu kişi karşısındakinin **sözünü kesip** kendi fikrini anlatır.',
          '**İyi empatinin** ön koşulu dinlemektir.'],
      q: 'İyi empatinin ön koşulu nedir?', a: 'Dinlemek',
      h: 'İşitmek kulakla, dinlemek akılla.' },
    { id: '10-onem', e: '🌟', t: 'Dinlemenin önemi', p: 3,
      s: ['Dinleme **en önemli** iletişim davranışıdır.',
          'Dinlemek **önyargısız**, eleştirmeden ve müdahale etmeden yapılmalıdır.',
          'Birini dinlemek ona “**Sen önemlisin**, sana değer veriyorum” mesajı verir.',
          'Bu mesaj **motive edicidir** ve özgüveni artırır.',
          'İyi dinleyici yüz, el ve beden hareketlerini de **duyar**.'],
      q: 'Bir insanın kendini önemli hissetmesi için en etkili yol nedir?', a: 'Onu gerçekten dinlemek',
      h: 'Dinlemek = değer vermek.' },
    { id: '10-katman', e: '🧅', t: 'Dinlemenin beş katmanı', p: 4,
      s: ['**Klişeler**: “Merhaba, nasılsın?” gibi söylemek için söylenen sözlerdir.',
          '**Olgular**: Dış olaylarla ilgili ifadelerdir.',
          '**Düşünceler**: Olaylar hakkındaki **değerlendirmelerimizdir**.',
          '**Duygular**: Dışımızdakilerle ve kendimizle ilgili duygulardır.',
          'Dinlemekte **en çok zorlandığımız** ifadeler **duygulardır**.'],
      x: ['Olgu örneği: Bu kazağın fiyatı 60 TL.', 'Düşünce örneği: Bu makineyi iyi ki aldık.', 'Duygu örneği: Arkadaşımın sıkıntısı beni çok üzüyor.'],
      q: 'Dinlemekte en çok zorlandığımız ifadeler hangileridir?', a: 'Duygular',
      h: 'Klişe, olgu, düşünce, duygu.' },
    { id: '10-gorunus', e: '🎭', t: 'Görünüşte ve savunucu dinleme', p: 4,
      s: ['**Görünüşte dinleme**: Dinliyormuş gibi görünülür ama zihin **başka yerdedir**.',
          'Görünüşte dinleme **en yaygın** dinleme türlerinden biridir.',
          '**Savunucu dinleme**: Dinleyici her sözü kendine bir **saldırı** gibi algılar.'],
      x: ['Görünüşte dinleme örneği:', 'Sırasını bekleyip kendi notlarıyla uğraşan panel konuşmacısı', 'Savunucu dinleme örneği:', 'Siz Ayşe’nin dürüstlüğünü anlatırsınız. O, kendisinin dürüst olmadığını ima ettiğinizi sanır.'],
      q: 'Dinleyicinin her söyleneni kendine saldırı olarak algıladığı dinleme türü hangisidir?', a: 'Savunucu dinleme',
      h: 'Görünüşte = beden burada, akıl başka yerde.' },
    { id: '10-tur', e: '🗂️', t: 'Diğer dinleme türleri', p: 4,
      s: ['**Seçerek dinleme**: Sadece ilgilendiği konuları dinlemektir.',
          '**Tuzakçı dinleme**: Konuşanın **açığını bulup** aleyhine kullanmak için dinlemektir.',
          '**Denetçi dinleme**: Karşıdakinin tepkisini **ölçmek** için dinlemektir.',
          '**Nezaketen dinleme**: Ayıp olmasın diye **yüzeysel** dinlemektir.',
          '**Ürkek dinleme**: Dinlemek istemediğini söyleyemediği için dinlemektir.'],
      x: ['**Yaltaklanmacı dinleme**: Karşıdakinin hoşuna gitmek için dinliyormuş gibi yapmak'],
      q: 'Konuşanın bir eksiğini bulup aleyhine kullanmak için yapılan dinleme hangisidir?', a: 'Tuzakçı dinleme',
      h: 'Seçerek, tuzakçı, denetçi, nezaketen, ürkek, yaltaklanmacı.' },
    { id: '10-pasif', e: '🤫', t: 'Pasif dinleme ve kapı aralayıcılar', p: 5,
      s: ['**Pasif**, yani **edilgin dinlemede** sessizlik güçlü bir sözsüz mesajdır.',
          'Ama sessizlik her zaman **dikkatle dinlediğimizi** kanıtlamaz.',
          'Baş sallamak, gülümsemek gibi **kabul davranışları** dinlediğimizi gösterir.',
          '**Kapı aralayıcılar**, konuşanı devam etmeye **cesaretlendiren** mesajlardır.'],
      x: ['Kapı aralayıcı örnekleri:', 'Bu konuda bir şeyler eklemek ister misiniz?', 'İlgi çekici, devam etmek ister misiniz?'],
      q: 'Konuşanı devam etmeye cesaretlendiren mesajlara ne denir?', a: 'Kapı aralayıcılar',
      h: 'Kapıyı arala, konuşan içeri girsin.' },
    { id: '10-etkin', e: '🎯', t: 'Etkin dinleme', p: 5,
      s: ['**Etkin**, yani **aktif dinleme** en sağlıklı iletişim yöntemidir.',
          'Dinleyen konuşanın sözlerini **açarak tekrar eder**.',
          'Dinleyen sessiz ve **pasif değildir**.',
          'Sorumluluk **anlatana** bırakılır. Dinleyen sadece yardımcı olur.',
          'Etkin dinleyici **empati** kurabilen dinleyicidir.'],
      q: 'En sağlıklı iletişim yöntemi olarak kabul edilen dinleme hangisidir?', a: 'Etkin, yani aktif dinleme',
      h: 'Etkin dinleme = anladığını göster.' },
    { id: '10-dort', e: '4️⃣', t: 'Etkin dinlemenin dört noktası', p: 6,
      s: ['**Bütün bedeniyle dinlemek**: Sadece kulakla değil, tüm bedenle dinlemek.',
          '**Soru sormak üzere dinlemek**: Anlaşılmayan noktaları sormak.',
          '**Geribildirim vererek dinlemek**: Göz teması ve beden diliyle dikkati göstermek.',
          'Önemli kısımları **not almak** etkili dinlemenin göstergelerindendir.'],
      x: ['Geribildirim yolları:', 'Söyleneni kendi sözlerinle tekrarlamak', 'Özetlemek', 'Hıhı, mmm gibi seslerle onaylamak', 'Söylenenleri hatırladığını göstermek'],
      q: 'Etkin dinlemede göz teması ve beden dili neyi sağlar?', a: 'Konuşmacıya geribildirim verir',
      h: 'Bedenle dinle, sor, geri bildir, not al.' },
    { id: '10-cocuk', e: '🧒', t: 'Çocuklar ve dinlenmek', p: 6,
      s: ['Çocuklar dinlenmediklerini **hemen fark eder**.',
          'Çocuklar karşıt görüş duymayı **dinlenmemeye tercih eder**.',
          'Dinlenen çocuk **sevildiğini** ve anlaşıldığını hisseder.',
          'Böyle bir çocuğun **benlik saygısı** yüksek olur.'],
      q: 'Çocuklar karşıt görüş duymayı neye tercih eder?', a: 'Dinlenmemeye',
      h: 'Dinlenen çocuk güçlü büyür.' }
  ],
  pairs: [
    ['Sempati', 'Duyguları paylaşmak'], ['Fanatizm', 'Sempatinin ileri noktası'], ['Klişe', 'Merhaba, nasılsın?'], ['Savunucu dinleme', 'Her sözü saldırı sanmak'],
    ['Tuzakçı dinleme', 'Açık aramak'], ['Nezaketen dinleme', 'Ayıp olmasın diye'], ['Yaltaklanmacı dinleme', 'Hoşa gitmek için'], ['Kapı aralayıcı', 'Devam etmeye cesaret'],
    ['Etkin dinleme', 'En sağlıklı yöntem'], ['Pasif dinleme', 'Sessizlik']
  ]
};

export const rows = `
10|3|Sempati|Başkalarının acı durumlarına anlam verip duygularını paylaşma yetisine ne denir?|Sempati|Empati|Antipati|Apati|Bu tanım sempatiye aittir.
10|3|Sempati|Sempatide karşımızdakiyle duygularımız nasıldır?|Aynıdır|Zıttır|İlgisizdir|Gizlidir|Sempatide duygular aynıdır.
10|3|Sempati|Sempatinin ileri noktası olarak ne gösterilir?|Fanatizm|Empati|Tarafsızlık|Kayıtsızlık|Sempatinin ileri noktası fanatizmdir.
10|3|Sempati|Sempatide hangisi yapılmaz?|Yaşananların doğruluğu sorgulanmaz|Duygular paylaşılmaz|Kişiye hak verilmez|Kişiyle uyum kurulmaz|Sempatide doğruluk sorgulanmaz.
10|3|Fark|Empati ile sempati karşılaştırıldığında hangisi doğrudur?|Empati daha derin ve gerçekçidir|Sempati daha derindir|İkisi aynıdır|Empati yüzeyseldir|Empati sempatiden daha derin ve gerçekçidir.
10|3|Dinleme|Karşımızdaki kişiyi işitmek iyi bir iletişim için yeterli midir?|Hayır, anlamaya çalışmak gerekir|Evet, yeterlidir|Sadece iş yerinde yeterlidir|Sadece evde yeterlidir|İşitmek yetmez, anlamaya çalışmak gerekir.
10|3|Dinleme|Yarım yamalak duyulan mesajlar neye yol açar?|Zaman kaybına ve moral bozukluğuna|Verimliliğin artmasına|Daha iyi ilişkilere|Hiçbir şeye|Yarım duyulan mesajlar zaman kaybına yol açar.
10|3|Dinleme|İyi empatinin ön koşulu nedir?|Dinlemek|Konuşmak|Yazmak|Eleştirmek|İyi empatinin ön koşulu dinlemektir.
10|3|Önem|En önemli iletişim davranışı hangisidir?|Dinleme|Konuşma|Yazma|Okuma|Dinleme en önemli iletişim davranışıdır.
10|3|Önem|Birini gerçekten dinlemek ona hangi mesajı verir?|Sen önemlisin, sana değer veriyorum|Sus ve beni dinle|Seninle ilgilenmiyorum|Acele et|Dinlemek değer verildiği mesajını iletir.
10|4|Önem|İyi bir dinleyici sözlerin yanında neyi de duyar?|Yüz, el ve beden hareketlerini|Konuşmacının yalnızca ses yüksekliğini|Sözcüklerin yalnızca sözlükteki anlamını|Sözün geçtiği ortamın sadece akustik özelliklerini|İyi dinleyici sözsüz iletileri de duyar.|Yalnızca konuşmanın başında verilen resmî bilgileri
10|4|Katman|“Merhaba, nasılsın?” gibi ifadeler dinlemenin hangi katmanıdır?|Klişeler|Olgular|Düşünceler|Duygular|Bunlar klişelerdir.
10|4|Katman|“Bu kazağın fiyatı 60 TL” ifadesi hangi katmandadır?|Olgular|Klişeler|Düşünceler|Duygular|Dış olaylarla ilgili ifadeler olgudur.
10|4|Katman|“Bu makineyi iyi ki aldık” ifadesi hangi katmandadır?|Düşünceler|Olgular|Klişeler|Duygular|Bu bir değerlendirme, yani düşüncedir.
10|4|Katman|Dinlemekte en çok zorlandığımız ifadeler hangileridir?|Duygular|Klişeler|Olgular|Rakamlar|En zor dinlenen ifadeler duygulardır.
10|4|Tür|Dinliyormuş izlenimi verip zihni başka yerde olan dinleme türü hangisidir?|Görünüşte dinleme|Etkin dinleme|Denetçi dinleme|Tuzakçı dinleme|Bu görünüşte dinlemedir.
10|4|Tür|Sırasını bekleyip kendi notlarıyla uğraşan panel konuşmacısı hangi dinlemeye örnektir?|Görünüşte dinleme|Etkin dinleme|Savunucu dinleme|Yaltaklanmacı dinleme|Bu görünüşte dinlemeye örnektir.
10|4|Tür|Her söyleneni kendine yönelik saldırı olarak algılayan dinleme türü hangisidir?|Savunucu dinleme|Seçerek dinleme|Nezaketen dinleme|Ürkek dinleme|Bu savunucu dinlemedir.
10|4|Tür|Sadece kendi ilgilendiği konuları dinleme türü hangisidir?|Seçerek dinleme|Etkin dinleme|Savunucu dinleme|Tuzakçı dinleme|Bu seçerek dinlemedir.
10|5|Tür|Konuşanın açığını bulup aleyhine kullanmak için yapılan dinleme hangisidir?|Tuzakçı dinleme|Denetçi dinleme|Ürkek dinleme|Nezaketen dinleme|Bu tuzakçı dinlemedir.
10|5|Tür|Karşıdakinin tepkisini ölçmek için yapılan dinleme hangisidir?|Denetçi dinleme|Tuzakçı dinleme|Görünüşte dinleme|Seçerek dinleme|Bu denetçi dinlemedir.
10|5|Tür|Dinlememek ayıp karşılanacağı için yapılan yüzeysel dinleme hangisidir?|Nezaketen dinleme|Etkin dinleme|Savunucu dinleme|Denetçi dinleme|Bu nezaketen dinlemedir.
10|5|Tür|Dinlemek istemediğini açıkça söyleyemediği için yapılan dinleme hangisidir?|Ürkek dinleme|Yaltaklanmacı dinleme|Tuzakçı dinleme|Etkin dinleme|Bu ürkek dinlemedir.
10|5|Tür|Karşıdakinin hoşuna gitmek için yapılan dinleme hangisidir?|Yaltaklanmacı dinleme|Savunucu dinleme|Seçerek dinleme|Denetçi dinleme|Bu yaltaklanmacı dinlemedir.
10|5|Yöntem|Sessizliğin güçlü bir sözsüz ileti olduğu dinleme yöntemi hangisidir?|Pasif dinleme|Etkin dinleme|Tuzakçı dinleme|Savunucu dinleme|Sessizlik pasif, yani edilgin dinlemedir.
10|5|Yöntem|Pasif dinlemenin tehlikesi nedir?|Her zaman dikkatle dinlendiğini kanıtlamaz|Çok gürültülüdür|Konuşanı kızdırır|Çok uzun sürer|Sessizlik her zaman dinlendiğini kanıtlamaz.
10|5|Yöntem|Konuşanı devam etmeye cesaretlendiren mesajlara ne denir?|Kapı aralayıcılar|Klişeler|Engeller|Süzgeçler|Bunlara kapı aralayıcılar denir.
10|5|Yöntem|En sağlıklı iletişim yöntemi olarak kabul edilen dinleme hangisidir?|Etkin dinleme|Pasif dinleme|Görünüşte dinleme|Nezaketen dinleme|En sağlıklı yöntem etkin dinlemedir.
10|5|Yöntem|Etkin dinlemede sorumluluk kime bırakılır?|Anlatana|Dinleyene|Yöneticiye|Aileye|Sorumluluk anlatana bırakılır.
10|6|Yöntem|Etkin dinleyici nasıl bir dinleyicidir?|Empati kurabilen|Sürekli sözü kesen|Sadece susan|Konuyu değiştiren|Etkin dinleyici empati kurabilir.
10|6|Yöntem|Aşağıdakilerden hangisi etkin dinlemenin dört temel noktasından biridir?|Bütün bedeniyle dinlemek|Sözü kesmek|Telefona bakmak|Konuyu değiştirmek|Bütün bedenle dinlemek temel noktalardandır.
10|6|Yöntem|Etkili dinlemenin göstergelerinden biri hangisidir?|Önemli kısımları not almak|Esnemek|Saate bakmak|Başka işle uğraşmak|Not almak etkili dinlemenin göstergesidir.
10|6|Çocuk|Çocuklar karşıt görüş duymayı neye tercih ederler?|Dinlenmemeye|Ödüle|Oyuna|Sessizliğe|Çocuklar karşıt görüşü dinlenmemeye tercih eder.
10|6|Çocuk|Anne-babası tarafından dinlenen çocuk nasıl bir birey olur?|Benlik saygısı yüksek|Çekingen|Kızgın|Yalnız|Dinlenen çocuğun benlik saygısı yüksek olur.
`;
