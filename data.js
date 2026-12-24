/* =========================================================
   SERİ DERSLER - GELİŞMİŞ VERİ DOSYASI (data.js)
   7. SINIF FEN BİLİMLERİ
   ÜNİTE 3: VÜCUDUMUZDAKİ SİSTEMLER
   ÜNİTE 4: IŞIĞIN KIRILMASI VE MERCEKLER

   Her ünitede:
   - Konu anlatımları (topic + videoUrl destekli)
   - Genişletilmiş test soruları (konu bazlı filtreyle uyumlu)
   - 20 klasik etkinlik + Eşleştirme + Boşluk Tamamlama
========================================================= */

function soru(q, options, answer, info, topic = "all") {
  return { q, options, answer, info, topic };
}

function etkinlik(title, prompt, options, answer, info, topic = "all") {
  return { title, prompt, options, answer, info, topic };
}

const SERI_DATA = {
  units: {

    /* =====================================================
       3. ÜNİTE: VÜCUDUMUZDAKİ SİSTEMLER
    ===================================================== */

    3: {
      emoji: "🫀",
      title: "Vücudumuzdaki Sistemler",
      description: "Vücudumuzun nasıl çalıştığını keşfet!",
      lessons: [

        {
          emoji: "🥗",
          title: "Sindirim Sistemi",
          topic: "sindirim",
          videoUrl: "",
          content: `
            <h2>🥗 Sindirim Sistemi</h2>
            <p>Yediğimiz besinlerin vücudumuz tarafından kullanılabilecek kadar küçük parçalara ayrılmasına <b>sindirim</b> denir.</p>

            <h3>🦷 Sindirim nerede başlar?</h3>
            <p>Sindirim ağızda başlar. Dişler besinleri küçük parçalara ayırır. Tükürük ise besinlerin yumuşamasına ve karbonhidratların kimyasal sindiriminin başlamasına yardımcı olur.</p>

            <h3>🍽️ Sindirim organları</h3>
            <ul>
              <li><b>Ağız:</b> Besinlerin çiğnendiği ve sindirimin başladığı yerdir.</li>
              <li><b>Yutak:</b> Besinlerin yemek borusuna geçmesini sağlar.</li>
              <li><b>Yemek borusu:</b> Besinleri mideye taşır.</li>
              <li><b>Mide:</b> Besinleri karıştırır ve özellikle proteinlerin sindirimine yardımcı olur.</li>
              <li><b>İnce bağırsak:</b> Sindirimin büyük bölümü tamamlanır ve besinlerin emilimi gerçekleşir.</li>
              <li><b>Kalın bağırsak:</b> Su ve bazı minerallerin emilmesini sağlar.</li>
              <li><b>Anüs:</b> Sindirilemeyen atıkların vücuttan atılmasını sağlar.</li>
            </ul>

            <h3>🧪 Yardımcı organlar</h3>
            <p><b>Karaciğer:</b> Safra üretir. Safra yağların fiziksel sindirimine yardımcı olur.</p>
            <p><b>Pankreas:</b> Sindirim enzimleri üretir.</p>

            <h3>💡 Sindirim çeşitleri</h3>
            <p><b>Mekanik sindirim:</b> Besinlerin fiziksel olarak küçük parçalara ayrılmasıdır. Çiğneme buna örnektir.</p>
            <p><b>Kimyasal sindirim:</b> Besinlerin enzimler yardımıyla yapı taşlarına ayrılmasıdır.</p>

            <h3>🌟 Sağlıklı sindirim için</h3>
            <ul>
              <li>Lifli besinler tüketmeliyiz.</li>
              <li>Yeterince su içmeliyiz.</li>
              <li>Yemekleri iyi çiğnemeliyiz.</li>
              <li>Düzenli hareket etmeliyiz.</li>
            </ul>
          `
        },

        {
          emoji: "❤️",
          title: "Dolaşım Sistemi",
          topic: "dolasim",
          videoUrl: "",
          content: `
            <h2>❤️ Dolaşım Sistemi</h2>
            <p>Dolaşım sistemi; kanın vücudumuzda taşınmasını sağlar. Hücrelere oksijen ve besin ulaştırır, atık maddelerin taşınmasına yardımcı olur.</p>

            <h3>🫀 Kalp</h3>
            <p>Kalp, kanı pompalayan kaslı organdır. Dört odacıktan oluşur: iki kulakçık ve iki karıncık.</p>

            <h3>🩸 Kan damarları</h3>
            <ul>
              <li><b>Atardamar:</b> Kanı kalpten uzaklaştırır.</li>
              <li><b>Toplardamar:</b> Kanı kalbe getirir.</li>
              <li><b>Kılcal damar:</b> Kan ile hücreler arasında madde alışverişini sağlar.</li>
            </ul>

            <h3>🩸 Kanın yapısı</h3>
            <ul>
              <li><b>Alyuvar:</b> Oksijen taşınmasında görevlidir.</li>
              <li><b>Akyuvar:</b> Vücudumuzu mikroplara karşı savunur.</li>
              <li><b>Kan pulcukları:</b> Kanın pıhtılaşmasına yardımcı olur.</li>
              <li><b>Plazma:</b> Kanın sıvı kısmıdır. Çeşitli maddelerin taşınmasını sağlar.</li>
            </ul>

            <h3>🔄 Kan dolaşımı</h3>
            <p><b>Küçük kan dolaşımı:</b> Kanın kalp ile akciğerler arasında dolaşmasıdır. Kan burada oksijen bakımından zenginleşir.</p>
            <p><b>Büyük kan dolaşımı:</b> Kanın kalp ile vücut arasında dolaşmasıdır. Hücrelere oksijen ve besin taşınır.</p>

            <h3>💚 Kalbimizi koruyalım!</h3>
            <ul>
              <li>Düzenli egzersiz yapmalıyız.</li>
              <li>Dengeli beslenmeliyiz.</li>
              <li>Aşırı tuz tüketiminden kaçınmalıyız.</li>
              <li>Yeterince dinlenmeliyiz.</li>
            </ul>
          `
        },

        {
          emoji: "🫁",
          title: "Solunum Sistemi",
          topic: "solunum",
          videoUrl: "",
          content: `
            <h2>🫁 Solunum Sistemi</h2>
            <p>Solunum sistemi vücudumuzun oksijen almasını ve karbondioksiti dışarı vermesini sağlar.</p>

            <h3>🌬️ Solunum organları</h3>
            <ul>
              <li><b>Burun:</b> Havayı temizler, ısıtır ve nemlendirir.</li>
              <li><b>Yutak:</b> Havanın solunum yoluna geçişinde görev alır.</li>
              <li><b>Gırtlak:</b> Havanın soluk borusuna geçmesini sağlar ve ses oluşumunda görev alır.</li>
              <li><b>Soluk borusu:</b> Havayı bronşlara iletir.</li>
              <li><b>Bronşlar:</b> Havayı akciğerlere taşır.</li>
              <li><b>Bronşçuklar:</b> Bronşların akciğer içindeki daha ince dallarıdır.</li>
              <li><b>Alveoller:</b> Oksijen ve karbondioksit alışverişinin gerçekleştiği hava kesecikleridir.</li>
              <li><b>Akciğerler:</b> Solunumun gerçekleştiği temel organlardır.</li>
            </ul>

            <h3>💨 Nefes alma</h3>
            <p>Nefes alırken diyafram kasılır ve düzleşir. Göğüs boşluğu genişler, hava akciğerlere girer.</p>

            <h3>💨 Nefes verme</h3>
            <p>Nefes verirken diyafram gevşer ve kubbeleşir. Göğüs boşluğu daralır, hava dışarı çıkar.</p>

            <h3>🔬 Gaz alışverişi</h3>
            <p>Alveollerde oksijen kana geçerken kandaki karbondioksit alveollere geçer ve nefes verme ile dışarı atılır.</p>

            <h3>🌱 Akciğerlerimizi koruyalım</h3>
            <ul>
              <li>Sigaradan uzak durmalıyız.</li>
              <li>Temiz hava bulunan ortamlarda bulunmalıyız.</li>
              <li>Düzenli hareket etmeliyiz.</li>
            </ul>
          `
        },

        {
          emoji: "💧",
          title: "Boşaltım Sistemi",
          topic: "bosaltim",
          videoUrl: "",
          content: `
            <h2>💧 Boşaltım Sistemi</h2>
            <p>Hücrelerimiz çalışırken atık maddeler oluşturur. Bu atıkların vücuttan uzaklaştırılmasına boşaltım denir.</p>

            <h3>🫘 Boşaltım organları</h3>
            <ul>
              <li><b>Böbrekler:</b> Kanı süzer ve idrar oluşumunu sağlar.</li>
              <li><b>Üreter:</b> İdrarı böbreklerden mesaneye taşır.</li>
              <li><b>Mesane:</b> İdrarı geçici olarak depolar.</li>
              <li><b>Üretra:</b> İdrarın vücut dışına atılmasını sağlar.</li>
            </ul>

            <h3>💧 İdrar nasıl oluşur?</h3>
            <p>Böbrekler kanı süzer. Atık maddeler ve fazla su kullanılarak idrar oluşturulur. İdrar üreterlerden mesaneye gelir ve üretra yoluyla dışarı atılır.</p>

            <h3>🌡️ Boşaltıma yardımcı organlar</h3>
            <ul>
              <li><b>Deri:</b> Terleme ile su ve bazı tuzların atılmasına yardımcı olur.</li>
              <li><b>Akciğerler:</b> Karbondioksit ve su buharını dışarı verir.</li>
              <li><b>Karaciğer:</b> Bazı zararlı maddelerin işlenmesinde görev alır.</li>
            </ul>

            <h3>💚 Böbreklerimizi koruyalım</h3>
            <ul>
              <li>Yeterli su içmeliyiz.</li>
              <li>Aşırı tuz tüketmemeliyiz.</li>
              <li>Sağlıklı beslenmeliyiz.</li>
              <li>İdrarımızı uzun süre tutmamalıyız.</li>
            </ul>
          `
        }

      ],

      matchingPairs: [
        ["Ağız", "Sindirim başlar"],
        ["İnce bağırsak", "Emilim merkezi"],
        ["Böbrek", "Kanı süzer"],
        ["Alveol", "Gaz alışverişi"],
        ["Karaciğer", "Safra üretir"],
        ["Mesane", "İdrarı depolar"]
      ],

      fillBlanks: [
        { prompt: "Safra sıvısını ______ üretir.", answer: "karaciğer" },
        { prompt: "İdrar geçici olarak ______ depolanır.", answer: "mesane" },
        { prompt: "İdrarı böbrekten mesaneye ______ taşır.", answer: "üreter" },
        { prompt: "Gaz alışverişi akciğerlerdeki ______ gerçekleşir.", answer: "alveol" }
      ],

      questions: [

        soru("Sindirim nerede başlar?", ["Midede", "Ağızda", "İnce bağırsakta", "Kalın bağırsakta"], 1, "Sindirim ağızda başlar. Dişler mekanik sindirim yapar, tükürük de kimyasal sindirime yardımcı olur.", "sindirim"),
        soru("Yemek borusunun görevi nedir?", ["Kanı taşımak", "Besinleri mideye iletmek", "İdrar oluşturmak", "Oksijen taşımak"], 1, "Yemek borusu yutulan besinleri mideye taşır.", "sindirim"),
        soru("Kalın bağırsağın temel görevlerinden biri hangisidir?", ["Oksijen taşımak", "Su emilimini sağlamak", "Kan pompalamak", "Safra üretmek"], 1, "Kalın bağırsakta su ve minerallerin bir kısmı emilir.", "sindirim"),
        soru("Pankreas sindirime nasıl yardımcı olur?", ["Enzim üretir", "Kanı pompalar", "Havayı temizler", "İdrarı depolar"], 0, "Pankreas sindirimde görev alan enzimleri üretir.", "sindirim"),
        soru("Toplardamarların görevi nedir?", ["Kanı kalpten uzaklaştırmak", "Kanı kalbe taşımak", "Besinleri parçalamak", "Hava taşımak"], 1, "Toplardamarlar kanı vücuttan kalbe geri taşır.", "dolasim"),
        soru("Kan pulcuklarının görevi nedir?", ["Oksijen taşımak", "Savunma yapmak", "Kanı pıhtılaştırmak", "Besinleri sindirmek"], 2, "Kan pulcukları yaralanmalarda kanın pıhtılaşmasına yardımcı olur.", "dolasim"),
        soru("Kan plazması nedir?", ["Kanın sıvı kısmı", "Bir damar çeşidi", "Kalbin bir bölümü", "Bir sindirim enzimi"], 0, "Plazma kanın sıvı kısmıdır ve çeşitli maddelerin taşınmasını sağlar.", "dolasim"),
        soru("Koştuğumuzda kalbimizin daha hızlı çalışmasının nedeni nedir?", ["Vücudun daha fazla oksijene ihtiyaç duyması", "Sindirim durması", "Böbreklerin çalışmaması", "Gözlerin daha iyi görmesi"], 0, "Hareket sırasında kaslar daha fazla oksijen ve besine ihtiyaç duyar.", "dolasim"),
        soru("Soluk borusundan sonra hava hangi yapılara geçer?", ["Bronşlara", "Mideye", "Böbreklere", "Yemek borusuna"], 0, "Soluk borusu havayı bronşlara iletir.", "solunum"),
        soru("Bronşların görevi nedir?", ["Besinleri taşımak", "Havayı akciğerlere iletmek", "Kanı süzmek", "İdrarı depolamak"], 1, "Bronşlar havanın akciğerlere ulaşmasını sağlar.", "solunum"),
        soru("Nefes verirken diyafram ne yapar?", ["Kasılır ve düzleşir", "Gevşer", "Hiç hareket etmez", "Kalınlaşır"], 1, "Nefes verirken diyafram gevşer ve göğüs boşluğu daralır.", "solunum"),
        soru("Böbreklerin temel görevi nedir?", ["Kanı süzmek", "Havayı nemlendirmek", "Besinleri çiğnemek", "Kanı pompalamak"], 0, "Böbrekler kanı süzer ve idrar oluşumunu sağlar.", "bosaltim"),
        soru("İdrar hangi yapıdan vücut dışına atılır?", ["Üreter", "Üretra", "Mesane", "Böbrek"], 1, "Üretra idrarın vücut dışına atılmasını sağlar.", "bosaltim"),
        soru("Terleme hangi organımızın boşaltıma yardımcı olduğunu gösterir?", ["Deri", "Mide", "Kalp", "Pankreas"], 0, "Deri terleme yoluyla su ve bazı tuzların atılmasına katkı sağlar.", "bosaltim"),
        soru("Sağlıklı bir sindirim sistemi için hangisi yapılmalıdır?", ["Az su içmek", "Yemekleri hızlı yutmak", "Lifli besinler tüketmek", "Sürekli hareketsiz kalmak"], 2, "Lifli besinler ve yeterli su tüketimi sindirim sisteminin sağlıklı çalışmasına yardımcı olur.", "sindirim"),

        soru("Mekanik sindirime örnek hangisidir?", ["Besinlerin çiğnenmesi", "Besinlerin kana geçmesi", "Oksijen taşınması", "İdrar oluşumu"], 0, "Çiğneme besinleri fiziksel olarak küçük parçalara ayırır.", "sindirim"),
        soru("Safra hangi organ tarafından üretilir?", ["Pankreas", "Karaciğer", "Mide", "Böbrek"], 1, "Safra karaciğerde üretilir ve yağların fiziksel sindirimine yardımcı olur.", "sindirim"),
        soru("Besinlerin emiliminin büyük bölümü nerede gerçekleşir?", ["Ağız", "Mide", "İnce bağırsak", "Yemek borusu"], 2, "İnce bağırsak besinlerin emiliminin büyük bölümünün gerçekleştiği organdır.", "sindirim"),
        soru("Kalbin temel görevi nedir?", ["Kanı pompalamak", "Besinleri sindirmek", "Hava üretmek", "İdrar depolamak"], 0, "Kalp kanı damarlar aracılığıyla vücuda pompalar.", "dolasim"),
        soru("Atardamarlar kanı nereye taşır?", ["Kalbe", "Kalpten uzaklaştırır", "Mideye", "Akciğer dışına"], 1, "Atardamarlar kanı kalpten uzaklaştırır.", "dolasim"),
        soru("Akyuvarların görevi nedir?", ["Oksijen taşımak", "Vücudu mikroplara karşı savunmak", "Kanı pıhtılaştırmak", "Besinleri parçalamak"], 1, "Akyuvarlar bağışıklık sisteminde görev alır.", "dolasim"),
        soru("Kılcal damarların önemli görevi nedir?", ["Kanı pompalamak", "Madde alışverişini sağlamak", "İdrar üretmek", "Besinleri çiğnemek"], 1, "Kılcal damarlarda kan ve hücreler arasında madde alışverişi gerçekleşir.", "dolasim"),
        soru("Küçük kan dolaşımı hangi iki yapı arasında gerçekleşir?", ["Kalp ve akciğerler", "Kalp ve tüm vücut", "Mide ve bağırsak", "Böbrek ve mesane"], 0, "Küçük kan dolaşımı kalp ile akciğerler arasındadır.", "dolasim"),
        soru("Gaz alışverişi akciğerlerde nerede gerçekleşir?", ["Bronşlarda", "Alveollerde", "Soluk borusunda", "Burunda"], 1, "Alveoller oksijen ve karbondioksit alışverişinin gerçekleştiği hava kesecikleridir.", "solunum"),
        soru("Nefes alırken diyafram nasıl hareket eder?", ["Gevşer ve kubbeleşir", "Kasılır ve düzleşir", "Hareketsiz kalır", "Yukarı çıkar"], 1, "Nefes alırken diyafram kasılır ve düzleşerek göğüs boşluğunu genişletir.", "solunum"),
        soru("Burunun solunumdaki görevlerinden biri nedir?", ["Kanı pompalamak", "Havayı temizlemek ve nemlendirmek", "Besinleri emmek", "İdrar oluşturmak"], 1, "Burun havayı temizler, ısıtır ve nemlendirir.", "solunum"),
        soru("İdrar hangi organda geçici olarak depolanır?", ["Böbrek", "Üreter", "Mesane", "Üretra"], 2, "Mesane idrarı geçici olarak depolar.", "bosaltim"),
        soru("Böbreklerden mesaneye idrarı hangi yapı taşır?", ["Üretra", "Üreter", "Bronş", "Yemek borusu"], 1, "Üreter idrarı böbreklerden mesaneye taşır.", "bosaltim"),
        soru("Akciğerler boşaltıma hangi maddeleri vererek yardımcı olur?", ["Oksijen ve besin", "Karbondioksit ve su buharı", "Kan ve mineral", "Protein ve yağ"], 1, "Akciğerler karbondioksit ve su buharını dışarı verir.", "bosaltim"),
        soru("Büyük kan dolaşımının görevi nedir?", ["Kanı yalnızca akciğerlere taşımak", "Kanı kalp ile vücut arasında dolaştırmak", "Besinleri midede parçalamak", "İdrar oluşturmak"], 1, "Büyük kan dolaşımı kalp ile vücut arasında gerçekleşir.", "dolasim"),

        /* Ek Boşaltım & Sistem Soruları */
        soru("Aşağıdakilerden hangisi boşaltım sisteminin temel organı değildir?", ["Böbrek", "Üreter", "Mesane", "Yemek borusu"], 3, "Yemek borusu sindirim sistemine aittir.", "bosaltim"),
        soru("İdrar oluşumu sırasında kan nerede süzülür?", ["Mesanede", "Böbreklerde", "Üretrada", "Deride"], 1, "Kanı süzüp idrar oluşturan organ böbreklerdir.", "bosaltim"),
        soru("Karaciğer boşaltıma nasıl katkı sağlar?", ["İdrarı depolar", "Zararlı maddelerin etkisini azaltır", "Oksijen taşır", "Ter üretir"], 1, "Karaciğer bazı zararlı maddeleri daha az zararlı hale getirir.", "bosaltim"),
        soru("Fazla su içtiğimizde idrar miktarı nasıl değişir?", ["Azalır", "Artar", "Değişmez", "Sıfırlanır"], 1, "Fazla su tüketildiğinde böbrekler fazla suyu idrarla uzaklaştırır.", "bosaltim"),
        soru("Kimyasal sindirimde hangi yapılar görev alır?", ["Dişler", "Enzimler", "Kemikler", "Tırnaklar"], 1, "Kimyasal sindirim enzimler yardımıyla gerçekleşir.", "sindirim"),
        soru("Proteinlerin kimyasal sindirimi nerede başlar?", ["Ağızda", "Midede", "Kalın bağırsakta", "Yutakta"], 1, "Proteinlerin kimyasal sindirimi midede başlar.", "sindirim"),
        soru("Alyuvarların kırmızı görünmesini sağlayan yapı nedir?", ["Safra", "Hemoglobin", "Üre", "Plazma"], 1, "Alyuvarlardaki hemoglobin oksijen taşınmasını sağlar.", "dolasim"),
        soru("Soluk borusundaki mukus ve tüycükler ne işe yarar?", ["Kan üretir", "Toz ve mikropları tutar", "İdrar süzer", "Safra salgılar"], 1, "Soluk borusu içindeki yapı havayı temizlemeye yardımcı olur.", "solunum"),
        soru("İdrar yolu enfeksiyonunu önlemek için hangisi doğrudur?", ["Az su içmek", "İdrarı uzun süre tutmak", "Hijyene ve su tüketimine dikkat etmek", "Aşırı tuzlu yemek"], 2, "Yeterli su ve hijyen böbrek ve idrar yollarını korur.", "bosaltim"),
        soru("Hangisi boşaltım sisteminin izlediği doğru sıradır?", ["Böbrek → Üreter → Mesane → Üretra", "Mesane → Böbrek → Üreter → Üretra", "Böbrek → Üretra → Mesane → Üreter", "Üreter → Böbrek → Üretra → Mesane"], 0, "İdrar böbrekte oluşur, üreterle mesaneye gider ve üretradan atılır.", "bosaltim"),
        soru("Deri boşaltımda hangi görevi üstlenir?", ["Safra üretir", "Terleme ile su ve tuz atar", "Oksijen depolar", "Kanı pompalar"], 1, "Terleme derinin boşaltıma yardımcı görevidir.", "bosaltim"),
        soru("Kanın vücutta tek yönlü akmasını sağlayan yapılar hangisidir?", ["Kalpteki kapakçıklar", "Alveoller", "Üreterler", "Kirpikler"], 0, "Kalpteki kapakçıklar kanın geri kaçmasını engeller.", "dolasim")

      ],

      activities: [

        etkinlik("Sindirim Yolculuğu", "Besinlerin ilk girdiği sindirim organı hangisidir?", ["Ağız", "Mide", "İnce bağırsak"], 0, "Besinler sindirim sistemine ağızdan girer.", "sindirim"),
        etkinlik("Yemek Borusu Görevi", "Yemek borusu besinleri nereye taşır?", ["Akciğere", "Mideye", "Kalbe"], 1, "Yemek borusu besinleri mideye iletir.", "sindirim"),
        etkinlik("Bağırsak Uzmanı", "Su emiliminin gerçekleştiği organ hangisidir?", ["Kalın bağırsak", "Yemek borusu", "Yutak"], 0, "Kalın bağırsakta su ve minerallerin bir kısmı emilir.", "sindirim"),
        etkinlik("Pankreas Bilgisi", "Pankreas ne üretir?", ["Sindirime yardımcı enzimler", "Oksijen", "İdrar"], 0, "Pankreas sindirim enzimleri üretir.", "sindirim"),
        etkinlik("Damarları Tanı", "Kanı kalpten uzaklaştıran damar hangisidir?", ["Toplardamar", "Atardamar", "Kılcal damar"], 1, "Atardamarlar kanı kalpten vücuda taşır.", "dolasim"),
        etkinlik("Kan Pulcukları", "Kan pulcukları hangi olayda görev alır?", ["Pıhtılaşma", "Oksijen taşıma", "Sindirim"], 0, "Kan pulcukları kanın pıhtılaşmasına yardımcı olur.", "dolasim"),
        etkinlik("Kan Plazması", "Plazma kanın hangi bölümüdür?", ["Sıvı bölümü", "Katı kemiği", "Bir damar"], 0, "Plazma kanın sıvı kısmıdır.", "dolasim"),
        etkinlik("Koşu Zamanı", "Koşarken kalp neden hızlanır?", ["Kaslar daha fazla oksijene ihtiyaç duyar", "Sindirim biter", "Gözler büyür"], 0, "Kasların artan oksijen ihtiyacı nedeniyle kalp daha hızlı çalışır.", "dolasim"),
        etkinlik("Bronş Dedektifi", "Bronşlar hangi organla bağlantılıdır?", ["Akciğerler", "Mide", "Böbrekler"], 0, "Bronşlar havayı akciğerlere taşır.", "solunum"),
        etkinlik("Diyafram Hareketi", "Nefes verirken diyafram ne yapar?", ["Gevşer", "Kasılıp düzleşir", "Hareketsiz kalır"], 0, "Nefes verirken diyafram gevşer.", "solunum"),
        etkinlik("Böbrek Görevi", "Böbrekler hangi sıvıyı oluşturur?", ["Tükürük", "İdrar", "Safra"], 1, "Böbrekler kanı süzerek idrar oluşturur.", "bosaltim"),
        etkinlik("Terleme Bilgisi", "Terleme hangi organımızla gerçekleşir?", ["Deri", "Kalp", "Mide"], 0, "Deri terleme yoluyla bazı atık maddelerin uzaklaştırılmasına yardımcı olur.", "bosaltim"),

        etkinlik("Mekanik Sindirim", "Besinleri dişlerimizle parçalamak hangi sindirim çeşididir?", ["Kimyasal", "Mekanik", "Dolaşım"], 1, "Çiğneme fiziksel parçalanma olduğu için mekanik sindirimdir.", "sindirim"),
        etkinlik("Karaciğer Görevi", "Safrayı hangi organ üretir?", ["Karaciğer", "Mide", "Kalp"], 0, "Karaciğer safra üretir.", "sindirim"),
        etkinlik("Kalbin Görevi", "Kalp ne işe yarar?", ["Kanı pompalar", "Besinleri sindirir", "Havayı süzer"], 0, "Kalp kanı vücuda pompalar.", "dolasim"),
        etkinlik("Akyuvar Takımı", "Akyuvarlar vücudumuzu neye karşı korur?", ["Mikroplara", "Güneş ışığına", "Sese"], 0, "Akyuvarlar mikroplara karşı savunmada görev alır.", "dolasim"),
        etkinlik("Alveol Keşfi", "Akciğerlerde gaz alışverişi nerede gerçekleşir?", ["Alveoller", "Yemek borusu", "Mide"], 0, "Alveollerde oksijen ve karbondioksit alışverişi gerçekleşir.", "solunum"),
        etkinlik("Nefes Alma", "Nefes alırken diyafram ne yapar?", ["Kasılır ve düzleşir", "Gevşer", "Hareketsiz kalır"], 0, "Diyafram kasılarak düzleşir ve göğüs boşluğunu genişletir.", "solunum"),
        etkinlik("Mesane Bilgisi", "İdrar nerede depolanır?", ["Mesane", "Üretra", "Akciğer"], 0, "Mesane idrarı geçici olarak depolar.", "bosaltim"),
        etkinlik("Üreter Görevi", "Üreter idrarı nereye taşır?", ["Böbrekten mesaneye", "Mesaneden dışarı", "Akciğere"], 0, "Üreter böbreklerden mesaneye idrar taşır.", "bosaltim")

      ]
    },

    /* =====================================================
       4. ÜNİTE: IŞIĞIN KIRILMASI VE MERCEKLER
    ===================================================== */

    4: {
      emoji: "🔎",
      title: "Işığın Kırılması ve Mercekler",
      description: "Işığın gizemli yolculuğunu keşfet!",
      lessons: [

        {
          emoji: "🌈",
          title: "Işığın Kırılması",
          topic: "kirilma",
          videoUrl: "",
          content: `
            <h2>🌈 Işığın Kırılması</h2>
            <p>Işık bir saydam ortamdan başka bir saydam ortama geçerken hızı değişebilir. Bu değişim sonucunda ışığın doğrultusunun değişmesine <b>ışığın kırılması</b> denir.</p>

            <h3>🥛 Günlük hayattan örnekler</h3>
            <ul>
              <li>Su dolu bardaktaki kalemin kırıkmış gibi görünmesi.</li>
              <li>Havuzun olduğundan daha sığ görünmesi.</li>
              <li>Suyun içindeki cisimlerin yerinin farklı algılanması.</li>
            </ul>

            <h3>📐 Normal nedir?</h3>
            <p>Işığın yüzeye geldiği noktadan yüzeye dik çizilen hayalî çizgiye <b>normal</b> denir.</p>

            <h3>💡 Kırılma kuralları</h3>
            <ul>
              <li>Işık az yoğun ortamdan çok yoğun ortama geçerken normale yaklaşır.</li>
              <li>Işık çok yoğun ortamdan az yoğun ortama geçerken normalden uzaklaşır.</li>
              <li>Işık yüzeye dik gelirse doğrultusunu değiştirmeden ilerler.</li>
            </ul>

            <h3>🔬 Unutma!</h3>
            <p>Işık farklı ortamlarda farklı hızlarda ilerler. Kırılmanın temel nedeni ışığın hızının değişmesidir.</p>
          `
        },

        {
          emoji: "🔍",
          title: "İnce ve Kalın Kenarlı Mercekler",
          topic: "mercek",
          videoUrl: "",
          content: `
            <h2>🔍 Mercekler</h2>
            <p>Mercekler ışığın kırılması olayından yararlanılarak yapılmış saydam optik araçlardır.</p>

            <h3>🔎 İnce kenarlı mercek</h3>
            <ul>
              <li>Ortası kenarlarından daha kalındır.</li>
              <li>Işık ışınlarını bir noktada toplamaya yardımcı olur.</li>
              <li>Yakınsak mercek olarak da bilinir.</li>
              <li>Büyüteçlerde ve bazı gözlüklerde kullanılır.</li>
            </ul>

            <h3>🔭 Kalın kenarlı mercek</h3>
            <ul>
              <li>Ortası kenarlarından daha incedir.</li>
              <li>Işık ışınlarını dağıtır.</li>
              <li>Iraksak mercek olarak da bilinir.</li>
              <li>Miyop gözlüğünde kullanılır.</li>
            </ul>

            <h3>📷 Merceklerin kullanıldığı araçlar</h3>
            <ul>
              <li>Fotoğraf makinesi</li>
              <li>Dürbün</li>
              <li>Mikroskop</li>
              <li>Teleskop</li>
              <li>Büyüteç</li>
              <li>Gözlük</li>
            </ul>

            <h3>⭐ Akılda tut!</h3>
            <p><b>İnce kenarlı = Yakınsak = Işınları toplar.</b></p>
            <p><b>Kalın kenarlı = Iraksak = Işınları dağıtır.</b></p>
          `
        },

        {
          emoji: "👁️",
          title: "Gözümüz ve Görme",
          topic: "goz",
          videoUrl: "",
          content: `
            <h2>👁️ Gözümüz ve Görme</h2>
            <p>Gözümüz çevremizdeki ışığı algılayarak görmemizi sağlayan duyu organımızdır.</p>

            <h3>👀 Gözün yapıları</h3>
            <ul>
              <li><b>Kornea:</b> Işığın göze girmesini sağlar ve kırılmasına yardımcı olur.</li>
              <li><b>İris:</b> Gözün renkli kısmıdır. Göz bebeğinin büyüklüğünü ayarlar.</li>
              <li><b>Göz bebeği:</b> Işığın göze girdiği açıklıktır.</li>
              <li><b>Göz merceği:</b> Işığı retinaya odaklar.</li>
              <li><b>Retina:</b> Işığı algılayan duyu hücrelerini içerir.</li>
              <li><b>Görme siniri:</b> Görme ile ilgili sinyalleri beyne taşır.</li>
            </ul>

            <h3>💡 Nasıl görürüz?</h3>
            <p>Işık korneadan ve göz bebeğinden geçer. Göz merceği ışığı retinaya odaklar. Retinada oluşan sinyaller görme siniriyle beyne iletilir.</p>

            <h3>🕶️ Göz sağlığımız</h3>
            <ul>
              <li>Kitap okurken uygun mesafeyi korumalıyız.</li>
              <li>Yeterli ışıkta çalışmalıyız.</li>
              <li>Ekran karşısında düzenli molalar vermeliyiz.</li>
              <li>Gözlerimizi kirli ellerimizle ovuşturmamalıyız.</li>
            </ul>
          `
        },

        {
          emoji: "🔭",
          title: "Merceklerin Günlük Hayattaki Kullanımı",
          topic: "araclar",
          videoUrl: "",
          content: `
            <h2>🔭 Mercekler Nerelerde Kullanılır?</h2>
            <p>Mercekler, ışığı kırma özellikleri sayesinde birçok teknolojik araçta kullanılır.</p>

            <h3>📷 Fotoğraf makinesi</h3>
            <p>Mercek, görüntü oluşturmak için ışığı algılayıcı üzerine odaklar.</p>

            <h3>🔬 Mikroskop</h3>
            <p>Çok küçük cisimleri büyüterek incelememizi sağlar.</p>

            <h3>🔭 Teleskop</h3>
            <p>Uzaktaki gök cisimlerini gözlemlememize yardımcı olur.</p>

            <h3>🕶️ Gözlük</h3>
            <p>Gözlüklerde kullanılan mercekler bazı görme kusurlarının düzeltilmesine yardımcı olur.</p>

            <h3>🔎 Büyüteç</h3>
            <p>Küçük yazıları ve cisimleri daha büyük görmemizi sağlar.</p>

            <h3>⭐ Bilgi kutusu</h3>
            <p>Mercekler saydam maddelerden yapılır ve ışığın kırılması ilkesinden yararlanır.</p>
          `
        }

      ],

      matchingPairs: [
        ["İnce kenarlı", "Işınları toplar"],
        ["Kalın kenarlı", "Işınları dağıtır"],
        ["Retina", "Işığı algılar"],
        ["Görme siniri", "Beyne sinyal taşır"],
        ["Kornea", "Saydam ön tabaka"],
        ["İris", "Göz bebeğini ayarlar"]
      ],

      fillBlanks: [
        { prompt: "Miyop düzeltmede ______ kenarlı mercek kullanılır.", answer: "kalın" },
        { prompt: "Gözün renkli kısmına ______ denir.", answer: "iris" },
        { prompt: "İnce kenarlı merceğin diğer adı ______ mercektir.", answer: "yakınsak" },
        { prompt: "Işık çok yoğundan az yoğuna geçerken normalden ______.", answer: "uzaklaşır" }
      ],

      questions: [

        soru("Işığın kırılmasının temel nedeni nedir?", ["Ortam değişince hızının değişmesi", "Işığın kaybolması", "Sesin artması", "Cisimlerin hareket etmesi"], 0, "Işık farklı saydam ortamlarda farklı hızlarda ilerleyebilir. Bu hız değişimi kırılmaya neden olur.", "kirilma"),
        soru("Işık çok yoğun ortamdan az yoğun ortama geçerken nasıl kırılır?", ["Normale yaklaşır", "Normalden uzaklaşır", "Yok olur", "Daima geri döner"], 1, "Çok yoğun ortamdan az yoğun ortama geçen ışık normalden uzaklaşır.", "kirilma"),
        soru("Işığın kırılması hangi ortamlarda gerçekleşebilir?", ["Saydam ortamlarda", "Sadece opak cisimlerde", "Sadece karanlıkta", "Sadece aynalarda"], 0, "Işığın kırılması saydam ortamlar arasında gerçekleşebilir.", "kirilma"),
        soru("İnce kenarlı merceğin diğer adı nedir?", ["Iraksak mercek", "Yakınsak mercek", "Düzlem ayna", "Opak mercek"], 1, "İnce kenarlı mercek ışınları topladığı için yakınsak mercek olarak adlandırılır.", "mercek"),
        soru("Kalın kenarlı merceğin diğer adı nedir?", ["Yakınsak mercek", "Iraksak mercek", "Düzlem cam", "Prizma"], 1, "Kalın kenarlı mercek ışınları dağıtır ve ıraksak mercek olarak bilinir.", "mercek"),
        soru("İnce kenarlı merceğin ortası nasıldır?", ["İncedir", "Kalındır", "Düzdür", "Boştur"], 1, "İnce kenarlı merceğin ortası kenarlarına göre daha kalındır.", "mercek"),
        soru("Kalın kenarlı merceğin kenarları nasıldır?", ["Ortadan daha incedir", "Ortadan daha kalındır", "Tamamen düzdür", "Saydam değildir"], 1, "Kalın kenarlı merceğin kenarları ortasına göre daha kalındır.", "mercek"),
        soru("Gözlüklerde mercek kullanılmasının amacı nedir?", ["Görmeyi düzeltmeye yardımcı olmak", "İşitmeyi artırmak", "Ses üretmek", "Vücut sıcaklığını ölçmek"], 0, "Gözlük mercekleri bazı görme kusurlarının düzeltilmesine yardımcı olur.", "araclar"),
        soru("Fotoğraf makinesinde mercek ne işe yarar?", ["Görüntü oluşturmak için ışığı odaklar", "Ses kaydeder", "Sıcaklığı ölçer", "Elektrik üretir"], 0, "Fotoğraf makinesi merceği ışığı algılayıcı üzerine odaklar.", "araclar"),
        soru("Göz bebeğinin büyüklüğünü hangi yapı ayarlar?", ["İris", "Retina", "Görme siniri", "Kornea"], 0, "İris göz bebeğinin büyüklüğünü ayarlayarak göze giren ışık miktarını düzenler.", "goz"),
        soru("Göz merceğinin görevi nedir?", ["Işığı retinaya odaklamak", "Kanı pompalamak", "Sesleri algılamak", "Gözyaşı üretmek"], 0, "Göz merceği ışığı kırarak retina üzerine odaklar.", "goz"),
        soru("Görme sinirinin görevi nedir?", ["Sinyalleri beyne taşımak", "Işığı üretmek", "Gözün rengini belirlemek", "Göz bebeğini kapatmak"], 0, "Görme siniri retinada oluşan sinyalleri beyne iletir.", "goz"),
        soru("Retina hangi görevi yapar?", ["Işığı algılar", "Kanı süzer", "Havayı temizler", "Besinleri sindirir"], 0, "Retina ışığı algılayan duyu hücrelerini içerir.", "goz"),
        soru("Işığın yüzeye dik geldiği durumda kırılma doğrultusu nasıl değişir?", ["Doğrultu değişmez", "Daima 90 derece döner", "Geri yansır", "Tamamen kaybolur"], 0, "Işık yüzeye dik gelirse doğrultu değiştirmeden ilerler.", "kirilma"),
        soru("Uzak cisimleri daha yakından görmek için kullanılan araç hangisidir?", ["Dürbün", "Termometre", "Mikrofon", "Terazi"], 0, "Dürbün uzaktaki cisimleri daha yakından görmemizi sağlar.", "araclar"),

        soru("Işık az yoğun ortamdan çok yoğun ortama geçerken ne yapar?", ["Normalden uzaklaşır", "Normale yaklaşır", "Yok olur", "Geri döner"], 1, "Az yoğun ortamdan çok yoğun ortama geçen ışık normale yaklaşır.", "kirilma"),
        soru("Işığın yüzeye dik gelmesi durumunda ne olur?", ["Doğrultu değiştirmeden ilerler", "Tamamen kaybolur", "Daima yansır", "Sola döner"], 0, "Işık dik geldiğinde kırılma doğrultusu değişmez.", "kirilma"),
        soru("Suda bulunan kalemin kırık gibi görünmesi hangi olayla açıklanır?", ["Yansıma", "Kırılma", "Sesin yayılması", "Gölge oluşumu"], 1, "Su ve hava arasında ışığın kırılması kalemin farklı görünmesine neden olur.", "kirilma"),
        soru("Işık ışınlarını dağıtan mercek hangisidir?", ["İnce kenarlı", "Kalın kenarlı", "Yakınsak", "Düzlem ayna"], 1, "Kalın kenarlı mercek ışınları dağıtır.", "mercek"),
        soru("Büyüteçte hangi mercek kullanılır?", ["Kalın kenarlı", "İnce kenarlı", "Düzlem ayna", "Opak cam"], 1, "Büyüteçlerde ince kenarlı mercek kullanılır.", "mercek"),
        soru("Miyop göz kusurunun düzeltilmesinde hangi mercek kullanılır?", ["İnce kenarlı", "Kalın kenarlı", "Düzlem ayna", "Merceksiz cam"], 1, "Miyop göz kusurunun düzeltilmesinde kalın kenarlı mercek kullanılır.", "mercek"),
        soru("Gözün renkli kısmına ne denir?", ["Retina", "İris", "Kornea", "Görme siniri"], 1, "İris gözün renkli kısmıdır.", "goz"),
        soru("Gözde ışığı algılayan tabaka hangisidir?", ["İris", "Retina", "Göz bebeği", "Göz kapağı"], 1, "Retina ışığı algılayan duyu hücrelerini içerir.", "goz"),
        soru("Gözde ışık hangi yapıdan geçerek içeri girer?", ["Göz bebeği", "Görme siniri", "Göz kapağı", "Kirpik"], 0, "Işık göz bebeğinden geçerek gözün içine girer.", "goz"),
        soru("Kornea hangi duyu organımızda bulunur?", ["Kulak", "Göz", "Burun", "Dil"], 1, "Kornea gözün ön kısmında bulunan saydam tabakadır.", "goz"),
        soru("Mikroskop hangi amaçla kullanılır?", ["Çok küçük cisimleri incelemek", "Sıcaklığı ölçmek", "Ses kaydetmek", "Ağırlık ölçmek"], 0, "Mikroskop küçük cisimleri büyüterek incelememizi sağlar.", "araclar"),
        soru("Teleskop hangi cisimleri gözlemlemeye yardımcı olur?", ["Çok küçük hücreleri", "Uzak gök cisimlerini", "Ses dalgalarını", "Yer altı sularını"], 1, "Teleskop uzak gök cisimlerini gözlemlemek için kullanılır.", "araclar"),
        soru("İnce kenarlı merceğin ortası kenarlarına göre nasıldır?", ["Daha incedir", "Daha kalındır", "Aynı kalınlıktadır", "Opaktır"], 1, "İnce kenarlı merceğin ortası kenarlarından daha kalındır.", "mercek"),
        soru("Kalın kenarlı merceğin ortası kenarlarına göre nasıldır?", ["Daha kalındır", "Daha incedir", "Aynı kalınlıktadır", "Işığı geçirmez"], 1, "Kalın kenarlı merceğin ortası kenarlarından daha incedir.", "mercek"),
        soru("Görme siniri hangi organa bilgi taşır?", ["Kalbe", "Beyne", "Akciğere", "Mideye"], 1, "Görme siniri görme ile ilgili sinyalleri beyne iletir.", "goz"),

        /* Ek Mercek, Kırılma ve Göz Soruları */
        soru("Işık ışınlarını tek bir noktada odaklayan mercek hangisidir?", ["Kalın kenarlı mercek", "İnce kenarlı mercek", "Düzlem ayna", "Siyah cam"], 1, "İnce kenarlı mercek ışınları bir noktada toplar.", "mercek"),
        soru("Hangisi kırılma olayının günlük hayattaki sonucu değildir?", ["Kalemin kırık görünmesi", "Havuzun sığ görünmesi", "Gökkuşağı oluşumu", "Göz kapağının kapanması"], 3, "Göz kapağının kapanması refleks/koruma hareketidir.", "kirilma"),
        soru("Hangi ortamın kırıcılık indisi genellikle sudan küçüktür?", ["Cam", "Hava", "Elmas", "Kristal"], 1, "Hava sudan daha az yoğundur.", "kirilma"),
        soru("Göz merceğinin kalınlığı değiştiğinde ne olur?", ["Odak uzaklığı değişir", "Göz rengi değişir", "Görme siniri kopar", "Kornea opaklaşır"], 0, "Göz merceği uyum yaparak farklı uzaklıklardaki cisimleri netleştirir.", "goz"),
        soru("Büyüteçle bakılan yazılar nasıl görünür?", ["Daha küçük ve silik", "Daha büyük", "Tamamen siyah", "Görünmez"], 1, "İnce kenarlı mercek görevli büyüteç cisimleri büyütür.", "mercek"),
        soru("Dürbün ve teleskopun ortak özelliği nedir?", ["Ses yükseltmek", "Merceklerle uzaktaki cisimleri yaklaştırmak", "Sıcaklık ölçmek", "Kan basıncı ölçmek"], 1, "İkisi de optik sistemlerle uzak görüntüleri büyütür.", "araclar"),
        soru("Normal çizgisi yüzeye göre nasıl konumlanır?", ["Paralel", "Dik (90°)", "Ters", "Teğet"], 1, "Normal, ışığın çarptığı noktada yüzeye dik çizilir.", "kirilma"),
        soru("Göz bebeği karanlık ortamda nasıl davranır?", ["Küçülür", "Büyür", "Kapanır", "Renk değiştirir"], 1, "Daha fazla ışık alabilmek için göz bebeği büyür.", "goz"),
        soru("Göz bebeği aydınlık ortamda nasıl davranır?", ["Büyür", "Küçülür", "Yok olur", "Saydamlaşmaz"], 1, "Fazla ışığı sınırlamak için göz bebeği küçülür.", "goz"),
        soru("Hangi araçta mercek bulunmaz?", ["Mikroskop", "Fotoğraf makinesi", "Gözlük", "Klasik davul"], 3, "Davul bir vurmalı çalgıdır, mercek içermez.", "araclar"),
        soru("Merceklerin yapılmasında hangi özellik şarttır?", ["Opak olmak", "Saydam olmak", "Mıknatıslı olmak", "Sıvı olmak"], 1, "Mercekler ışığı geçiren saydam maddelerden yapılır.", "mercek"),
        soru("Suda batan bir taşın daha yukarıda görünmesinin sebebi nedir?", ["Işığın kırılması", "Suyun kaldırma kuvveti", "Rüzgâr", "Manyetizma"], 0, "Sudan havaya çıkan ışınlar kırıldığı için cisim yerinden farklı algılanır.", "kirilma")

      ],

      activities: [

        etkinlik("Işık Dedektifi", "Işığın farklı ortama geçerken doğrultu değiştirmesine ne denir?", ["Yansıma", "Kırılma", "Gölge"], 1, "Bu olay ışığın kırılmasıdır.", "kirilma"),
        etkinlik("Yoğunluk Kuralı", "Az yoğun ortamdan çok yoğun ortama geçen ışık nereye yaklaşır?", ["Normale", "Aynaya", "Kaynağa"], 0, "Işık normale yaklaşarak kırılır.", "kirilma"),
        etkinlik("Mercek Şekli", "Ortası kalın olan mercek hangisidir?", ["İnce kenarlı", "Kalın kenarlı", "Düzlem ayna"], 0, "İnce kenarlı merceğin ortası kalındır.", "mercek"),
        etkinlik("Işınları Dağıt", "Işınları dağıtan mercek hangisidir?", ["İnce kenarlı", "Kalın kenarlı", "Her ikisi"], 1, "Kalın kenarlı mercek ışınları dağıtır.", "mercek"),
        etkinlik("Yakınsak Mercek", "Yakınsak mercek hangisidir?", ["İnce kenarlı", "Kalın kenarlı", "Düzlem ayna"], 0, "İnce kenarlı mercek yakınsak mercektir.", "mercek"),
        etkinlik("Gözlük Zamanı", "Gözlükler hangi amaçla kullanılabilir?", ["Görmeyi düzeltmeye yardımcı olmak", "İşitmek", "Koku almak"], 0, "Gözlükler görme kusurlarının düzeltilmesine yardımcı olabilir.", "araclar"),
        etkinlik("Fotoğrafçı", "Fotoğraf makinesi hangi optik araçtan yararlanır?", ["Mercek", "Mıknatıs", "Yay"], 0, "Fotoğraf makinelerinde görüntü oluşturmak için mercek kullanılır.", "araclar"),
        etkinlik("Gözün Rengi", "Gözün renkli kısmı hangisidir?", ["İris", "Retina", "Görme siniri"], 0, "İris gözün renkli kısmıdır.", "goz"),
        etkinlik("Göz Merceği", "Göz merceği ışığı nereye odaklar?", ["Retinaya", "Kulağa", "Buruna"], 0, "Göz merceği ışığı retina üzerine odaklar.", "goz"),
        etkinlik("Beyne Mesaj", "Görme siniri nereye sinyal taşır?", ["Beyne", "Kalbe", "Mideye"], 0, "Görme siniri görme ile ilgili sinyalleri beyne taşır.", "goz"),
        etkinlik("Retina Bilgisi", "Işığı algılayan duyu hücreleri nerede bulunur?", ["Retinada", "İriste", "Göz bebeğinde"], 0, "Retina ışığı algılayan hücreleri içerir.", "goz"),
        etkinlik("Merceklerin Sırrı", "Merceklerin çalışmasında hangi olaydan yararlanılır?", ["Işığın kırılması", "Sesin yayılması", "Suyun donması"], 0, "Mercekler ışığın kırılması ilkesinden yararlanır.", "mercek"),

        etkinlik("Normal Çizgisi", "Normal, yüzeye nasıl çizilir?", ["Paralel", "Dik", "Eğik"], 1, "Normal, ışığın geldiği noktada yüzeye dik çizilir.", "kirilma"),
        etkinlik("Su Deneyi", "Suyun içindeki kalemin kırık görünmesinin nedeni nedir?", ["Işığın kırılması", "Sesin yansıması", "Gölge oluşumu"], 0, "Hava ve su arasında ışığın kırılması görüntüyü değiştirir.", "kirilma"),
        etkinlik("Iraksak Mercek", "Iraksak mercek hangisidir?", ["İnce kenarlı", "Kalın kenarlı", "Büyüteç"], 1, "Kalın kenarlı mercek ıraksak mercektir.", "mercek"),
        etkinlik("Miyop Gözlük", "Miyop göz kusurunda hangi mercek kullanılır?", ["Kalın kenarlı", "İnce kenarlı", "Düz cam"], 0, "Miyop göz kusurunun düzeltilmesinde kalın kenarlı mercek kullanılır.", "mercek"),
        etkinlik("Mikroskop Görevi", "Mikroskop neyi incelememizi sağlar?", ["Çok küçük cisimleri", "Uzak yıldızları", "Sıcaklığı"], 0, "Mikroskop küçük cisimleri büyüterek incelememizi sağlar.", "araclar"),
        etkinlik("Teleskop Görevi", "Teleskop hangi amaçla kullanılır?", ["Uzak gök cisimlerini gözlemlemek", "Kanı süzmek", "Ses üretmek"], 0, "Teleskop uzak gök cisimlerini gözlemlememize yardımcı olur.", "araclar"),
        etkinlik("Kornea Bilgisi", "Kornea hangi organda bulunur?", ["Göz", "Kulak", "Burun"], 0, "Kornea gözün ön tarafındaki saydam tabakadır.", "goz"),
        etkinlik("Göz Bebeği", "Göze ışığın girdiği açıklık hangisidir?", ["Göz bebeği", "Retina", "Görme siniri"], 0, "Işık göz bebeğinden geçerek gözün içine girer.", "goz")

      ]
    }

  }
};

/* =========================================================
   VERİ KONTROLÜ
========================================================= */

console.log("🌟 SERİ DERSLER gelişmiş verileri yüklendi!");

[3, 4].forEach(function(unitId) {
  const unit = SERI_DATA.units[unitId];
  console.log(
    unit.title + ":",
    unit.questions.length + " soru,",
    unit.activities.length + " etkinlik"
  );
});