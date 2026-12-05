// Ünite 8 · Türk Dilinin Genel Morfolojik Özellikleri II. Kaynak: turk-dili/pdf/tdi101_unite8.pdf ("p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Morfoloji II: Çekim Ekleri',
  short: 'İsim ve fiil çekimi',
  color: '#6B5B95',
  e: '🔗',
  cards: [
    { id: '8-sira', e: '🚂', t: 'İsim çekim eklerinin sırası', p: 4,
      s: ['Önce **yapım**, sonra **çekim** ekleri gelir. Çekim eklerinin de **kendi sırası** vardır:',
          '**Kök/gövde → çokluk → iyelik → hâl → aitlik**',
          'Her ek her kelimeye gelmek zorunda değil; ama **sıra asla değişmez**.',
          'Örnek: **kitap+lar+ımız+da+ki** (kitaplarımızdaki).'],
      x: ['**ev + ler + imiz + de + ki** → evlerimizdeki',
          'Çokluk → iyelik → hâl → aitlik. ❌ “evimizlerdeki” olmaz.'],
      q: 'İsim çekim eklerinin doğru sırası nedir?', a: 'Kök/gövde → çokluk → iyelik → hâl → aitlik',
      h: 'Ç-İ-H-A → “Çay İç, Hava Al.” kitap-LAR-IMIZ-DA-KI = Çokluk-İyelik-Hâl-Aitlik.' },
    { id: '8-gecici', e: '🐘', t: 'Çekim ekleri geçici bağ kurar', p: 4,
      s: ['Çekim ekleri cümledeki unsurlar arasında **geçici ilişkiler** kurar.',
          'Aynı parçalar: **fil, fare, kork-, -DI, +DAn**.',
          '“**Fil, fareden korktu.**” ve “**Fare, filden korktu.**”: parçalar aynı, anlam çok farklı!',
          'Çekim ekleri unsurları **önce yükleme**, sonra **birbirlerine** bağlar. Bu bağ **yalnızca o cümle** için geçerlidir.'],
      x: ['Fil, fare**den** korktu. → korkan fil',
          'Fare, fil**den** korktu. → korkan fare',
          'Sadece “-den” yer değiştirdi, anlam tersine döndü!'],
      q: '“Fil, fareden korktu.” ve “Fare, filden korktu.” örnekleri neyi gösterir?', a: 'Çekim eklerinin cümlede geçici ilişki kurduğunu',
      h: '+DAn eki kime yapışırsa korkulan o olur. Çekim eki = yapışkan not: bu cümle için geçerli.' },
    { id: '8-cokluk', e: '⛰️', t: 'Çokluk eki: +lAr', p: 4,
      s: ['Çokluk eki **+lAr**’dır (-lar, -ler).',
          'Örnekler: **dağlar, taşlar, denizler, kalemler, kitaplar**.',
          'Büyük “A” harfi, ekin **a/e** olarak değiştiğini gösterir.'],
      x: ['**kitap + lar** → kitaplar (kalın ünlü → -lar)',
          '**kalem + ler** → kalemler (ince ünlü → -ler)'],
      q: 'Türkçede çokluk eki hangisidir?', a: '+lAr',
      h: 'Büyük harf = değişken ses: A = a/e, I = ı/i/u/ü, D = d/t, C = c/ç.' },
    { id: '8-iyelik', e: '🖊️', t: 'İyelik ekleri', p: 4,
      s: ['İyelik ekleri **sahipliği** gösterir:',
          '(Benim) kalem**im** · (Senin) kalem**in** · (Onun) kalem**i**',
          '(Bizim) kalem**imiz** · (Sizin) kalem**iniz** · (Onların) kalem**leri**'],
      x: ['**Benim** defter**im** · **senin** defter**in** · **onun** defter**i**',
          '**Bizim** defter**imiz** · **sizin** defter**iniz** · **onların** defter**leri**'],
      q: '“Kalemimiz” kelimesindeki iyelik eki hangi şahsı gösterir?', a: '1. çoğul şahıs (bizim)',
      h: 'İyelik = “iye” (sahip). Kimin? Benim-im, senin-in, onun-i…' },
    { id: '8-aitlik', e: '🏠', t: 'Aitlik eki: +ki', p: 4,
      s: ['Aitlik eki **+ki**’dir.',
          'Bir yere ya da kişiye **ait olmayı** bildirir.',
          'Örnekler: **karşısındaki, benimki, evdeki, çarşıdaki**.',
          'Sıranın **en sonunda** gelir (kitaplarımızda**ki**).'],
      x: ['**masa + da + ki** → masadaki: Masadaki kitabı ver.',
          '**benim + ki** → benimki: Seninki kırmızı, benimki mavi.'],
      q: 'Sırada en sona gelen isim çekim eki hangisidir?', a: 'Aitlik eki +ki',
      h: '“-ki” trenin son vagonu: kitap-lar-ımız-da-KI.' },
    { id: '8-ilgi', e: '🔗', t: 'İlgi hâli: +(n)In', p: 4,
      s: ['Ünsüzle biten kelimelerden sonra **+In/+Un**, ünlüyle biten kelimelerden sonra **+nIn/+nUn**.',
          'Korkmaz’a göre **üç kullanımı** vardır:',
          '1) **İki ismi birbirine bağlar:** gönül bağı, kapının kolu, perdenin boyu.',
          '2) **Zamirleri edatlara bağlar:** senin için, onun kadar, senin gibi.',
          '3) **-dIr ile isimleri fiile bağlar:** Ali’nindir.'],
      x: ['**kapı + nın** kolu: Kapının kolu kırık.',
          '**sen + in** için: Bunu senin için aldım.',
          '**Ali + nin + dir**: Bu kitap Ali’nindir.'],
      q: 'İlgi hâli eki ünlüyle biten kelimelerden sonra hangi biçimdedir?', a: '+nIn / +nUn',
      h: 'Kapı+nın: ünlüden sonra “n” köprü kurar. İlgi = “kimin?” sorusu.' },
    { id: '8-hal', e: '🧭', t: 'Yönelme, belirtme, ayrılma', p: 5,
      s: ['**Yönelme hâli: +A** → Samsun’a, kadına, tramvaya, çocukluğuma.',
          '**Belirtme hâli: +I** → evi, kapıyı, aşkı, seni, masayı.',
          '**Ayrılma hâli: +DAn** → memleketten, senden, okuldan, evden.'],
      x: ['Yönelme (+A): Okul**a** gidiyorum.',
          'Belirtme (+I): Kapı**yı** kapat.',
          'Ayrılma (+DAn): Ev**den** çıktım.'],
      q: '“Okuldan, evden” kelimelerindeki hâl eki hangisidir?', a: 'Ayrılma hâli +DAn',
      h: 'Yönelme = “-e” git, Belirtme = “-i” gör, Ayrılma = “-den” çık. Ev-e, ev-i, ev-den.' },
    { id: '8-bulunma', e: '📍', t: 'Bulunma hâli: +DA', p: 5,
      s: ['**Bulunma hâli: +DA**',
          'Bu eki alan kelime, yükleme sorulan **“Nerede?”, “Kimde?”** sorularına cevap vermelidir.',
          'Doğru: “Hayat, kitaplarda değil.” · “Kalemim **sende** mi?” · “Aklım **sende** kaldı.”',
          'Dikkat: “Sen **de** mi geleceksin?” → buradaki **de** hâl eki değil, **bağlaçtır**: “nerede” sorusuna cevap vermez.'],
      x: ['✅ Kalemim sen**de** mi? (Kimde? → sende: hâl eki, bitişik)',
          '✅ Sen **de** mi geleceksin? (“dahi” anlamı: bağlaç, ayrı)'],
      q: 'Bulunma hâli ekini alan kelime hangi sorulara cevap verir?', a: '“Nerede?” ve “Kimde?”',
      h: 'Test: “Nerede/Kimde?” sor. Cevap veriyorsa ek → bitişik. Vermiyorsa bağlaç → ayrı.' },
    { id: '8-vasita', e: '🚗', t: 'Vasıta, eşitlik, yön hâli', p: 5,
      s: ['**Vasıta hâli: +lA** → seninle, merdivenle, arabayla.',
          '**Eşitlik hâli: +CA** → dilediğimce, aylarca, gruplarca.',
          '**Yön hâli: +rA, +ArI** → dışarı, taşra.'],
      x: ['Vasıta: Okula otobüs**le** gittim.',
          'Eşitlik: Saat**lerce** bekledik.',
          'Yön: Dışarı çıktı.'],
      q: '“Arabayla, merdivenle” kelimelerindeki hâl eki hangisidir?', a: 'Vasıta hâli +lA',
      h: 'Vasıta = araç: “neyle?” (arabayla). Eşitlik = “-ce” (aylarca). Yön = dış-arı, taş-ra.' },
    { id: '8-soru', e: '❓', t: 'Soru eki: mı/mi/mu/mü', p: 5,
      s: ['Türkçenin **müstakil (ayrı) bir soru eki** vardır.',
          '**Uyuma bağlı** olarak **-mı, -mi, -mu, -mü** biçimlerinde kullanılır.'],
      x: ['Geldin **mi**? · Okul**da** **mı**? · Uygun **mu**? · Hazır **mı**?',
          'Soru eki her zaman **ayrı** yazılır: ❌ Geldinmi?'],
      q: 'Türkçedeki soru eki hangi biçimlerde kullanılır?', a: '-mı, -mi, -mu, -mü',
      h: 'Müstakil = ayrı yazılır: “Geldin mi?” Dört şekil, tek görev: soru.' },
    { id: '8-sahis', e: '🙋', t: 'Şahıs ekleri', p: 6,
      s: ['Fiil çekiminde **hareketi yapan kişiyi** gösterir.',
          'Sıra: **Fiil + zaman ya da bildirme + şahıs eki**.',
          '1. teklik: **-ım/-im** ya da **-m** · 2. teklik: **-sın** ya da **-n** · 3. teklik: **ek yok**.',
          '1. çokluk: **-ız** ya da **-k** · 2. çokluk: **-sınız** ya da **-nız** · 3. çokluk: **-lar/-ler**.'],
      x: ['Gel-di-**m** (ben) · Gel-di-**n** (sen) · Gel-di (o)',
          'Gel-di-**k** (biz) · Gel-di-**niz** (siz) · Gel-di-**ler** (onlar)'],
      q: 'Fiil çekiminde şahıs eki nerede bulunur?', a: 'Fiil + zaman (bildirme) ekinden sonra',
      h: 'oku-yor-um: Fiil → Zaman → Kişi. “Ne yaptı, ne zaman, kim?”' },
    { id: '8-zaman', e: '🕰️', t: 'Zaman ekleri', p: 6,
      s: ['**Geniş zaman: -r, -Ar** → Okurum.',
          '**Şimdiki zaman: -yor** → Okuyorum.',
          '**Görülen geçmiş zaman: -DI/-DU** → Okudum.',
          '**Öğrenilen geçmiş zaman: -mIş/-mUş** → Okumuşum.',
          '**Gelecek zaman: -AcAk** → Okuyacağım.'],
      x: ['Geniş: Her gün kitap oku**r**um.',
          'Şimdiki: Şu an oku**yor**um.',
          'Gelecek: Yarın oku**yacağ**ım.'],
      q: '“Okumuşum” kelimesinde hangi zaman eki vardır?', a: 'Öğrenilen geçmiş zaman -mIş',
      h: '-dı = gözümle gördüm. -mış = kulağımla duydum (öğrendim). -yor = şu an. -acak = yarın. -r = her zaman.' },
    { id: '8-dilek', e: '🙏', t: 'Emir, şart, istek, gereklilik', p: 6,
      s: ['**Emir ekleri:** 1. teklik -ayım, **2. teklik ek yok** (oku!), 3. teklik -sın, 1. çokluk -alım, 2. çokluk -ınız, 3. çokluk -sınlar.',
          '**Şart eki: -sA** → Okusam.',
          '**İstek eki: -A** → oku-y-a-sın, oku-y-a.',
          '**Gereklilik eki: -mAlI** → Okumalıyım.'],
      x: ['Emir: Kapıyı kapat! (2. teklik, ek yok)',
          'Şart: Çalış**sa**n geçersin.',
          'Gereklilik: Erken yat**malı**sın.'],
      q: '“Okumalıyım” kelimesindeki ek hangisidir?', a: 'Gereklilik eki -mAlI',
      h: 'Şart = “-se” (eğer). İstek = “-e” (keşke). Gereklilik = “-meli” (mecbur). Emir = “Oku!” (eksiz).' },
  ],
  timeline: [],
  pairs: [
    ['+lAr', 'Çokluk'], ['+ki', 'Aitlik'], ['+A', 'Yönelme hâli'], ['+I', 'Belirtme hâli'], ['+DA', 'Bulunma hâli'],
    ['+DAn', 'Ayrılma hâli'], ['+lA', 'Vasıta hâli'], ['+CA', 'Eşitlik hâli'], ['-mIş', 'Öğrenilen geçmiş zaman'],
    ['-AcAk', 'Gelecek zaman'], ['-sA', 'Şart eki'], ['-mAlI', 'Gereklilik eki'],
  ],
};

export const rows = `
8|4|Ek sırası|Türkçede kelimelere hangi ekler önce eklenir?|Yapım ekleri|Çekim ekleri|Şahıs ekleri|Hâl ekleri|Önce yapım, sonra çekim ekleri gelir.
8|4|Ek sırası|İsim çekim eklerinin doğru sıralaması hangisidir?|Kök/gövde, çokluk, iyelik, hâl, aitlik|Kök, hâl, çokluk, iyelik, aitlik|Kök, iyelik, çokluk, aitlik, hâl|Kök, aitlik, hâl, iyelik, çokluk|Sıra: kök/gövde, çokluk, iyelik, hâl, aitlik.
8|4|Ek sırası|İsim çekim ekleri için hangisi doğrudur?|Her ek her kelimeye gelmek zorunda değildir ama sıra değişmez|Her kelime bütün ekleri almak zorundadır|Sıra cümleye göre değişebilir|Aitlik eki her zaman başa gelir|Her ek gelmeyebilir ama sıralama hiçbir şekilde değişmez.
8|4|Ek sırası|“kitap+lar+ımız+da+ki” örneğinde “+ımız” hangi ektir?|İyelik eki|Çokluk eki|Hâl eki|Aitlik eki|+ımız 1. çoğul şahıs iyelik ekidir.
8|4|Ek sırası|“kitap+lar+ımız+da+ki” örneğinde “+da” hangi ektir?|Bulunma hâli eki|Aitlik eki|Bağlaç|Çokluk eki|+da bulunma hâli ekidir.
8|4|Ek sırası|“kitaplarımızdaki” kelimesinde en son gelen ek hangisidir?|Aitlik eki +ki|Çokluk eki +lar|İyelik eki +ımız|Bulunma eki +da|Aitlik eki sıranın en sonundadır.
8|4|Çekim ekleri|Çekim ekleri cümledeki unsurlar arasında nasıl ilişkiler kurar?|Geçici ilişkiler|Kalıcı ilişkiler|Hiç ilişki kurmaz|Yalnız yeni kelime yapar|Çekim ekleri geçici ilişkiler kurar.
8|4|Çekim ekleri|“Fil, fareden korktu.” ve “Fare, filden korktu.” örnekleri neyi gösterir?|Aynı unsurlarla çekim ekleri sayesinde çok farklı anlamlar kurulabileceğini|Yapım eklerinin önemini|Ünlü uyumunu|Ses olaylarını|Aynı iki isim, fiil ve çekim ekleriyle anlamca farklı cümleler kurulur.
8|4|Çekim ekleri|Çekim ekleri cümledeki unsurları önce neye bağlar?|Yükleme|Özneye|Nesneye|Bağlaçlara|Çekim ekleri unsurları temelde yükleme, sonra birbirine bağlar.
8|4|Çekim ekleri|Çekim eklerinin kurduğu bağ ne zaman geçerlidir?|Yalnızca kurulan cümle için|Bütün cümleler için|Sözlükte kalıcı olarak|Hiçbir zaman|Bu bağ yalnızca kurulan cümle için geçerlidir.
8|4|Çokluk eki|Türkçede çokluk eki hangisidir?|+lAr|+ki|+DA|+CA|Çokluk eki +lAr’dır.
8|4|İyelik|“(Senin) kalemin” örneğindeki ek hangisidir?|2. teklik şahıs iyelik eki|1. teklik şahıs iyelik eki|İlgi hâli eki|Aitlik eki|kalem+in, 2. teklik şahıs iyelik ekidir.
8|4|İyelik|“(Onların) kalemleri” örneğinde hangi şahsın iyelik eki vardır?|3. çokluk şahıs|3. teklik şahıs|2. çokluk şahıs|1. çokluk şahıs|kalem+leri 3. çokluk şahıs iyelik ekidir.
8|4|Aitlik|“Benimki, evdeki, çarşıdaki” kelimelerindeki ek hangisidir?|Aitlik eki +ki|Bağlaç ki|Bulunma eki|Çokluk eki|Bunlar aitlik eki +ki ile kurulmuştur.
8|4|İlgi hâli|İlgi hâli eki ünsüzle biten kelimelerden sonra hangi biçimdedir?|+In/+Un|+nIn/+nUn|+A|+DAn|Ünsüzden sonra +In/+Un, ünlüden sonra +nIn/+nUn.
8|5|İlgi hâli|Korkmaz’a göre ilgi hâli eki kaç farklı kullanım alanına sahiptir?|Üç|İki|Dört|Beş|Korkmaz ilgi eki kullanımlarını üçe ayırır.
8|5|İlgi hâli|“Senin için, onun kadar, senin gibi” örneklerinde ilgi eki ne görev yapar?|Zamirleri bazı edatlara bağlar|İki ismi birbirine bağlar|İsimleri fiile bağlar|Soru anlamı katar|Bu örneklerde zamirler edatlara bağlanmıştır.
8|5|İlgi hâli|“Ali’nindir.” örneğinde ilgi eki ne görev yapar?|-dIr ile birlikte ismi fiile bağlar|Zamiri edata bağlar|İki ismi birbirine bağlar|Çokluk bildirir|-dIr ile yan yana kullanılarak ismi fiile bağlar.
8|5|Hâl ekleri|“Samsun’a, kadına, tramvaya” kelimelerindeki hâl eki hangisidir?|Yönelme hâli +A|Belirtme hâli +I|Bulunma hâli +DA|Eşitlik hâli +CA|Bunlar yönelme hâli ekiyle kurulmuştur.
8|5|Hâl ekleri|“Evi, kapıyı, masayı” kelimelerindeki hâl eki hangisidir?|Belirtme hâli +I|Yönelme hâli +A|İlgi hâli +In|Vasıta hâli +lA|Bunlar belirtme hâli ekiyle kurulmuştur.
8|5|Hâl ekleri|Bulunma hâli ekini alan kelime yükleme sorulan hangi sorulara cevap verir?|Nerede? Kimde?|Nereye? Kime?|Nereden? Kimden?|Neyle? Kimle?|Bulunma hâli eki nerede ve kimde sorularına cevap verir.
8|5|Hâl ekleri|“Sen de mi geleceksin?” cümlesindeki “de” nedir?|Bağlaç|Bulunma hâli eki|Ayrılma hâli eki|Aitlik eki|Bu de “nerede” sorusuna cevap vermez; bağlaçtır.
8|5|Hâl ekleri|“Kalemim sende mi?” cümlesindeki “sende” kelimesinde hangi ek vardır?|Bulunma hâli eki|Bağlaç de|Ayrılma hâli eki|Vasıta hâli eki|Kimde? sorusuna cevap verir; bulunma hâli ekidir.
8|5|Hâl ekleri|“Memleketten, senden, okuldan” kelimelerindeki hâl eki hangisidir?|Ayrılma hâli +DAn|Bulunma hâli +DA|Yönelme hâli +A|Eşitlik hâli +CA|Bunlar ayrılma hâli ekiyle kurulmuştur.
8|5|Hâl ekleri|“Seninle, merdivenle, arabayla” kelimelerindeki hâl eki hangisidir?|Vasıta hâli +lA|Eşitlik hâli +CA|Yön hâli +rA|Belirtme hâli +I|Bunlar vasıta hâli ekiyle kurulmuştur.
8|5|Hâl ekleri|“Dilediğimce, aylarca, gruplarca” kelimelerindeki hâl eki hangisidir?|Eşitlik hâli +CA|Vasıta hâli +lA|Yön hâli +ArI|Ayrılma hâli +DAn|Bunlar eşitlik hâli ekiyle kurulmuştur.
8|5|Hâl ekleri|“Dışarı, taşra” kelimelerinde hangi hâl eki vardır?|Yön hâli +rA, +ArI|Yönelme hâli +A|Bulunma hâli +DA|Vasıta hâli +lA|Dışarı ve taşra yön hâli ekiyle kurulmuştur.
8|5|Soru eki|Türkçedeki soru eki için hangisi doğrudur?|Müstakildir ve uyuma bağlı olarak mı, mi, mu, mü biçimlerinde kullanılır|Yalnızca “mi” biçimi vardır|Kelimeye her zaman bitişik yazılır|Türkçede soru eki yoktur|Türkçenin müstakil bir soru eki vardır: mı, mi, mu, mü.
8|6|Şahıs ekleri|Fiil çekimlerinde hareketi yapan kişiyi gösteren eklere ne denir?|Şahıs ekleri|İyelik ekleri|Hâl ekleri|Yapım ekleri|Şahıs ekleri hareketi yapan kişiyi işaret eder.
8|6|Şahıs ekleri|Fiil çekiminde eklerin sırası nasıldır?|Fiil + zaman ya da bildirme + şahıs eki|Fiil + şahıs + zaman eki|Şahıs + fiil + zaman eki|Zaman + fiil + şahıs eki|Sıra: fiil, zaman/bildirme, şahıs eki.
8|6|Şahıs ekleri|Hangi şahsın fiil çekiminde şahıs eki yoktur?|3. teklik şahıs|1. teklik şahıs|2. çokluk şahıs|1. çokluk şahıs|Tabloda 3. teklik şahıs için ek gösterilmez (Okur).
8|6|Zaman ekleri|Geniş zaman eki hangisidir?|-r, -Ar|-yor|-DI|-AcAk|Geniş zaman -r/-Ar ile yapılır (okurum).
8|6|Zaman ekleri|“Okuyorum” kelimesinde hangi zaman eki vardır?|Şimdiki zaman -yor|Geniş zaman -r|Gelecek zaman -AcAk|Görülen geçmiş zaman -DI|-yor şimdiki zaman ekidir.
8|6|Zaman ekleri|Görülen geçmiş zaman eki hangisidir?|-DI/-DU|-mIş/-mUş|-yor|-sA|Görülen geçmiş zaman -DI ile yapılır (okudum).
8|6|Zaman ekleri|“Okumuşum” kelimesinde hangi zaman eki vardır?|Öğrenilen geçmiş zaman -mIş|Görülen geçmiş zaman -DI|Geniş zaman -r|Şimdiki zaman -yor|-mIş öğrenilen geçmiş zaman ekidir.
8|6|Zaman ekleri|Gelecek zaman eki hangisidir?|-AcAk|-yor|-mAlI|-sA|Gelecek zaman -AcAk ile yapılır (okuyacağım).
8|6|Emir|Emir kipinde hangi şahsın eki yoktur?|2. teklik şahıs|1. teklik şahıs|3. teklik şahıs|3. çokluk şahıs|2. teklik emirde ek yoktur: “Oku!”
8|6|Emir|Emir kipinde 3. teklik şahıs eki hangisidir?|-sın, -sin, -sun, -sün|-ayım, -eyim|-alım, -elim|-sınlar|3. teklik emir eki -sın/-sin/-sun/-sün’dür (okusun).
8|6|Şart|Şart eki hangisidir?|-sA|-A|-mAlI|-DI|Şart eki -sA’dır (okusam).
8|6|İstek|“Oku-y-a-sın” örneğinde hangi ek vardır?|İstek eki -A|Şart eki -sA|Gereklilik eki -mAlI|Gelecek zaman eki -AcAk|oku-y-a-sın istek ekiyle çekimlenmiştir.
8|6|Gereklilik|“Okumalıyım” kelimesindeki ek hangisidir?|Gereklilik eki -mAlI|İstek eki -A|Şart eki -sA|Geniş zaman eki -r|-mAlI gereklilik ekidir.
`;
