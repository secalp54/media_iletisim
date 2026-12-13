// Ünite 4 · Geri Bildirim ve Sözlü İletişim. Kaynak: iletisime-giris/pdf/MI101_unite4.pdf ("p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'Geri Bildirim (Feedback)',
  short: 'Geri bildirim, sözlü iletişim',
  color: '#D0682B',
  e: '🔁',
  cards: [
    { id: '4-geri', e: '↩️', t: 'Geri bildirim nedir?', p: 3,
      s: ['**Geri bildirim**, alıcının kaynağın mesajına verdiği **yanıttır**.',
          'İngilizcesi **feedback** olarak geçer.',
          'Kaynak ile alıcı arasındaki **geriye** doğru bilgi akışıdır.',
          'Kaynak, mesajın anlaşılıp anlaşılmadığını geri bildirimle **öğrenir**.',
          'Geri bildirim, iletişim sürecinin **son unsurudur**.'],
      q: 'Alıcının kaynağın mesajına verdiği yanıta ne denir?', a: 'Geri bildirim, yani feedback',
      h: 'Geri bildirim = top geri geldi mi?' },
    { id: '4-ciftyon', e: '⇄', t: 'Çift yönlü iletişim ve kontrol', p: 3,
      s: ['Geri bildirimli iletişime **çift yönlü** iletişim denir.',
          'Geri bildirim bir tür **kontrol mekanizmasıdır**.',
          'Konuşmacı, izleyicinin tepkisine göre konuşmasına **yön verir**.',
          'Geri bildirim yapılmazsa iletişim **eksik** kalır.'],
      x: ['Yüz yüze iletişimde geri bildirim **kolaydır**.', 'Bakışlar, mimikler ve sözler kaynağa hemen ulaşır.', 'Bazı kanallar ise geri bildirimi **sınırlar**.'],
      q: 'Geri bildirimli iletişime ne ad verilir?', a: 'Çift yönlü iletişim',
      h: 'Geri bildirim yoksa iletişim tek ayaklı kalır.' },
    { id: '4-olumlu', e: '👏', t: 'Olumlu ve olumsuz geri bildirim', p: 3,
      s: ['Geri bildirim **ikiye** ayrılır: olumlu ve olumsuz.',
          '**Olumlu geri bildirim**, mesajı destekler ve **pekiştirir**.',
          'Olumlu geri bildirim **etkin** iletişim kurulmasını sağlar.',
          '**Olumsuz geri bildirim**, mesajın anlaşılmadığını ya da eksik anlaşıldığını gösterir.'],
      x: ['➕ Olumlu örnek: Bir konuşma sırasındaki **alkışlar**', '➖ Olumsuz örnek: sıkıntılı bakışlar, itirazlar, gazetedeki eleştiri yazıları'],
      q: 'Bir konuşma anındaki alkışlar hangi tür geri bildirime örnektir?', a: 'Olumlu geri bildirim',
      h: 'Alkış = artı. Esneme = eksi.' },
    { id: '4-olumluanlam', e: '✔️', t: 'Olumlu geri bildirim ne anlatır?', p: 3,
      s: ['Olumlu geri bildirim **dört** şey anlatır.'],
      x: ['1. Mesaj **alınmıştır**.', '2. Mesaj **algılanmıştır**.', '3. Mesaj **doğru** yorumlanmıştır.', '4. Mesaj gelecek geri bildirim için **hazırdır**.'],
      q: 'Olumlu geri bildirim aşağıdakilerden hangisini anlatır?', a: 'Mesajın doğru biçimde yorumlandığını',
      h: 'Alındı, algılandı, doğru yorumlandı, hazır.' },
    { id: '4-etkin', e: '🎯', t: 'Etkin ve etkin olmayan geri bildirim', p: 3,
      s: ['**Etkin** geri bildirim kaynağa **yardım** etmeyi amaçlar.',
          'Zamanlaması **tamdır**. Açık ve seçiktir.',
          'Etkin geri bildirim **yapıcıdır** ve **davranış** üzerinde durur.',
          '**Etkin olmayan** geri bildirim ise **kişiyi ve kişiliği** vurgular.'],
      x: ['✅ Etkin: “Sunumda grafikler çok hızlı geçti. Biraz yavaşlarsan daha iyi anlarız.”', '❌ Etkin değil: “Sen zaten hiç iyi anlatamıyorsun.”', 'Etkin olmayan geri bildirim genel, karmaşık ve yanlış zamanlıdır. Veri içermez, yoruma dayanır.'],
      q: 'Etkin olmayan geri bildirim neyi vurgular?', a: 'Kişiyi ve kişiliği',
      h: 'Davranışı eleştir, kişiyi değil.' },
    { id: '4-turler', e: '🗂️', t: 'İletişimin üç türü', p: 3,
      s: ['İletişim türleri **üç** gruba ayrılır.',
          '**Sözlü** iletişim, **sözsüz** iletişim ve yazılı iletişim.',
          'Sözlü ve sözsüz iletişim, iki **temel** iletişim kurma yöntemidir.'],
      q: 'İletişim türleri kaç gruba ayrılır?', a: 'Üç: sözlü, sözsüz ve yazılı',
      h: 'Söz, yazı, beden.' },
    { id: '4-sozlu', e: '🗣️', t: 'Sözlü iletişim', p: 3,
      s: ['**Sözlü iletişim**, konuşma dili olarak da adlandırılır.',
          'Gönderici ile alıcı arasındaki **her tür konuşma** sözlü iletişimdir.',
          'Yüz yüze olabilir. **Radyo, televizyon ve telefonla** da olabilir.'],
      x: ['Örnekler: yüz yüze görüşme, toplantı konuşması, brifing, halka hitap, sunum, telefon görüşmesi, konferans'],
      q: 'Konuşma dili olarak da adlandırılan iletişim türü hangisidir?', a: 'Sözlü iletişim',
      h: 'Ağızdan çıkan her şey sözlü iletişim.' },
    { id: '4-dilotesi', e: '🎵', t: 'Dil ve dil ötesi', p: 4,
      s: ['Sözlü iletişim iki bölüme ayrılır: **dil** ve **dil ötesi**.',
          'Dil ile iletişimde kişinin **ne söylediği** önemlidir.',
          'Dil ötesi iletişimde kişinin **nasıl söylediği** önemlidir.',
          'Dil ötesi, **sesin niteliğiyle** ilgilidir.',
          'Araştırmalara göre insanlar ne söylendiğinden çok **nasıl söylendiğine** dikkat eder.'],
      x: ['Dil ötesi örnekler: ses tonu, sesin hızı, şiddeti, vurgulanan kelimeler, duraklamalar', 'Örnek: “Aferin” kelimesi. Sıcak tonla övgüdür. Alaycı tonla iğnelemedir.'],
      q: 'Dil ötesi iletişimde ne önemlidir?', a: 'Nasıl söylendiği',
      h: 'Dil = ne? Dil ötesi = nasıl?' },
    { id: '4-ses', e: '🔊', t: 'Sesli anlatımın öğeleri', p: 4,
      s: ['Sözlü iletişimde **ses** çok önemlidir.',
          'Gereksiz yere **sesi yükseltmek** dinleyiciyi kızdırabilir.',
          'Hiç değişmeyen ses **monoton** olur.',
          'Konu **karmaşıksa** konuşma hızı **düşürülmelidir**.',
          '**Kalite**, kişinin sesinin kendine özgünlüğüdür.'],
      x: ['Öğeler: ses hacmi, ses perdesi, tonlama, kalite, hız, lehçe, stil', 'Telaffuz: seslerin sözcükler içinde kaynaşması'],
      q: 'Konu karmaşık olduğunda konuşma hızı nasıl olmalıdır?', a: 'Düşürülmelidir',
      h: 'Zor konu = yavaş konuş.' },
    { id: '4-stil', e: '☕', t: 'En çekici stil: sohbet', p: 4,
      s: ['En çekici konuşma stili **sohbet** biçiminde olanıdır.',
          'Bu, ezbere ya da gelişigüzel konuşmak **demek değildir**.',
          'Her dinleyiciye sanki **kendisiyle konuşuluyormuş** duygusunu verir.'],
      q: 'Ünitede en çekici konuşma stili olarak hangisi gösterilir?', a: 'Sohbet biçimindeki stil',
      h: 'Kalabalığa değil, tek kişiye konuşur gibi.' },
    { id: '4-yuzde', e: '📊', t: 'Kelime, ses ve beden: yüzdeler', p: 4,
      s: ['Mesajı sözcükler, **beden dili** ve ses birlikte taşır.',
          'İletişimde en büyük payı **beden dili** alır.',
          'Ses tonu, yüksekliği ve temposu **duyguların** en önemli aktarıcısıdır.',
          'Yalan söylerken ses tellerinin **zorlanması** kişiyi ele verir.'],
      x: ['Kelimeler: **%10**', 'Ses tonu: **%30**', 'Beden dili: **%60**'],
      q: 'Ünitedeki bilgiye göre iletişimde beden dilinin payı yüzde kaçtır?', a: '%60',
      h: '10-30-60: Kelime az, ses orta, beden çok.' },
    { id: '4-avantaj', e: '⚖️', t: 'Sözlü iletişimin artı ve eksileri', p: 4,
      s: ['Sözlü iletişimde **soru sorulabilir** ve anlaşılmayan konuya açıklık getirilebilir.',
          'Geri bildirim **eş zamanlı** verilebilir.',
          'Ama söylenen kelimenin **yanlış anlaşılma** ihtimali yazıya göre daha yüksektir.',
          'Sözlü mesaj zamanla **unutulur** ya da değişir.',
          'Bu yüzden planlar ve stratejiler gibi **kalıcı** iletişimler için uygun değildir.'],
      x: ['✅ Hızlı, soru sorulabilir, anında geri bildirim', '❌ Yanlış anlaşılabilir, unutulur, kalıcı değil'],
      q: 'Sözlü iletişim hangi tür iletişimler için uygun değildir?', a: 'Planlar, politikalar ve stratejiler gibi kalıcı ve uzun süreli iletişimler',
      h: 'Söz uçar, yazı kalır.' }
  ],
  pairs: [
    ['Geri bildirim', 'Alıcının yanıtı'], ['Çift yönlü iletişim', 'Geri bildirimli iletişim'], ['Alkış', 'Olumlu geri bildirim'], ['İtiraz', 'Olumsuz geri bildirim'],
    ['Dil', 'Ne söylendiği'], ['Dil ötesi', 'Nasıl söylendiği'], ['Beden dili', '%60'], ['Kelimeler', '%10']
  ]
};

export const rows = `
4|3|Geri bildirim|Alıcının kaynağın mesajına verdiği yanıta ne denir?|Geri bildirim|Kodlama|Kanal|Gürültü|Bu yanıta geri bildirim, yani feedback denir.
4|3|Geri bildirim|Kaynak, mesajın anlaşılıp anlaşılmadığını neyle öğrenir?|Geri bildirimle|Kodlamayla|Kanalla|Simgeyle|Geri bildirim sayesinde kaynak mesajın anlaşılıp anlaşılmadığını öğrenir.
4|3|Geri bildirim|Geri bildirimli iletişimlere ne denir?|Çift yönlü iletişim|Tek yönlü iletişim|Kitle iletişimi|Sözsüz iletişim|Geri bildirimli iletişime çift yönlü iletişim denir.
4|3|Geri bildirim|Geri bildirim iletişim sürecinin hangi unsurudur?|Son unsuru|İlk unsuru|Orta unsuru|Gereksiz unsuru|Geri bildirim iletişim sürecinin son unsurudur.
4|3|Geri bildirim|Geri bildirim iletişim için nasıl bir mekanizmadır?|Kontrol mekanizması|Gürültü kaynağı|Kodlama aracı|Kanal türü|Geri bildirim bir tür kontrol mekanizmasıdır.
4|3|Geri bildirim|Geri bildirimin en kolay olduğu iletişim hangisidir?|Yüz yüze iletişim|Asenkron e-posta yazışması|Kurumsal dilekçe süreci|Geri dönüş bağlantısı içeren broşür|Yüz yüze iletişimde bakış ve mimikler hemen kaynağa ulaşır.|Sonradan yanıt alınabilen yazılı anket
4|3|Geri bildirim|Geri bildirim yapılmazsa iletişim nasıl olur?|Eksik kalır|Tam olur|Daha etkin olur|Hızlanır|Geri bildirim yapılmazsa iletişim eksik kalır.
4|3|Türler|Bir konuşma anındaki alkışlar hangi tür geri bildirimdir?|Olumlu|Olumsuz|Etkisiz|Gecikmiş|Alkışlar mesajı destekleyen olumlu geri bildirimdir.
4|3|Türler|Sıkıntılı bakışlar ve itirazlar hangi tür geri bildirimdir?|Olumsuz|Olumlu|Yapıcı|Etkin|Bunlar olumsuz geri bildirime örnektir.
4|3|Türler|Mesajı destekleyen ve pekiştiren geri beslemeye ne denir?|Olumlu geri bildirim|Olumsuz geri bildirim|Gürültü|Filtre|Olumlu geri bildirim mesajı destekler ve pekiştirir.
4|3|Olumlu|Aşağıdakilerden hangisi olumlu geri bildirimin anlamlarından biri değildir?|Mesaj reddedilmiştir|Mesaj alınmıştır|Mesaj algılanmıştır|Mesaj doğru yorumlanmıştır|Olumlu geri bildirim mesajın alındığını, algılandığını ve doğru yorumlandığını gösterir.
4|3|Etkin|Etkin bir geri bildirimin özelliği hangisidir?|Yapıcıdır ve davranış üzerinde durur|Kişiliği vurgular|Karmaşıktır|Yoruma dayalıdır|Etkin geri bildirim yapıcıdır ve davranış üzerinde durur.
4|3|Etkin|Etkin olmayan geri bildirimin özelliği hangisidir?|Kişiyi ve kişiliği vurgular|Zamanlaması tamdır|Açık ve seçiktir|Kaynağa yardımı amaçlar|Etkin olmayan geri bildirim kişiyi ve kişiliği vurgular.
4|3|Etkin|Etkin olmayan geri bildirim neye dayanır?|Yoruma|Veriye|Bilgiye|Gözleme|Etkin olmayan geri bildirim veri içermez, yoruma dayalıdır.
4|3|Türler|İletişim türleri hangi üç gruba ayrılır?|Sözlü, sözsüz ve yazılı|Resmi, gayri resmi ve kitle|Yerel, ulusal ve uluslararası|Kısa, orta ve uzun|İletişim türleri sözlü, sözsüz ve yazılı olarak ayrılır.
4|3|Sözlü|Konuşma dili olarak da adlandırılan iletişim türü hangisidir?|Sözlü iletişim|Yazılı iletişim|Sözsüz iletişim|Görsel iletişim|Sözlü iletişim konuşma dili olarak da adlandırılır.
4|3|Sözlü|Aşağıdakilerden hangisi sözlü iletişime örnektir?|Telefon görüşmesi|Elektronik posta yazışması|İmzalı yazılı tutanak|Anlatıcısız piktogram|Telefon görüşmesi sözlü iletişimdir.|Metin tabanlı anlık mesaj
4|4|Dil ötesi|Sözlü iletişim hangi iki bölüme ayrılır?|Dil ve dil ötesi|Resmi ve gayri resmi|Yazılı ve görsel|Kısa ve uzun|Sözlü iletişim dil ve dil ötesi olarak ikiye ayrılır.
4|4|Dil ötesi|Ses tonu, hız ve duraklamalar hangi iletişime girer?|Dil ötesi iletişim|Yazılı iletişim|Dil ile iletişim|Kitle iletişimi|Bunlar sesin niteliğiyle ilgili dil ötesi iletişimdir.
4|4|Dil ötesi|Dil ötesi iletişimde ne önemlidir?|Nasıl söylendiği|Ne söylendiği|Kim tarafından yazıldığı|Hangi kâğıda yazıldığı|Dil ötesinde kişilerin nasıl söyledikleri önemlidir.
4|4|Dil ötesi|Araştırmalara göre insanlar neye daha çok dikkat eder?|Nasıl söylendiğine|Ne söylendiğine|Kaç kelime olduğuna|Hangi dilde olduğuna|İnsanlar ne söylendiğinden çok nasıl söylendiğine dikkat eder.
4|4|Ses|Hiç değişmeyen ses hacmi ve tonuyla yapılan konuşma nasıl olur?|Monoton|Etkili|Canlı|Çekici|Ses hacmi ve tonu değişmezse konuşma monoton olur.
4|4|Ses|Konu karmaşık olduğunda konuşma hızı ne yapılmalıdır?|Düşürülmelidir|Artırılmalıdır|Değiştirilmemelidir|Durdurulmalıdır|Karmaşık konuda konuşma hızı düşürülmelidir.
4|4|Ses|Kişinin sesinin kendine özgünlüğüne ne denir?|Kalite|Hız|Perde|Hacim|Kalite, sesin kendine özgünlüğünü anlatır.
4|4|Ses|Seslerin sözcükler içinde kaynaşmasına ne denir?|Telaffuz|Tonlama|Perde|Hacim|Telaffuz seslerin sözcükler içinde kaynaşmasıdır.
4|4|Stil|En çekici konuşma stili hangisidir?|Sohbet biçiminde olanı|Ezberden konuşma|Bağırarak konuşma|Monoton konuşma|En çekici stil sohbet biçiminde olanıdır.
4|4|Yüzde|İletişimde kelimelerin payı yüzde kaçtır?|%10|%30|%60|%50|Kelimeler %10 rol oynar.
4|4|Yüzde|İletişimde ses tonunun payı yüzde kaçtır?|%30|%10|%60|%90|Ses tonu %30 rol oynar.
4|4|Yüzde|İletişimde en büyük payı hangisi alır?|Beden dili|Kelimeler|Ses tonu|Yazı|Beden dili %60 ile en büyük payı alır.
4|4|Sözlü|Aşağıdakilerden hangisi sözlü iletişimin avantajıdır?|Eş zamanlı geri bildirim verilebilmesi|Kalıcı olması|Hiç unutulmaması|Yanlış anlaşılmaması|Sözlü iletişimde eş zamanlı geri bildirim verilebilir.
4|4|Sözlü|Sözlü iletişim hangi tür iletişim için uygun değildir?|Kalıcı ve uzun süreli iletişim|Hızlı bilgi verme|Soru sorma|Toplantı|Planlar ve stratejiler gibi kalıcı iletişimler için uygun değildir.
4|4|Sözlü|Söylenen bir kelimenin yanlış anlaşılma ihtimali yazıya göre nasıldır?|Daha yüksektir|Daha düşüktür|Aynıdır|Hiç yoktur|Sözlü iletişimde yanlış anlaşılma ihtimali daha yüksektir.
`;
