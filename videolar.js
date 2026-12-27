/* Hazır videoların tamamı. Notalı sahneler egz.js'teki egzersizden çizilir ve çalınır. */
(()=>{const V=window.VERI,F=window.FIG;
const S=(cizim,an,vurgu,metin,sayfa,alinti,ses)=>({cizim,an,vurgu,metin,kaynak:[{sayfa,alinti}],...(ses?{ses}:{})});
/* N(egzersiz, kaç ölçü, metin, sayfa, alıntı, çalınsın mı) */
const N=(id,olcu,metin,sayfa,alinti,cal=1)=>S(`nota:${id}:${olcu||0}`,'nota',[],metin,sayfa,alinti,cal?'nota':'');
const Y=[
{id:'yol',g:'temel',ad:'Sesin yolu',ozet:'Akciğerden ağza: nefes borusu, gırtlak, yutak',sahneler:[
S('aygit','koruk',[],'Yol akciğerlerde başlar. Hava orada depolanır ve ses dalgaları için gereken havayı akciğerler verir. Kitap bunu org körüğüne benzetir.',9,'furnishing the air necessary for the sonorous waves'),
S('akciger','ver',['3'],'Hava, esnek bir boru olan nefes borusundan gırtlağa ulaşır.',9,'communicates by its lower opening directly with the lungs through the Trachea, an elastic tube'),
S('girtlak','on',['2'],'Gırtlak bir tür kıkırdak kutudur. Boynun önündeki çıkıntıyı o oluşturur ve her ses bu kutunun içinde üretilir.',9,'in which every vocal sound is produced'),
S('bas','parca',['6'],'Yutkunurken gırtlağın üst ağzını, epiglottis denen kıkırdak bir yaprak kapatır.',9,'is closed by a sort of cartilaginous leaf, called the Epiglottis'),
S('bas','yol',['2'],'Damağın öndeki üçte ikisi kemiktir. Arkadaki yumuşak damak ise hareketli bir perdedir.',10,'is a movable curtain continued backwards from the hard palate'),
S('aygit','yansitici',[],'Yutak çok sayıda biçim alabilir. Gırtlakta doğan sese tınının rengini verir ve ünlülerin oluşmasına katkıda bulunur.',10,'confers the colouring of timbres on sounds produced in the larynx, and contributes to the formation of vowels')]},
{id:'laringoskop',g:'temel',ad:'Laringoskop',ozet:'Garcia’nın glottisi görmek için anlattığı iki ayna',sahneler:[
S('laringoskop','isik',['1'],'Laringoskop iki aynadan oluşur. Çok küçük olanı uzun bir telin ucundadır ve yutağın tepesinde küçük dile dayanır.',4,'is attached to the end of a long wire and placed against the uvula at the top of the pharynx'),
S('laringoskop','isik',['1'],'Yansıtan yüzü aşağı bakar. Nefesle buğulanmasın diye ılıkça ısıtılır.',4,'It must be moderately heated that it may not be tarnished by the breath'),
S('laringoskop','isik',['2'],'Öteki ayna, ışığı küçük aynanın üzerine düşürür.',4,'The other mirror is employed to throw rays of light on the first'),
S('glottis','acik',['b'],'Rahat nefes alırken aynada glottis böyle görünür.',12,'The glottis, as seen with laryngoscope during easy inspiration'),
S('glottis','titres',[],'Garcia’ya göre bu araç gırtlağın içini açığa çıkararak glottisin sesleri ve registerleri nasıl ürettiğini gösterir.',3,'shows how the glottis proceeds to produce sounds and registers'),
S('girtlak','on',[],'Kitap, bu organların anatomisini incelemenin öğrenci için şart olmadığını, öğretmene ise çok yararlı olabileceğini söyler.',3,'is not indispensable to the pupil, but might be most useful to the teacher')]},
{id:'yukseklik',g:'temel',ad:'Yükseklik, şiddet, hacim',ozet:'Bir sesi tiz, güçlü ya da dolgun yapan nedir',sahneler:[
S('glottis','titres',[],'Sesin yüksekliğini, belli bir sürede oluşan patlamaların sayısı belirler. Sayı büyüdükçe ses tizleşir.',14,'The greater the number, the higher the pitch'),
S('kikirdak','gergin',['b'],'Dizi yükselirken glottisin dudakları yavaş yavaş gerilir, kısalır ve incelir.',14,'By the gradual tension, shortening, and thinning of the glottic lips'),
S('glottis','parlak',['b'],'Şiddet, dudakların hareket genişliğinden değil, canlı bir patlamayı oluşturan hava miktarından gelir.',14,'but to the quantity of air which makes one vivid explosion'),
S('akciger','ver',[],'Bu miktarı, dudakların akciğer basıncına gösterdiği direnç belirler.',14,'The resistance offered by the lips to the pressure of the lungs determines this quantity'),
S('glottis','ortulu',['b'],'Her patlamadan sonra glottis yeniden kapanmalıdır. Hava sürekli çıkış bulursa, ne kadar çok hava harcanırsa ses o kadar zayıf olur.',14,'the greater the expenditure of air the weaker the sound would be'),
S('aygit','yansitici',[],'Hacim ise yutağın ve gırtlak girişinin genişlemesine bağlıdır.',14,'depends on the expansion of the pharynx and of the vestibule of the larynx')]},
{id:'durus',g:'temel',ad:'Duruş ve ağız',ozet:'Beden, çene, dil ve yumuşak damak',sahneler:[
S('bas','yol',[],'Beden düz durur ve ayaklara sağlam basar. Omuzlar iyice geridedir, baş dik, yüz sakindir.',19,'The body must be straight, well planted on the feet'),
S('tini','dongu',['3'],'Ağız çenenin doğal düşüşüyle açılır, çeneler bir parmak kalınlığı ayrılır. Dil gevşek ve hareketsiz kalır.',19,'separates the jaws by the thickness of a finger'),
S('tini','koyu',['1'],'Yumuşak damak, tam bir nefes alırken olduğu gibi kaldırılır.',19,'the soft palate must be raised as in taking a full breath'),
S('tini','acik',[],'Ağzı aşırı açmak ne pes ne de tiz notalara yarar. Yüz çekiciliğini yitirir, ses sert ve kaba bir tona bürünür.',19,'The exaggerated opening favours neither low nor high notes'),
S('aygit','yansitici',[],'Kitaba göre şarkıcının gerçek ağzı yutak sayılmalıdır.',19,'The real mouth of a singer ought to be considered the Pharynx'),
S('aygit','sesletici',[],'Açıklığı ayarlamakta zorlananlar, çenelerin arasına kurşun kalemden kalın olmayan küçük bir tahta parçası koyabilir. Dudak uzatan ya da kaş çatan ayna karşısında söyler.',20,'a small piece of wood not thicker than a pencil')]},
{id:'kadin',g:'reg',ad:'Kadın sesleri',ozet:'Kontralto, mezzo-soprano, soprano',sahneler:[
S('kadin','tablo',[],'Kadın sesleri üçe ayrılır: en pes ses kontralto, ortadaki mezzo-soprano, en tiz ses soprano.',15,'They are divided into three classes on account of the differences they show'),
S('kadin','tablo',[],'Genişlikleri genellikle bir buçuk oktav ile iki oktav arasındadır.',15,'Generally from an octave and a half to two octaves'),
S('kesit','gogus',[],'Göğüs sesi en pes bölümdür. Kitap, Mi4 ile Fa4’ün üstündeki göğüs notalarının asla kullanılmamasını ister, yoksa bütün çalgı mahvolabilir.',16,'must never be used lest the result be the ruin of the whole instrument'),
S('kesit','orta',[],'Orta register bütün kadın seslerinde eşit genişliktedir. Yalnız güç ve nitelikte ayrılır.',16,'is equal in extent in all female voices, and differs only in strength and quality'),
S('kesit','kafa',[],'Kafa registeri en tiz olanıdır. Sesliliği en çok sopranolarda dikkat çeker.',16,'its sonority is the most remarkable, particularly in sopranos'),
S('kadin','tablo',[],'Bir kontraltoyu ya da mezzo-sopranoyu sopranoya çevirme denemeleri, zamanında durdurulmazsa sesin yıkımıyla sonuçlanmıştır.',18,'the final result has been the inevitable ruin of the voice')]},
{id:'erkek',g:'reg',ad:'Erkek sesleri',ozet:'Bas, bariton, tenor ve günlük çalışma',sahneler:[
S('erkek','tablo',[],'Erkek seslerinde de üç register birlikte bulunur, ama göğüs baskındır.',17,'the three registers co-exist, but the chest predominates'),
S('erkek','tablo',[],'Bas en pes, bariton orta, tenor en tiz sestir. Her biri kendinden öncekinin bir üçlü üstüne yerleşir.',17,'are each placed a third above the one preceding it'),
S('erkek','tablo',[],'Günlük çalışma pes ve kolay notalarla başlar.',24,'should commence their daily study with low and easy notes'),
S('atak','temiz',[],'Bu notalar glottis vuruşuyla, alma ve fede sözcüklerindeki açık a ve e ünlüleriyle başlatılır.',24,'These should be attacked with the stroke of the glottis','atak-temiz'),
S('tini','acik',['1','2'],'Sesi özgür ve güçlü kılmakta en etkili olan açık tınıdır.',24,'the clear timbre is the most efficacious with the vowels just indicated'),
S('besyol','portamento',[],'Kitap portamentoyu da önerir: parlak bir notadan başlanır, kaydırma parlak ve çınlak tutularak ses örtülü olana taşınır.',24,'The student ought to start from a bright note, and carry the voice to a veiled','yol-portamento'),
S('erkek','tablo',[],'Bir seferde on dakikadan fazla çalışılmaz. En küçük yorgunluk belirtisi uzun bir dinlenmenin işaretidir.',24,'No more than ten minutes at a time')]},
{id:'orta',g:'reg',ad:'Zayıf orta registeri onarma',ozet:'Göğüs sesinin yorduğu orta bölümü geri kazanmak',sahneler:[
S('kadin','tablo',[],'Göğüs registerinin kötüye kullanılması, orta registeri bazen neredeyse yok olacak kadar zayıflatır.',22,'sometimes has so weakened the medium as to make it almost disappear'),
N('orta-onarim',0,'Onarmak için bu bölümün çalışması tersine çevrilir. Do5 çevresindeki notalardan başlanır, sesler ikişer ve üçer gruplanır.',22,'By reversing the study of this portion of the voice and beginning with the notes'),
N('orta-onarim2',0,'Her grup aynı nefeste birkaç kez yinelenir.',23,'Each group is to be repeated several times in the same breath'),
S('kadin','tablo',[],'Bu çalışma en az on beş gün sürer. Sonra Sol’e ve daha aşağıya inilir. Nefes basıncı daha zayıf olursa ses daha kolay iner.',23,'The voice will the more easily descend, if the pressure of the breath be weaker'),
S('glottis','ortulu',[],'Bu yolla çıkan notalar donuk ve örtülüdür. Orta register iyice yerleşene kadar böyle kabul edilir.',23,'they must be accepted as the outcome until the medium is thoroughly established'),
S('kesit','gogus',[],'Beş altı hafta sürmesi gereken bu dönemde tek bir göğüs notası bile kullanılmaz.',23,'not one chest note must be used'),
N('orta-vurus',0,'Ardından notalara parlaklık ve hacim kazandırılır. Bunun için örtülü sesleri düzelten çalışmaya, yani glottis vuruşuna dönülür.',23,'by returning to the practice of the process to correct veiled sounds')]},
{id:'kaynas',g:'reg',ad:'Registerleri kaynaştırma',ozet:'Göğüsten ortaya pürüzsüz geçmek',sahneler:[
S('kesit','gogus',['7'],'Geçiş, sesin göğüsten orta registere ya da tersine geçmesidir. Kolaylık çoğu kez uzun ve dikkatli çalışmanın sonucudur.',23,'facility is the result of long and attentive study'),
S('kesit','orta',['7'],'Ses aynı notada göğüsten ortaya geçerken ses telinde göreli bir gevşeme duyulur.',16,'a relative relaxation of the vocal cord is felt when the voice passes from the chest to the medium'),
N('kaynas-tam',0,'Kaynaştırmak için göğüsten ortaya ve geriye tekrar tekrar geçilir. Önce bir tam ton aralıkla.',28,'By passing repeatedly from the chest to the medium'),
N('kaynas-yarim',2,'Sonra yarım ton aralıkla.',28,'This passage will take place on the following exercises'),
N('kaynas-ayni',2,'Sonra aynı notada, iki register arasında. Çalan örnek register farkını duyurmaz.',28,'Some notes, common to both registers, are preserved to facilitate the transit'),
S('kadin','tablo',[],'Başta nota dizisi kısa olur ve çok yavaş söylenir. Daha sonra uzun bir dizi dörtlük 100 hızına ulaşabilir.',28,'At the first succession of notes must be short, and sung very slowly')]},
{id:'parlak',g:'tini',ad:'Parlak ve örtülü ses',ozet:'Hava kaçağı nasıl anlaşılır, nasıl toplanır',sahneler:[
S('glottis','parlak',['b'],'Her patlamadan sonra glottis tam kapanırsa duyulan ses parlak ya da çınlayan olur.',14,'If after every explosion the glottis closes completely'),
S('glottis','ortulu',['b'],'Eksik kapanırsa hafif bir hava kaçağı patlamaları birbirine bağlar. Kulaktaki izlenim körelir ve ses örtülü olur.',14,'the impressions upon the tympanum are blunted, the sound being then veiled'),
S('kibrit','ortulu',[],'Hava kaybı, ağzın önüne yanan bir kibrit tutularak görülebilir.',14,'The waste of air can be verified by placing a lighted match before the mouth'),
S('kadin','tablo',[],'Kadın seslerinde orta register çoğu kez zayıf ve örtülüdür.',16,'It is frequently weak and veiled'),
N('orta-vurus',0,'Orta register havayı sürekli kaçırıyorsa, Mi4 ile Do5 arasındaki her ses keskin bir glottis vuruşuyla başlatılır.',22,'The ring can be obtained by attacking with a sharp stroke of the glottis every sound of the interval'),
S('glottis','parlak',['b'],'İtalyanca i en çınlayan ünlüdür. Çınlayan bir ünlüden donuk bir ünlüye aynı notada geçmek ikincisini iyileştirir: ia, ie, io.',22,'Passing from a ringing to a dull vowel on the same note may also be recommended to improve the latter')]},
{id:'kusur',g:'tini',ad:'Dört kusur ve çareleri',ozet:'Gırtlaksı ses, genizsi ses, tremolo, kaydırma',sahneler:[
S('bas','yol',['6'],'Gırtlaksı ses, dilin kökü epiglottise bastırıp onu ses dalgalarının yoluna ittiğinde duyulur.',24,'when the root of the tongue weighs on the epiglottis'),
S('tini','dongu',['3'],'Çaresi güçtür. Dil, esnerken ya da burundan nefes alırken olduğu gibi gevşek tutulur.',25,'The tongue must be kept limp'),
S('bas','yol',['2'],'Genizsi seste yumuşak damak fazla alçalır ve ses başlıca burun boşluklarında çınlar. Söylerken burnu sıkınca fark edilir.',25,'This defect may be detected by pinching the nose while singing'),
S('tini','koyu',['1'],'Düzeltmek için yumuşak damak esner gibi kaldırılır.',25,'the soft palate must be raised as if yawning'),
S('kafes','dongu',['6'],'Tremolo sesin titremesidir. Diyaframın art arda sarsıntılarından, gırtlağın salınımından ya da ikisinden doğar.',25,'it arises from successive jerks of the diaphragm and the oscillation of the larynx, or both'),
S('solunum','gogus',[],'Düzeltmek için hava diyaframın sabit basıncı altında, gırtlak ise tamamen sakin tutulur.',25,'keeping the air submitted to a steady pressure of the diaphragm, and the larynx perfectly quiet'),
S('atak','kayan',[],'Kaydırma, bir notaya aşağıdan yukarı kayarak başlamaktır. Kitap onu tremolodan sonra en yaygın kusur sayar.',25,'It is the act of commencing a note by a rising slur','atak-kayan')]},
{id:'koruma',g:'tini',ad:'Sesi korumak',ozet:'Yorgunluk, dinlenme ve günlük alışkanlıklar',sahneler:[
S('glottis','titres',[],'Kitaba göre günde üç dört saat şarkı söylemek en sağlam organı bile bozar. Uzun aralıklarla günde üç yarım saat, çalışmanın üst sınırıdır.',25,'three half hours a day at long intervals ought to be the maximum of study'),
S('girtlak','on',[],'Ses kısıklığı, boğazda kuruluk, yutma güçlüğü ve birkaç dakikada yorulma uyarı belirtileridir. Dinlenmeyle geçmezse bir doktora danışılır.',25,'Should they persist, a doctor must be consulted'),
S('akciger','dongu',[],'Çalışmaya ara vermek geçmiş çalışmayı yitirtmez. Ses acı çekerken söylemekte diretmek ise en kötü sonuçları doğurabilir.',26,'To insist on singing while the voice is suffering may produce the worst results'),
S('insan','tablo',[],'Transpozisyon şarkıcılar için icat edilmiştir ve çekinmeden kullanılır. Parça buna elvermiyorsa söylememek, sesi zorlamaktan iyidir.',26,'It was invented for singers, and ought to be used without scruple'),
S('aygit','sesletici',[],'Şarkıcı sesini esirger, az konuşur ve yüksek sesle okumaz.',26,'Singers should be chary of their voices, speak little, and not read aloud'),
S('bas','yol',[],'Ani sıcaklık değişikliklerinden kaçınır, açık havada söylemez. Sıcaktan soğuğa geçerken ağzını korur ve burnundan nefes alır.',26,'he should protect his mouth and breathe through the nose')]},
{id:'besyol',g:'egz',ad:'Pasajı söylemenin beş yolu',ozet:'Legato, marcato, portamento, staccato, aspirato',sahneler:[
S('besyol','legato',[],'Legatoda notalar belirgin ve eşit akar, ne kayar ne havalanır. İyi vokalizasyonun baskın özelliği budur.',27,'This is the dominant characteristic of good vocalization','yol-legato'),
S('besyol','marcato',[],'Marcatoda her notaya vurgu verilir. Vurgu kuvvetliden hafife doğru gider.',27,'an accent should be given to each note','yol-marcato'),
S('besyol','portamento',[],'Portamento, sesin iki nota arasındaki olabilecek bütün seslerden kayarak geçmesidir.',27,'which is the gliding of the voice through every possible sound between note and note','yol-portamento'),
S('besyol','staccato',[],'Staccatoda her ses, komşusundan bir sessizlik aralığıyla ayrılır.',27,'In this every sound is detached from its neighbour by an interval of silence','yol-staccato'),
S('besyol','aspirato',[],'Aspiratoda her notadan önce biraz nefes kaçar: ha, ha, ha. Kitap bunu çok sıra dışı bir yol sayar.',27,'which consists in allowing some breath to escape before every note','yol-aspirato')]},
{id:'nefesegz',g:'egz',ad:'Egzersizde nefes',ozet:'Nefes yetmeyince nerede durulur',sahneler:[
N('nefes-tek',4,'Öğrenci bir egzersizi tek nefeste söyleyemiyorsa ortasında aceleyle nefes almamalıdır.',29,'he should not take a hurried inspiration in the middle of it'),
N('nefes-ara',6,'Bir ölçünün ilk notasında durur ve susu ciğerlerini yeniden doldurmaya ayırır.',29,'stop on the first note of a bar, employing the rest in refilling the lungs'),
S('akciger','al',[],'Amaç ciğerleri yavaş ve bolca doldurmaya alışmaktır. Aceleyle alınan nefes gürültülü, kısa ve çalkantılıdır.',29,'A hurried inspiration is noisy, short, and agitated'),
N('nefes-ara',6,'Başta her ikinci ölçünün ilk notasından sonra durulabilir. İleride üçüncü ya da dördüncü ölçüden sonra durmak yeter.',29,'later on it will suffice to stop after the third or fourth bar',0)]},
{id:'dizi',g:'egz',ad:'Dizi çalışmak',ozet:'Hazırlık, majör ve minör dizi, hız',sahneler:[
N('ikili-ara',4,'Dizinin hazırlığı başta nefes için kesilir. Üç vuruş boyunca yavaşça nefes alınır, sonra aynı biçimde sürdürülür.',30,'Inhale slowly during the 3 beats. Continue similarly'),
N('oktav',0,'Oktav ve dokuzlu diziler, hızlı alındığında hep bir nefeste iki kez söylenir. Bu, kitaba not ekleyen Hermann Klein’ın önerisidir.',31,'should always be sung twice in a breath'),
N('onikili',0,'Uzun bir dizide tiz notaların yuvarlaklığı artırılır, inerken bunun tersi yapılır.',23,'must increase the roundness of the high notes, and reverse the process in descending'),
N('dokuzlu',0,'Majör dizinin üçüncü ve yedinci dereceleri, özellikle inerken, çoğu kez pes kalır.',28,'The third and seventh degrees of the major scale are often flat, more particularly in descending'),
N('minor',0,'Minör dizilerde altıncı ve yedinci dereceler özel dikkat ister.',33,'The 6th and 7th degrees need special care in both scales'),
N('gecit-1',2,'Hız, sesin nitelikleri bozulmadığı sürece artırılır, daha önce değil.',27,'As soon and as fast as these qualities can be maintained, but not sooner')]},
{id:'arpej',g:'egz',ad:'Arpej',ozet:'Uzak notalar arasında kesin geçiş',sahneler:[
N('arpej-2',0,'Arpejde ses, aradaki uzaklık ne olursa olsun, bir sesten ötekine kesin ve sağlam geçer.',41,'the voice must pass with precision and firmness from one sound to another, whatever the distance between'),
N('arpej-4',0,'Sesler havalandırılmaz, ayrılmaz ve kaydırılmaz. Org çalar gibi verilir.',41,'neither aspirating, detaching, nor slurring, but executing the sounds as in playing the organ'),
N('arpej-3',4,'Arpejlerdeki tam beşli, çoğu kez pes kalan sesler arasındadır.',28,'the perfect 5th in arpeggios'),
N('arpej-2',0,'Hermann Klein’ın notu: bu ileri egzersizlerden önce, temel akorun notalarında basit arpejler çalışılabilir.',41,'may be practised with advantage before trying these more advanced exercises',0)]},
{id:'kromatik',g:'egz',ad:'Kromatik dizi',ozet:'İşaret notaları ve sabırlı çalışma',sahneler:[
N('kro-oktav',0,'Kromatik dizi, ancak entonasyonun mutlak saflığı ve sağlamlığı her notayı anlaşılır kıldığında hoşa gider.',43,'They are only pleasant when absolute purity and firmness of intonation renders each note of the passage easy of instant comprehension',0),
N('kro-bolum',0,'Notalar piyanoda çalınır, ikişer, üçer ve dörder gruplanır. Her grubun ilk notası belleğe yerleştirilir. Bu işaret notası vuruşa düşer.',43,'fixing in our memory the first note of each group'),
N('kro-oktav',0,'İnerken neredeyse hep gereğinden çok ses araya sokulur. Bu, aralıkların yarım tondan küçük olduğunu gösterir.',43,'In descending chromatic scales we nearly always introduce too many sounds'),
N('kro-onikili',0,'Kromatik diziler haftalarca ve aylarca çok yavaş ve dikkatle çalışılır. Dinleyici önünde bile aceleye getirilmez.',43,'Chromatic scales must be studied very slowly and carefully for weeks and months',0)]},
{id:'isik',g:'sus',ad:'Işık ve gölge',ozet:'Hafif, kuvvetli, bağlı ve kesik sesler',sahneler:[
N('fp-grup',0,'Bu çalışmaya, önceki egzersizler dörtlük 100 ile 116 arasında doğru sesle ve eşit güçle söylenebilince başlanır.',38,'When a student can execute the exercises in the preceding pages with correct intonation, purity of timbre, equality of value and strength',0),
N('fp-grup',0,'Her pasaj çok hafif, orta güçte ve tam güçle, ama zorlamadan verilir. Sonra hafif ve kuvvetli, nota gruplarına uygulanır.',38,'Every passage should be given very piano, mezzo-forte, and with full power, but without violence'),
N('fp-dort',6,'Her nota bir vurgu aldıktan sonra hafif ve kuvvetli dönüşümlü söylenir.',39,'Every note having received an accent, the piano and forte ought to be alternate'),
N('uzatma',0,'Uzatma, eşit değerli notalardan birinin süresini bir anlığına artırmaktır. Belirsiz kalabilecek bir sese destek olur.',38,'It gives support to a sound that might be indistinct'),
N('legato-staccato',3,'Bağlı ve kesik sesler de birleştirilir. Grubun son notası dokunulur dokunulmaz bırakılır.',39,'the last note of the group must be quitted as soon as touched'),
N('fp-dizi',0,'Bütün bu birleşimler, şarkıcının üslubuna can verecek parlak renkler için bol bir kaynaktır.',39,'They form an abundant source from which the singer may draw the brilliant colours')]},
{id:'messa',g:'sus',ad:'Messa di voce',ozet:'Bir sesi büyütmek ve söndürmek',sahneler:[
S('messa','tam',[],'Messa di voce pianissimo başlar, süresinin yarısında en güçlü hâline varır, sonra aynı yoldan söner.',46,'which should happen at half their length','messa'),
S('messa','ikiye',[],'Başta egzersiz ikiye bölünür. Ses bir nefeste büyütülür, başka bir nefeste küçültülür.',46,'to swell a sound in one breath and diminish it in another'),
S('akciger','ver',[],'Şarkıcının nefesi ve tınıları denetlemekte usta olmasını gerektirir. Başlangıç aşamasında yalnızca yorar.',21,'At this elementary stage it would cause only fatigue'),
N('messa',0,'Göğüsten ortaya ya da ortadan göğse geçerken sesi büyütmek çok zordur. Kitap tenorlara bu dört notada çalışmayı önerir.',46,'It is very difficult; but, once mastered, the change may be of great use to tenors')]},
{id:'trill',g:'sus',ad:'Dönüş ve trill',ozet:'İki süslemenin yapılışı',sahneler:[
N('donus-2',5,'Dönüş, inen ve çıkan apojyatürleri ana notayla birleştirir. Küçük üçlüyü hiç aşmaz ve hep canlı söylenir.',48,'the gruppetto never exceeds a minor third, and should always be crisply executed'),
N('trill',0,'Trill, büyük ya da küçük ikili uzaklıktaki iki notanın hızlı, eşit ve belirgin dönüşümüdür.',49,'A rapid, equal, and distinct alternation of two notes at the distance of a major or minor second'),
S('girtlak','on',[],'Gırtlağın çok gevşek ve çabuk bir salınımıyla yapılır.',49,'By a very loose and swift oscillation of the larynx'),
N('trill-cikan',0,'Kromatik dizide çıkarken her trill yardımcı notadan başlar.',50,'In ascending a chromatic scale, each trill commences from the auxiliary note'),
N('trill-donus',0,'Trill dönüşü, trillin iki vuruşunun bir dönüşle bitmesidir.',50,'The shake-turn consists in two beats of the shake ending with a turn'),
S('glottis','titres',[],'Trillde ses içe çekilmez. Tek bir sesmiş gibi, aynı tını düzgünlüğüyle dışarı verilir.',51,'decidedly pressed out with the same evenness of timbre as if it were a single sound')]},
{id:'soz',g:'soz',ad:'Ünlüler ve ünsüzler',ozet:'Sözün şarkıdaki mekanizması',sahneler:[
S('aygit','sesletici',[],'Ünlüler, ses borusunun aldığı biçimlerle kalıplanır. Ünsüzler, ağız organlarının koyduğu engellerden doğar.',52,'the consonants result from the obstacles opposed to the issuing sounds or breath by the organs of the mouth'),
S('tini','dongu',['4'],'Ünlü renkleri ve tınılar, sesteki aynı değişikliklerin iki ayrı adıdır. Birindeki değişiklik ötekini de değiştirir.',52,'Vowel-shades and timbres are but two different names to express the same modifications of sonority in the voice'),
S('tini','dongu',['3'],'Dil a için düz ve gevşek, o için arkada çukurlaşmış, e için ortada biraz kalkmış olur.',53,'The tongue should be flat and limp for the a, hollowed at the back for the o, and somewhat raised in the middle for the e'),
S('aygit','sesletici',[],'Ünsüzlerin üç işi vardır: anlamı iletmek, vuruşlarıyla zamanı tutmak ve duygunun ne kadar etkin olduğunu göstermek.',54,'To beat time and mark the rhythm by their percussions'),
S('aygit','hepsi',[],'Sözleri uzağa taşıyan ses gücü değil, artikülasyonun açıklığı, kesinliği ve enerjisidir.',55,'the clearness, precision, and energy of articulation, which alone can carry the words to a distance'),
S('girtlak','on',[],'Sözle söylerken ses sabit kalsın diye gırtlak sağlam, hava akımı heceden heceye kesintisiz tutulur.',56,'keeping the larynx firm and the current of air uninterrupted from note to note, from syllable to syllable')]},
{id:'cumle',g:'soz',ad:'Cümlede nefes yeri',ozet:'Söz ve müzik bölünmeden nefes almak',sahneler:[
S('bas','yol',[],'Bir sözcüğün ortasında ya da anlamca sıkı bağlı sözcüklerin arasında nefes alınmaz.',61,'forbids breathing in the middle of a word or between words intimately united by grammatical sense'),
S('akciger','al',[],'Nefes, sözlerin ve müziğin noktalamasının uyuştuğu yerde alınır.',61,'the singer must breathe where the punctuation of words and music agrees'),
S('solunum','gogus',[],'Zor bir noktadan önce nefese tam sahip olmak gerekir. Son anda derin nefes alınamıyorsa, bu, önceki en yakın uzun susta yapılır.',64,'this must be done at the nearest preceding long rest'),
S('akciger','al',[],'Aradaki harcama yarım nefeslerle karşılanır. Yarım nefes kısa, hızlı ve gürültüsüzdür, ciğerleri tamamen doldurmaz.',61,'It is meant to indicate a short, rapid inhalation, noiselessly effected which does not completely fill the lungs'),
S('besyol','portamento',[],'İki nota portamentoyla birleşiyorsa ve arada nefes gerekiyorsa, nefes portamentodan sonra alınır.',65,'this must be done after the portamento')]}
];
const eski={ses:'temel',nefes:'temel',atak:'temel',register:'reg',tini:'tini'};V.DERS.forEach(d=>d.g=eski[d.id]);
V.DG=[['temel','Temel'],['reg','Registerler'],['tini','Tını, kusurlar ve bakım'],['egz','Egzersizler'],['sus','Işık, gölge ve süslemeler'],['soz','Sözle şarkı']];
const hep=[...V.DERS,...Y];const SR=['ses','nefes','yol','atak','durus','yukseklik','laringoskop','register','kadin','erkek','orta','kaynas','tini','parlak','kusur','koruma'];
const sr=d=>{const i=SR.indexOf(d.id);return i<0?99:i};
V.DERS=V.DG.flatMap(g=>hep.filter(d=>d.g===g[0]).sort((a,b)=>sr(a)-sr(b)));
/* notalı sahnelerin çizimi */
const kes=(n,k)=>{if(!k)return n;let i=0;const p=n.split(/(\|\|?)/);let o='';for(let j=0;j<p.length;j++){if(/^\|/.test(p[j])){if(++i>=k)return o+'||'}o+=p[j]}return n};
V.DERS.forEach(d=>d.sahneler.forEach(s=>{const id=s.cizim;if(!id.startsWith('nota:')||F.F[id])return;const [,eid,k]=id.split(':'),as=EGZ.id[eid],x={...as,n:kes(as.n,+k)};delete x._o;
  const R=EGZCIZ.sesle(x),B=[];let v=0;R.forEach(q=>{B.push([v,q[3]]);if(q[4]){let z=v+q[1]-q[4].reduce((a,c)=>a+c[1],0);q[4].forEach(c=>{B.push([z,c[0]]);z+=c[1]})}v+=q[1]});
  let on=null;const hazir=()=>{if(on)return on;for(const W of [400,470,540,620,700,780]){const r=EGZCIZ.ciz(x,W,{}),w=Math.min(W,r.en+4),k=Math.min(770/w,540/r.h,2.1);if(!on||k>on.k+.01)on={k,W:w,h:r.h,ic:r.svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')}}return on};
  const aktif=c=>{if(c.vurus==null)return -1;let i=0;while(i+1<B.length&&B[i+1][0]<=c.vurus+.01)i++;return B[i][1]};
  F.F[id]={ad:as.ad,sayfa:as.s,sekil:'Basılı nota',aciklama:'',anlar:[['nota','Nota']],etiket:()=>[],
    ses:{id:'nota-'+eid,hiz:as.hiz,stil:as.stil||'legato',n:R},imza:c=>aktif(c)+c.ink,
    svg(t,an,c){const o=hazir(),a=aktif(c);const st=`.vn .dz{stroke:${c.kas};stroke-width:1;fill:none}.vn .in,.vn .sp{stroke:currentColor;stroke-width:1.4;fill:none}.vn .kl{stroke:currentColor;stroke-width:3;fill:none}.vn .kb{stroke:currentColor;stroke-width:4;fill:none}.vn .ar{stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}.vn .an{stroke:currentColor;stroke-width:2.6;fill:none;stroke-linecap:round}.vn .bs,.vn .dl{fill:currentColor}.vn .bs.bo{fill:${c.bg};stroke:currentColor;stroke-width:2}.vn text{fill:currentColor;text-anchor:middle;font:600 13px Montserrat,Arial,sans-serif}.vn .ol{font:400 25px Georgia,serif}.vn .it{font:italic 700 15px Georgia,serif}.vn .et{text-anchor:start;font-weight:700}.vn .vu{fill:none}.vn .on{color:${c.vurgu}}.vn .on .vu{fill:${c.yel};fill-opacity:.4}`;
      let ic=o.ic;if(a>=0)ic=ic.replace(`class="no" data-i="${a}"`,`class="no on" data-i="${a}"`);
      return `<style>${st}</style><g class="vn" style="color:${c.ink}" transform="translate(${((800-o.W*o.k)/2).toFixed(1)},${((600-o.h*o.k)/2).toFixed(1)}) scale(${o.k.toFixed(3)})">${ic}</g>`}}}));
})();
