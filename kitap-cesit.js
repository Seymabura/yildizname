/* Çeşit kitabı: haritanın terkiplerinden doğan yorumlar ve her bakışta başka söyleyişler.
   Buradaki her cümle hesaplanmış bir duruma bağlıdır; rastgele olan yalnız hangisinin söyleneceğidir. */
(function(K){
"use strict";

// Güneş'in unsuru (dış irade) × Ay'ın unsuru (iç gönül): her terkip için birkaç söyleyiş
K.IZDIVAC = {
 "Ateş-Ateş":[
  "Güneş de Ay da ateş burcundadır; içinle dışın aynı alevle yanar. Ne düşünürsen yüzüne vurur, ne hissedersen diline gelir. Bu terkip sahibine cesaret verir, lâkin dinlenmeyi unutturur.",
  "İrade ile gönül aynı ocaktan yakılmıştır. Böyleleri bir işe gönül verdiklerinde dağ dinlemezler; fakat ateşin ateşe eklendiği yerde sabır en kıymetli sudur."
 ],
 "Ateş-Hava":[
  "Güneş ateşte, Ay havadadır; rüzgâr ateşi büyütür. Hevesin çabuk tutuşur, sözün de onu yayar. Etrafını coşturan, meclise can katan bir terkiptir.",
  "İradende ateş, gönlünde hava vardır. Fikir ile cesaret el ele verdiğinden çok iş başlatırsın; eskiler bu terkibe 'bitirmeyi de öğren' diye not düşmüştür."
 ],
 "Ateş-Su":[
  "Güneş ateşte, Ay sudadır; dışın gürler, için ağlar. İnsanlar seni güçlü bilir, ama sen kırıldığını kimseye göstermezsin. Buhar gibi, kaynayıp sessizce yükselen bir terkiptir.",
  "İraden atılgan, gönlün yufkadır. Bir an hücum eder, bir an pişman olursun. Bu iki unsuru barıştıran, merhametini cesaretine kalkan eder."
 ],
 "Ateş-Toprak":[
  "Güneş ateşte, Ay topraktadır; ateş toprağı pişirir, tuğla olur. Heyecanın sağlam bir sabırla taşınır. Kurduğun şey kolay yıkılmaz.",
  "Dışın hızlı, için temkinlidir. Önce yanar, sonra hesap yaparsın; çoğu kez hesap ağır basar. Bu terkip işi sağlama bağlayanların terkibidir."
 ],
 "Hava-Ateş":[
  "Güneş havada, Ay ateştedir; sözün serin, gönlün sıcaktır. İnsanlar seni hafif sanır, oysa içinde yanan bir ocak vardır.",
  "Aklın rüzgâr gibi dolaşır, gönlün ise bir yere tutunduğunda tutuşur. Sevdiğin şey için konuşmaktan öte, koşarsın."
 ],
 "Hava-Hava":[
  "Güneş de Ay da hava burcundadır; zihin hiç durmaz. Söz, fikir ve dostluk senin rızkındır. Bu terkibin imtihanı karar vermek ve bir yere kök salmaktır.",
  "İç ile dış aynı rüzgârla eser. Herkesle konuşur, herkesi anlarsın; ama kendini anlatmak sana en zor gelen iştir."
 ],
 "Hava-Su":[
  "Güneş havada, Ay sudadır; bulut gibi bir terkiptir. Dışarıya akıl, içeriye his gösterirsin. Gözyaşın da sözün de aynı gökten iner.",
  "Aklın hesap yapar, gönlün ise çoktan karar vermiştir. Bu ikisi anlaştığında sezgin şaşmaz; anlaşmadığında içinde sağanak eksik olmaz."
 ],
 "Hava-Toprak":[
  "Güneş havada, Ay topraktadır; fikrin uçar, ayağın yere basar. Hayal kurar, ama hayalini hesapla tartarsın.",
  "Dışın hafif ve güleç, için ağır ve sadıktır. Seni yakından tanımayan, ne kadar derin bağlandığını bilmez."
 ],
 "Su-Ateş":[
  "Güneş suda, Ay ateştedir; yüzün yumuşak, gönlün gözü karadır. Sevdiğin için yapamayacağın şey yoktur.",
  "Dışın sakin bir göl, için kaynar bir pınardır. Kırıldığında bekler, beklediğinde biriktirir; bir gün birden taşar."
 ],
 "Su-Hava":[
  "Güneş suda, Ay havadadır; hissedersin ama hissini sözle süslersin. Gönlün kimseye kapanmaz, fakat kolay da teslim olmaz.",
  "İraden duygudan, gönlün fikirden beslenir. Seni anlamak için hem sözüne hem sükûtuna bakmak gerekir."
 ],
 "Su-Su":[
  "Güneş de Ay da su burcundadır; derya içinde derya. Sezgin keskin, rüyaların manalıdır. Bu terkibin sahibi başkasının derdini kendi derdi bilir.",
  "İç ile dış aynı sudan yoğrulmuştur; yüzünde ne varsa kalbinde de odur. Kıyısı olmayan bu derin muhabbet, sahibini bazen boğar; kenara çıkmayı bilmek gerekir."
 ],
 "Su-Toprak":[
  "Güneş suda, Ay topraktadır; su toprağı yeşertir. Merhametin bereket getirir, sabrın onu korur. Ev ve aile senin en bereketli tarlandır.",
  "Dışın duygulu, için kararlıdır. Ağlarken bile ne yapacağını bilirsin; bu terkip yuvayı ayakta tutanların terkibidir."
 ],
 "Toprak-Ateş":[
  "Güneş toprakta, Ay ateştedir; dışın sabırlı, gönlün aceleci. Bekliyormuş gibi görünürsün, ama içinden çoktan yola çıkmışsındır.",
  "Toprak ateşi saklar; kor gibi bir terkiptir. Ağır ağır ısınır, uzun uzun yanarsın."
 ],
 "Toprak-Hava":[
  "Güneş toprakta, Ay havadadır; işin sağlam, gönlün meraklıdır. Bir elin işte, bir gözün ufuktadır.",
  "Dışarıya ciddiyet, içeriye şakacı bir ruh taşırsın. Yakınların seni kimsenin bilmediği kadar güler yüzlü bilir."
 ],
 "Toprak-Su":[
  "Güneş toprakta, Ay sudadır; bereketli bir tarla gibi. Sabırla eken, merhametle sulayan bir terkiptir; elinin değdiği yer yeşerir.",
  "Dışın sert görünür, için yumuşaktır. Sevgini sözle değil, emekle ve hizmetle gösterirsin."
 ],
 "Toprak-Toprak":[
  "Güneş de Ay da toprak burcundadır; dağ gibi sabit bir terkip. Söz verdiğinde dönmezsin, bağlandığında bırakmazsın.",
  "İç ile dış aynı toprağa kök salmıştır. Değişmek sana zor gelir, ama kurduğun şey nesiller boyu durur."
 ]
};

// Yıldızın bulunduğu burcun unsuruna göre hâli (her seyyâre × dört unsur)
K.YILDIZ_UNSUR = {
 Zuhal:{Ateş:"Zühal ateş burcunda sabırsızlığı terbiye eder; geç gelen ama yanmayan bir başarı verir.",Hava:"Zühal hava burcunda aklı ağırlaştırır; düşüncenin derinliği buradan gelir.",Su:"Zühal su burcunda gönlü üşütür; hislerini saklamayı erken öğrenmişsindir.",Toprak:"Zühal toprak burcunda yerini bulmuş gibidir; emek, mülk ve sabır burada meyve verir."},
 Musteri:{Ateş:"Müşterî ateş burcunda cömertliği ve inancı büyütür; elin açık, sözün yüreklidir.",Hava:"Müşterî hava burcunda ilmi ve dostluğu bereketlendirir; kısmetin insanlardan gelir.",Su:"Müşterî su burcunda merhameti çoğaltır; verdiğin hayır sana katlanarak döner.",Toprak:"Müşterî toprak burcunda malı korur; bereket yavaş ama kalıcı gelir."},
 Mirrih:{Ateş:"Mirrîh ateş burcunda kılıcını kuşanmıştır; cesaretin keskin, öfken çabuktur.",Hava:"Mirrîh hava burcunda dile iner; kavgan sözle, zaferin de sözle olur.",Su:"Mirrîh su burcunda öfkeyi içe saklar; kırgınlık geç söner.",Toprak:"Mirrîh toprak burcunda emeğe döner; yorulmadan çalışan bir kuvvet verir."},
 Sems:{Ateş:"Güneş ateş burcunda izzetini parlatır; görünmek ve önde olmak sana yakışır.",Hava:"Güneş hava burcunda zekâyı aydınlatır; nurun sözünden ve fikrinden yayılır.",Su:"Güneş su burcunda ışığını gönle çevirir; izzetin merhametindedir.",Toprak:"Güneş toprak burcunda ışığını işe verir; şerefin yaptığın işle bilinir."},
 Zuhre:{Ateş:"Zühre ateş burcunda aşkı tutkuya çevirir; sevdiğinde bütün gönlünle seversin.",Hava:"Zühre hava burcunda muhabbeti sohbete bağlar; seni söz ve incelik fetheder.",Su:"Zühre su burcunda en tatlı hâlindedir; şefkatli, vefalı ve fedakâr bir sevgi verir.",Toprak:"Zühre toprak burcunda sadakati büyütür; sevgin sağlam ve dokunur cinstendir."},
 Utarid:{Ateş:"Utârid ateş burcunda sözü hızlandırır; ne düşünürsen hemen söylersin.",Hava:"Utârid hava burcunda kalemini bulmuştur; akıl, ticaret ve yazı sana yatkındır.",Su:"Utârid su burcunda aklı sezgiyle karıştırır; çoğu kez bildiğini nereden bildiğini bilmezsin.",Toprak:"Utârid toprak burcunda hesabı sağlam kılar; ölçmeden, tartmadan konuşmazsın."},
 Kamer:{Ateş:"Ay ateş burcunda gönlü coşturur; hislerin çabuk alevlenir, çabuk geçer.",Hava:"Ay hava burcunda gönlü konuşturur; derdini söyleyince hafiflersin.",Su:"Ay su burcunda evindedir; sezgin derin, rüyaların manalıdır.",Toprak:"Ay toprak burcunda gönle huzur verir; güven ve düzen içinde rahat edersin."}
};

// Özet kartı için söyleyişler
K.OZ_UNSUR = {
 Ateş:["Gönlünde ateş galiptir: izzet, cesaret ve çabuk tutuşan bir muhabbet.","Harflerinde ateş ağır basar; yolunu cesaretle açar, sevgini sıcak gösterirsin.","Ateş unsuru sende baskındır; durmak bilmeyen bir himmet ve çabuk parlayan bir gönül."],
 Hava:["Gönlünde hava galiptir: zekâ, söz ve durmayan bir merak.","Harflerinde hava ağır basar; kısmetin sözünde, kuvvetin aklındadır.","Hava unsuru sende baskındır; insanlarla kurduğun bağ en büyük hazinendir."],
 Su:["Gönlünde su galiptir: sezgi, merhamet ve derin bir sadakat.","Harflerinde su ağır basar; gönül gözün açık, merhametin geniştir.","Su unsuru sende baskındır; hissettiğini kimse kadar derin hissedersin."],
 Toprak:["Gönlünde toprak galiptir: sabır, sadakat ve sağlam bir temel.","Harflerinde toprak ağır basar; yavaş kurar, ama kurduğunu yıkılmaz kılarsın.","Toprak unsuru sende baskındır; güvenilen, sözü senet sayılan bir tabiat."]
};
K.OZ_IMT = ["Ana imtihanın {x}.","En büyük sınavın {x}.","Kaderin seni en çok şu bahiste sınar: {x}.","Yıldızının sana yüklediği yük: {x}."];
K.OZ_DIKKAT = {
 Ateş:["Cesaretsizlik ve bekleyip durmak kısmetini bağlar.","Öfkeyle verilen karar, ateşini kendine çevirir.","Sabırsızlık yarım kalmış işler bırakır; birini bitirmeden ötekine başlama."],
 Hava:["Derdini söyleyememek ve yardım istememek kısmetini bağlar.","Kararsızlık kapıyı aralık bırakır; kısmet aralık kapıdan girmez.","İçine kapanıp kimseye danışmamak, açık kapıyı sana kapalı gösterir."],
 Su:["Katılık ve merhametsizlik kısmetini bağlar.","Kırgınlığı kalbine değil diline koymak, sevdiklerini incitir.","Gönlünü kapatıp yalnız akılla hükmetmek, sevenlerini senden uzaklaştırır."],
 Toprak:["Dağınıklık ve sabırsızlık kısmetini bağlar.","Başladığını yarıda bırakmak, kısmetini de yarıda bırakır.","Bugünün işini yarına atmak, bereketin önünü keser."]
};

// Kalemin takıldığı yer: her bakışta haritanın başka bir inceliği öne çıkar
K.ISARET_BASLIK = ["Bu bakışta kalem şuna takıldı","Bu sefer gözüme ilişen","Haritanda bu kez öne çıkan","Bu bakışın işareti","Yıldızların bu kez fısıldadığı"];
})(window.KITAP);

/* Aynı hükmün başka söyleyişleri: anahtar, motorun yazdığı paragrafın kendisidir.
   Hüküm (sayı, derece) aynı kalır; yalnız yorumun bakış açısı değişir. */
(function(K){
"use strict";
K.ALT = {
 "Yıldızların tek bir büyük aşka işaret eder. Gönlün kolay açılmaz; ama açıldığında bir daha kapanmaz. Hayatında hevesler olabilir, ama 'aşk' diyebileceğin, ruhunu sarsan sevda bir kere gelir.":[
  "Kalem tek bir büyük aşk yazar. Sen gönlünü dağıtanlardan değilsin; çok kimseyi beğenir, ama bir kimseye bağlanırsın. O bir kişi geldiğinde öncekilerin hepsi heves olduğunu anlarsın.",
  "Senin defterinde büyük aşk bir tanedir. Geç tanır, geç inanırsın; lâkin bir kere inandığında o muhabbet ömür boyu yerinden oynamaz. Eskiler böyle gönüllere 'tek kapılı köşk' demiştir."
 ],
 "Yıldızların iki büyük aşka işaret eder. Birincisi gençliğinde gelir ve sana sevmeyi öğretir; ikincisi ise kalbinin olgunlaştığı yaşta gelir ve sana kalmayı öğretir. Çoğu kez birinci aşk bir ayrılıkla, ikincisi bir yuva ile mühürlenir.":[
  "Defterinde iki büyük sevda görünür. İlki seni yakar ve pişirir; ondan kalan iz, ikinci sevdanın kıymetini bilmeni sağlar. İkincisi daha sessiz gelir, ama kalıcı olan odur.",
  "İki büyük aşk yazılıdır: biri gönlünü açan, öbürü gönlüne yerleşen. Birincisinde kendini kaybedersin, ikincisinde kendini bulursun. Yuva çoğu kez ikincisiyle kurulur.",
  "Yıldızlar iki büyük muhabbet gösterir. Biri hayalin, biri hakikatin aşkıdır. Hayal olan erken gelir ve bir dersle biter; hakikat olan, beklemeyi öğrendiğin yaşta kapını çalar."
 ],
 "Yıldızların üç büyük aşka işaret eder. Gönlün hareketli bir gönüldür. Biri ateş gibi yakar, biri su gibi serinletir, biri de toprak gibi kök saldırır. Kitaplarda böyle tâli' ehline 'muhabbet ehli' denir; ama çok sevmek çok yorulmak demektir.":[
  "Kalem üç büyük sevda yazar. Gönlün durgun su değil, akan bir ırmaktır; her sevda seni başka bir yere taşır. Sonuncusu denize kavuşturan olur.",
  "Üç büyük aşk görünür: ilki merak, ikincisi imtihan, üçüncüsü karar. Her biri öncekinin bıraktığı yarayı sarar; üçüncüsünde artık ne istediğini bilirsin."
 ],
 "Kadersel eş ihtimali kavîdir. Yıldızlar kaderinde önceden yazılmış bir karşılaşmaya işaret eder; o kimseyi gördüğünde onu daha önceden tanıyormuş gibi hissedersin.":[
  "Kaderinde yazılı bir karşılaşma vardır ve ihtimali kuvvetlidir. O kimse çoğu kez hiç beklemediğin bir yerde, bir vesileyle karşına çıkar; ilk sözde aradaki tanışıklık hissi seni şaşırtır.",
  "Ruh eşi ihtimalin kavîdir. Yıldızlar iki yolun önceden bağlandığını gösterir; ayrı düşseniz de yollarınız tekrar tekrar kesişir."
 ],
 "Kadersel eş ihtimali vardır, ama yolu doğrudan değildir. Ruh eşin, önce başka bir kapıdan geçip olgunlaştıktan sonra karşına çıkar.":[
  "Ruh eşi ihtimali orta yerdedir. Yazılı olan kimse vardır, ama ona varan yol dolambaçlıdır; önce yanlış kapıları çalar, sonra doğru kapıyı tanırsın.",
  "Kader bir eş gösterir, ama onu sana hazır vermez. Karşılaşma bir gecikmeyle yahut bir ayrılığın ardından gelir; o zaman beklemenin hikmetini anlarsın."
 ],
 "Yıldızların kadersel eşten çok, emekle kurulan bir bağa işaret eder. Senin için ruh eşi bulunan değil, birlikte inşa edilen bir şeydir; zamanla ruhun ona kenetlenir.":[
  "Senin haritanda kadersel bir karşılaşmadan çok, sabırla örülen bir bağ görünür. Sevgin ilk bakışta değil, yıllar içinde büyür; tuğla tuğla kurulan bir ev gibi.",
  "Ruh eşini bulmazsın, onu yaparsın. Yıldızların emeğe ve vefaya meyleder; beraber geçirilen zor günler, sizi ruh eşi kılar."
 ],
 "Evliliğin huzur tarafına meyleder. İzdivaç hanende hayırlı yıldızlar hâkim, tabiatın ile eşinin tabiatı birbirini besler. Darlıklar olur ama yuvanı sarsmaz.":[
  "Yuvan huzura meyillidir. Eşinle tabiatlarınız birbirini tamamlar; biri yorulduğunda öbürü taşır. Gelen darlık, kapıdan girip pencereden çıkar.",
  "Evlilik tarafında yıldızlar sana güler. Sofranda bereket, evinde sükûn bulunur; kavga olsa da gece yatmadan barışılır."
 ],
 "Evliliğin hem huzur hem imtihan taşır. Bazı yıllar bal gibi, bazı yıllar zehir gibi geçer. Ama sabredilirse imtihanlardan sonra gelen huzur, öncekinden derin olur.":[
  "Yuvan orta hâllidir: ne hep bahar ne hep kış. İmtihanlı yıllar gelir, ama her imtihan bağı biraz daha sağlamlaştırır.",
  "Evliliğinde iniş ve çıkış birlikte yazılıdır. Zor yıllar, aranızdaki muhabbetin ne kadar derin olduğunu gösteren yıllardır; sabreden kazanır."
 ],
 "Evliliğin çetin bir yolu vardır. Yıldızlar izdivaç tarafında ağır düşmüştür. Bu, evliliğin yürümeyeceği demek değildir; ama yürümesi için iki tarafın da kendinden vazgeçmesi gerekir.":[
  "İzdivaç tarafın ağır yıldızların gölgesindedir. Bu bir hüküm değil bir uyarıdır: yuva, iki tarafın da gururunu kapıda bırakmasıyla ayakta kalır.",
  "Evlilik yolun dik bir yokuştur. Yokuş yorar ama tepeye çıkaranı da yüceltir; birbirinize sabır gösterirseniz bu yuva, kolay kurulanlardan daha sağlam olur."
 ]
};
})(window.KITAP);
