// Ünite 14 · Teknolojik Araçlarla İletişim. Kaynak: iletisime-giris/pdf/unite14.pdf ("p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Teknolojik Araçlarla İletişim',
  short: 'İletişim araçları, telefon, internet, grafik ve tablolar',
  color: '#B23A6B',
  e: '📱',
  cards: [
    { id: '14-tanim', e: '📡', t: 'İletişim teknolojisi', p: 3,
      s: ['İletişim teknolojisi uzaktaki **bilgisayarların** haberleşmesini sağlar.',
          'Bilgisayarlar **tanımlı kurallar** kullanarak birbirine bilgi aktarır.',
          'Haberleşme telefon hattı, kablo, **elektromanyetik dalga** ya da **uyduyla** yapılabilir.',
          'Eskiden bilgi için kütüphaneye gidilirdi, bugün internette bilgi **bir tık** uzaktadır.'],
      q: 'İletişim teknolojisi neyi olanaklı kılar?', a: 'Uzaktaki bilgisayarların kurallarla haberleşmesini',
      h: 'Uzaktaki makineler kuralla konuşur.' },
    { id: '14-yon', e: '↔️', t: 'Tek yönlü ve çift yönlü araçlar', p: 3,
      s: ['Radyo, televizyon, gazete, dergi ve sinema **tek yönlü** iletişim araçlarıdır.',
          'Tek yönlü araçlar sadece izleyiciyi ya da okuyucuyu **bilgilendirir**.',
          '**Telefon** ve **internet** çift yönlü iletişimde kullanılır.',
          'Kaynağa göre internet ülkemizde **kitaplara ilgiyi** çok düşürdü.',
          'Televizyon **seyreden, anti-sosyal** bir toplumu tetikler.'],
      q: 'Aşağıdakilerden hangisi çift yönlü iletişim aracıdır?', a: 'Telefon',
      h: 'TV anlatır, telefon konuşur.' },
    { id: '14-sinif', e: '🗂️', t: 'Araçların sınıflandırılması', p: 3,
      s: ['Teknolojik iletişim araçları **dört** grupta sınıflandırılır.',
          'Bu araçlardan günlük hayatı en çok etkileyen **telefondur**.'],
      x: ['Yazılı: SMS, dergi, gazete, mektup, davetiye', 'Görsel-işitsel: televizyon, DVD, projeksiyon', 'İşitsel: radyo, telefon', 'Görsel: tepegöz, yazı tahtası, grafik, tablo'],
      q: 'Radyo hangi iletişim aracı grubundadır?', a: 'İşitsel',
      h: 'Yazılı, görsel-işitsel, işitsel, görsel.' },
    { id: '14-telefon', e: '☎️', t: 'Telefonun faydaları', p: 3,
      s: ['Telefon insanlığın **en büyük icatlarından** biridir.',
          '**Taşınabilir** olduktan sonra insanlar her an ulaşılabilir oldu.',
          'Telefon iki insan arasında **sesli ve anlık** iletişim sağlar.',
          'Fatura gibi işleri hızlandırarak **zamandan tasarruf** ettirir.',
          'Acil durumda **hızlı ve kesintisiz** bağlantı kurar ve **para kazandırır**.'],
      q: 'Telefon özellikle ne zaman daha çok önem kazandı?', a: 'Taşınabilir olduktan sonra',
      h: 'Ses, zaman, acil durum, kazanç.' },
    { id: '14-teknik', e: '🗣️', t: 'Telefonda konuşma teknikleri', p: 3,
      s: ['Telefonda konuşmak **seminerlerin** konusu ve üniversitelerde **ders** oldu.',
          'Yanlış konuşma teknikleri **başarısızlığa** yol açabilir.',
          'Telefon görüşmesinin bir **amacı** ve elde edilecek bir **sonucu** olmalıdır.',
          'Görüşme öncesinde **planlanmalıdır**.',
          'Kime, ne ve **nasıl** söyleyeceğinizin farkında olun.'],
      q: 'Telefon görüşmesi öncesinde ne yapılmalıdır?', a: 'Görüşme planlanmalıdır',
      h: 'Amaç, plan, kime, ne, nasıl.' },
    { id: '14-kural', e: '📞', t: 'Telefonda dikkat edilecek kurallar', p: 4,
      s: ['Konuşmaya “**Günaydın**” ya da “İyi günler” diyerek başlayın.',
          'İş görüşmesinde **isminizi** ve **firmanızın adını** ekleyin.',
          'Telefona en fazla **2. ya da 3. çalmada** bakılmalıdır.',
          'Mikrofona **2 cm** mesafeden anlaşılır biçimde konuşun.',
          'Görünmeseniz de **sesinizle görüntü** oluşturursunuz.'],
      x: ['✅ Yanlış bölüm aradıysa aktarma yapın.', '✅ “Lütfen” ve “teşekkür ederim” deyin.', '❌ Yapmacık ifadeler kullanmayın.', '❌ Konuşurken başka işle uğraşmayın.'],
      q: 'Telefona en geç kaçıncı çalmada bakılmalıdır?', a: '2. ya da 3. çalmada',
      h: 'Selam, isim, çabuk aç, nazik ol.' },
    { id: '14-internet', e: '🌐', t: 'İnternetten iletişim', p: 4,
      s: ['İnternet çoğunlukla **informal**, yani resmî olmayan iletişimde kullanılır.',
          'Sosyal hayatın dışında kalan kişiler internetten iletişimi **tercih edebilir**.',
          'İnsanlar **hiç tanımadıkları** kişilerle iletişim kurar.',
          'Kamu kurumlarında internet bazen **amaç dışı** kullanıldı.',
          'Bazı kullanıcılar interneti **gazete okuma** ve sohbet yerine çevirdi.'],
      q: 'İnternetten iletişim çoğunlukla nasıl bir iletişimdir?', a: 'İnformal iletişim',
      h: 'İnternet = gayriresmî sohbet alanı.' },
    { id: '14-grafik', e: '📊', t: 'Grafikler', p: 4,
      s: ['En çok kullanılan görsel iletişim araçları **grafikler ve tablolardır**.',
          'Tepegöz ve slayt makinesi yerini **projeksiyona** bıraktı.',
          '**Grafik**, bir niceliği gösteren ya da iki şeyi **karşılaştıran** şekildir.',
          'Grafik **kelimelerin yetmediği** yerde anlamı güçlendirir.',
          'Grafikler borsada, okulda, bankada ve **seçim sonuçlarında** kullanılır.'],
      q: 'Tepegöz ve slayt makinesi yerini neye bırakmıştır?', a: 'Projeksiyona',
      h: 'Kelime yetmezse grafik konuşur.' },
    { id: '14-cesit', e: '📈', t: 'Grafik çeşitleri', p: 4,
      s: ['**Sütun grafiği** zaman içindeki değişikliği ya da karşılaştırmayı gösterir.',
          'Sütun grafikte kategoriler **yatay**, değerler **dikey** eksendedir.',
          '**Çizgi grafiği** eşit aralıktaki **eğilimleri** göstermek için idealdir.',
          '**Pasta grafiği** öğelerin toplama göre **oranını** gösterir.',
          '**Çubuk grafik** tek tek öğeler arasındaki karşılaştırmayı gösterir.'],
      q: 'Bir veri serisindeki öğelerin toplama oranını hangi grafik gösterir?', a: 'Pasta grafiği',
      h: 'Sütun karşılaştırır, çizgi eğilim, pasta oran.' },
    { id: '14-tablo', e: '🧮', t: 'Tablolar ve akış şemaları', p: 5,
      s: ['**Tablo**, hücre satırları ve **sütunlarından** oluşur.',
          'Tablolarla sayılar hizalanır, **sıralama ve hesaplama** yapılır.',
          'Tablo birçok veriyi **aynı anda** gösterir ve zaman kazandırır.',
          '**Akış şeması** organizasyonu hızlı ve **basit** gösterir.'],
      q: 'Organizasyonun hızlı ve basit gösterimi için ne kullanılır?', a: 'Akış şeması',
      h: 'Tablo veri dizer, şema akışı çizer.' }
  ],
  pairs: [
    ['Radyo', 'Tek yönlü'], ['İnternet', 'Çift yönlü'], ['SMS', 'Yazılı'], ['Projeksiyon', 'Görsel-işitsel'],
    ['Telefon açma', '2. ya da 3. çalma'], ['Mikrofon mesafesi', '2 cm'], ['Çizgi grafiği', 'Eğilim'], ['Pasta grafiği', 'Oran'],
    ['Tablo', 'Satır ve sütun'], ['Akış şeması', 'Organizasyon']
  ]
};

export const rows = `
14|3|Tanım|İletişim teknolojisi neyi olanaklı kılar?|Uzaktaki bilgisayarların kurallarla haberleşmesini|Uzak bilgisayarların iletişimde ortak kural kullanmadan veri aktarmasını|Aynı ortamda konuşulmadan ağların kendiliğinden kurulmasını|Sinyal taşıyan bir bağlantı olmaksızın bilgisayarların veri alışverişini|İletişim teknolojisi bilgisayarlar arası haberleşmeyi sağlar.|Bilgisayarların yalnızca aynı odadaki cihazlarla kapalı devre çalışmasını
14|3|Tanım|Aşağıdakilerden hangisi bilgisayarlar arası haberleşme yollarından biridir?|Uydu bağlantıları|Güvercin|Duman|Davul|Uydu bağlantısı bir haberleşme yoludur.
14|3|Tanım|Günümüzde internetten bilgiye ulaşmak ne kadar uzaktır?|Bir tık kadar|Bir gün kadar|Bir hafta kadar|Bir ay kadar|İnternette bilgi bir tık uzaktadır.
14|3|Yön|Aşağıdakilerden hangisi tek yönlü iletişim aracıdır?|Televizyon|Telefon|İnternet|Görüntülü sohbet|Televizyon tek yönlüdür.
14|3|Yön|Tek yönlü iletişim araçları ne amaçlar?|İzleyiciyi ya da okuyucuyu bilgilendirmeyi|Karşılıklı konuşmayı|Oy toplamayı|Satış yapmayı|Tek yönlü araçlar bilgilendirir.
14|3|Yön|Aşağıdakilerden hangisi çift yönlü iletişim aracıdır?|Telefon|Gazete|Sinema|Dergi|Telefon çift yönlüdür.
14|3|Yön|Kaynağa göre internetteki hızlı gelişmeler ülkemizde neyi düşürmüştür?|Kitaplara olan ilgiyi|Telefon kullanımını|TV izlemeyi|Bilgisayar satışını|İnternet kitaplara ilgiyi düşürdü.
14|3|Yön|Kaynağa göre televizyonun çekim gücü nasıl bir toplumu tetikler?|Seyreden, anti-sosyal toplumu|Kitap okuyan toplumu|Spor yapan toplumu|Konuşkan toplumu|TV anti-sosyal bir toplumu tetikler.
14|3|Sınıf|SMS ve mektup hangi iletişim aracı grubundadır?|Yazılı|İşitsel|Görsel-işitsel|Görsel|Bunlar yazılı araçlardır.
14|3|Sınıf|Televizyon ve DVD hangi gruptadır?|Görsel-işitsel|Yazılı|İşitsel|Görsel|Bunlar görsel-işitseldir.
14|3|Sınıf|Radyo ve telefon hangi gruptadır?|İşitsel|Yazılı|Görsel|Görsel-işitsel|Bunlar işitseldir.
14|3|Sınıf|Tepegöz ve yazı tahtası hangi gruptadır?|Görsel|İşitsel|Yazılı|Görsel-işitsel|Bunlar görsel araçlardır.
14|3|Telefon|Telefon özellikle ne zaman daha çok önem kazandı?|Taşınabilir olduktan sonra|Kablolu olduğunda|Pahalılaştığında|Yasaklandığında|Taşınabilir telefon önemini artırdı.
14|3|Telefon|Aşağıdakilerden hangisi telefonun faydalarından biridir?|Acil durumlarda hızlı bağlantı|Uyku sağlaması|Yemek pişirmesi|Hava durumunu değiştirmesi|Telefon acil durumda hızlı bağlantı sağlar.
14|3|Telefon|Telefonun fatura işlerini hızlandırması hangi faydadır?|Zamandan tasarruf|Para harcatma|Yorgunluk|Gürültü|Bu zamandan tasarruftur.
14|3|Teknik|Telefonda konuşma teknikleri nerede ders olarak okutulur?|Üniversitelerin bazı bölümlerinde|Personel birimlerinde, herhangi bir eğitim programına girmeden|Yalnız ortaöğretim programlarında zorunlu ders olarak|Yalnız askerî eğitimde, üniversite dışında|Üniversitelerde ders olarak okutulur.|Sadece meslek içi hizmet seminerlerinde, örgün öğretim dışında
14|3|Teknik|Telefon görüşmesi öncesinde ne yapılmalıdır?|Görüşme planlanmalı|Hemen aranmalı|Konu unutulmalı|Başka iş yapılmalı|Görüşme planlanmalıdır.
14|4|Kural|Telefon konuşmasına nasıl başlanmalıdır?|Günaydın ya da İyi günler diyerek|Alo kim o diyerek|Hiç selam vermeden|Sessiz kalarak|Selamla başlanmalıdır.
14|4|Kural|Telefona en geç kaçıncı çalmada bakılmalıdır?|2. ya da 3.|5. ya da 6.|8.|10.|En geç 2. ya da 3. çalmada bakılır.
14|4|Kural|Mikrofona hangi mesafeden konuşulmalıdır?|2 cm|20 cm|50 cm|1 m|Mikrofona 2 cm mesafeden konuşulur.
14|4|Kural|Yanlış bölüm aranmışsa ne yapılmalıdır?|Aktarma yapılabiliyorsa yapılmalı|Telefon kapatılmalı|Kızılmalı|Cevap verilmemeli|Mümkünse aktarma yapılmalıdır.
14|4|Kural|Telefonda sesin özelliği nasıl olmalıdır?|Nazik, içten ve yumuşak|Sert ve yüksek|Alaycı|Monoton|Ses nazik ve içten olmalıdır.
14|4|Kural|Görünmeseniz bile telefonda neyle görüntü oluşturursunuz?|Sesinizle|Kıyafetinizle|Masanızla|Fotoğrafınızla|Sesiniz görüntü oluşturur.
14|4|İnternet|İnternetten iletişim çoğunlukla nasıl bir iletişimdir?|İnformal|Formal|Resmî yazışma|Hiyerarşik|İnternet iletişimi çoğunlukla informaldir.
14|4|İnternet|Kamu kurumlarında internet bazı kullanıcılarca nasıl kullanıldı?|Amaç dışı, gazete okuma ve sohbet için|Yalnız kurumsal arşiv dosyalarını güncellemek için|Yalnızca resmî yazışmaları ve başvuruları yürütmek için|Sadece taslakları elektronik imzaya sunmak için|Bazıları interneti amaç dışı kullandı.|Sadece uzaktan mesleki eğitim programlarını izlemek için
14|4|Grafik|En çok kullanılan görsel iletişim araçları hangileridir?|Grafikler ve tablolar|Tepegöz ve slayt|Radyo ve telefon|SMS ve mektup|En çok grafik ve tablo kullanılır.
14|4|Grafik|Tepegöz ve slayt makinesi yerini neye bırakmıştır?|Projeksiyona|Radyoya|Gazeteye|Telefona|Yerlerini projeksiyon aldı.
14|4|Grafik|Grafik ne zaman iletişimin anlamını güçlendirir?|Kelimelerin anlamlarının yetmediği yerde|Metin kolay anlaşılırken onu aynı sırayla tekrar ettiği yerde|Alıcıya konuyla ilgisiz yeni ayrıntılar eklediği yerde|Metindeki terimleri bağlam vermeden başka simgelere çevirdiği yerde|Grafik kelimelerin yetmediği yerde kullanılır.|Kelimelerin anlamını açıklamadan sadece sayfayı süslediği yerde
14|4|Grafik|Sütun grafiklerde değerler hangi eksen boyunca düzenlenir?|Dikey eksen|Yatay eksen|Çapraz eksen|Dairesel eksen|Değerler dikey eksendedir.
14|4|Grafik|Eşit aralıktaki eğilimleri göstermek için ideal grafik hangisidir?|Çizgi grafiği|Pasta grafiği|Çubuk grafik|Tablo|Eğilimler için çizgi grafiği idealdir.
14|4|Grafik|Öğelerin toplama oranını gösteren grafik hangisidir?|Pasta grafiği|Çizgi grafiği|Sütun grafiği|Akış şeması|Pasta grafiği oranı gösterir.
14|4|Grafik|Tek tek öğeler arasındaki karşılaştırmayı gösteren grafik hangisidir?|Çubuk grafik|Pasta grafiği|Çizgi grafiği|Akış şeması|Çubuk grafik bunu gösterir.
14|5|Tablo|Tablo neyden oluşur?|Hücre satırları ve sütunlarından|Başlık ve madde işareti kümelerinden|Serbest metin paragrafları ve dipnotlardan|Eksen, veri serisi ve grafik noktalarından|Tablo satır ve sütunlardan oluşur.|Düğümler ve bağlantı oklarından
14|5|Tablo|Tabloların faydalarından biri nedir?|Birçok veriyi aynı anda görmeyi sağlar|Veriyi gizler|Zaman kaybettirir|Sadece süs içindir|Tablo birçok veriyi aynı anda gösterir.
14|5|Tablo|Organizasyonun hızlı ve basit gösterimi için ne kullanılır?|Akış şeması|Pasta grafiği|SMS|Radyo|Bunun için akış şeması kullanılır.
`;
