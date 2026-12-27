/* Claude kullanmadan arama: hazır cevaplar (hazir.js) ve kitabın kendi soru-cevapları (kitap-tr.json). */
window.ARA=(()=>{
const DUR=new Set('acaba ama ancak bana bazi ben beni benim bir biraz bu buna bunu bunun cok da daha de degil demek diye en eger gibi hangi hangisi hem hep her hic icin ile ise iste kac kadar kendi kez ki kim mi midir misin mu mudur musun nasil nasildir ne neden nedir nedenle neler nelerdir nerede nereden nereye nereden neye nicin niye o olan olarak olmak olsun olur oluyor oluyorum olmali olmaliyim olmuyor onu onun orada pek peki sadece sana sen su sey seyi seyler siz tam ve veya var varmi ya yani yok yoksa zaman yap yapabilir yapabilirim yapilir yapilmali yapiliyor yapmak yapmali yapmaliyim yapmam yapayim yapiyorum yapar yaparim yapsam lazim gerek gerekir gerekiyor gerekli isteyen istiyorum ister anlat anlatir anlatirmisin acikla aciklar soyle bilgi hakkinda konusunu kitaba gore kitapta garcia ederim edilir etmek etmeliyim edebilirim ediyorum verir verirmisin vardir dogru iyi kotu nasilsa sonra once icinde uzerinde arasindaki fark farki tane miyim muyum misiniz bile artik ayni alayim calisayim soylerken alirken calisirken alinmali alinir almali almaliyim soylemeli soylemeliyim calismaliyim bugun simdi lutfen onerir merhaba the what how is are to of does do my in and'.split(' '));
const HAFIF=/^(gelistir|gelis|duzel|duzelt|gider|artir|kullan|cik|gel|kat|gir|calis|soyle|ses|sarki|artt|bul|ogren)$/;
const SOK=[[/^kayit|^kaydi?$/,'kayit'],[/^esnet|^esnek/,'esnek'],[/^cevik/,'cevik'],[/^arya/,'sarki'],[/^cikiyor|^cikar$|^cikan|^cikabil|^cikma/,'cik'],[/^geliyor|^gelir$|^gelen/,'gel'],[/^acay|^acar(sam|im)?$|^aciyor|^acma/,'ac'],[/^zarar/,'zarar'],[/^agz/,'agiz'],[/^gogs/,'gogus'],[/^burn(u|um)/,'burun'],[/^omz/,'omuz'],[/^beyn/,'beyin'],[/^boyn/,'boyun'],[/^titr/,'titre'],[/^kaydir|^kayiyor|^kayarak|^kaymak|^kayma/,'kaydir'],[/^yoruluy|^yorul|^yorgun|^yorar|^yoruy/,'yorgun'],[/^tril/,'trill'],[/^glot/,'glottis'],[/^tranpoz|^transpoz/,'transpoz'],[/^renk|^reng/,'renk'],[/^sarki|^eser(i|e|de|den|ler)?$|^parca/,'sarki'],[/^soylu|^soyle/,'soyle'],[/^yas(i|inda|im)?$/,'yas'],[/^ogren/,'ogren'],[/^cumle/,'cumle'],[/^cenem?/,'cene'],[/^sozl|^soz(u|un|ler|lerim|leri)?$/,'soz'],[/^guc|^gur$/,'guclu'],[/^baslar|^baslam|^baslan|^basliy/,'basla'],[/^hizl/,'hizli'],[/^gam(i|lar|lari)?$/,'dizi'],[/^diz(i|iler|ileri|ide|inin|isi)$/,'dizi']];
const EK=/(imdeki|indeki|deki|daki|larimiz|lerimiz|larinda|lerinde|larindan|lerinden|larini|lerini|larimi|lerimi|larina|lerine|larin|lerin|larim|lerim|lari|leri|lar|ler|imden|imdan|imin|imi|ima|ime|umu|umun|inden|indan|inda|inde|undan|unda|sinin|sini|sina|sine|sinda|sinde|masi|mesi|maya|meye|mayi|meyi|mak|mek|iyorum|iyor|uyorum|uyor|irim|dan|den|tan|ten|da|de|ta|te|nin|nun|in|un|im|um|yi|yu|yla|yle|la|le|si|su|ya|ye|i|u|a|e|m)$/;
const duz=s=>String(s).toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'](\w+)/g,'');
function kok(w){for(const [r,k] of SOK)if(r.test(w))return k;let x=w;for(let i=0;i<3&&x.length>4;i++){const y=x.replace(EK,'');if(y===x||y.length<3)break;x=y}for(const [r,k] of SOK)if(r.test(x))return k;return x}
const ayir=s=>duz(s).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!DUR.has(w));
const kokler=s=>[...new Set(ayir(s).map(kok).filter(w=>w.length>1&&!DUR.has(w)))];
const es=(a,b)=>a===b||(Math.min(a.length,b.length)>=4&&(a.startsWith(b)||b.startsWith(a))&&Math.abs(a.length-b.length)<4);
const icinde=(q,l)=>l.some(w=>es(q,w));
let B=[],IDF=new Map,N=1,SOZ=[],QA=[];
const agirlik=w=>{let n=0;for(const [k,c] of IDF)if(es(w,k))n+=c;return Math.log(1+N/(.6+n))*(HAFIF.test(w)?.45:1)};
function belge(o){return {...o,k1:o.ifade.map(kokler).filter(l=>l.length),k2:kokler(o.ara||''),k3:kokler(o.metin||'')}}
/* H: {id,ifade:[...],ara,metin}[]  Q: {s,q,c,en}[] */
function kur(H,Q,ek=''){B=H.map(belge);QA=Q.map(x=>({...x,k1:kokler(x.q),k3:kokler(x.c)}));IDF=new Map;const say=l=>new Set(l).forEach(w=>IDF.set(w,(IDF.get(w)||0)+1));B.forEach(b=>say([...b.k1.flat(),...b.k2]));QA.forEach(b=>say([...b.k1,...b.k3]));N=B.length+QA.length;SOZ=[...new Set([...IDF.keys(),...kokler(ek)])]}
function ara(soru){
  const q=kokler(soru),ag=q.map(agirlik),top=ag.reduce((a,b)=>a+b,0)||1;
  const yok=ayir(soru).filter(w=>{const k=kok(w);return k.length>2&&!DUR.has(k)&&!/(yorum|yorsun|yor|ayim|eyim|irim|urum|misin|mek|mak|meli|mali|liyim|erken|arken|bilir)$/.test(w)&&!SOZ.some(z=>es(k,z))});
  const pay=(l)=>q.reduce((a,w,i)=>a+(icinde(w,l)?ag[i]:0),0);
  const H=B.map(b=>{let en=0;b.k1.forEach((p,i)=>{const or=pay(p);if(!or)return;const pt=p.reduce((a,w)=>a+(icinde(w,q)?0:agirlik(w)),0);en=Math.max(en,or/(top+pt*.75))});
    const hep=[...b.k1.flat()],kap=q.reduce((a,w,i)=>a+ag[i]*(icinde(w,hep)?1:icinde(w,b.k2)?.7:icinde(w,b.k3)?.35:0),0)/top;const yer=/\bnere(de|den|ye)\b/.test(duz(soru))&&/nere(de|den|ye)/.test(duz(b.ifade[0]))?.1:0;return {id:b.id,p:en*.62+kap*.38+yer,en,kap}}).filter(x=>x.p>.12).sort((a,b)=>b.p-a.p);
  const K=QA.map((b,i)=>{const s=q.reduce((a,w,j)=>a+ag[j]*(icinde(w,b.k1)?1:icinde(w,b.k3)?.5:0),0)/top;const or=pay(b.k1),pt=b.k1.reduce((a,w)=>a+(icinde(w,q)?0:agirlik(w)),0);return {i,p:s*.7+(or/(top+pt*.5))*.3,s}}).filter(x=>x.s>=.4&&x.p>.33).sort((a,b)=>b.p-a.p).slice(0,3);
  return {q,yok,H,K:K.map(x=>({...QA[x.i],p:x.p}))}}
/* karar: tek cevap mı, seçenek mi, yalnız kitap yerleri mi */
function karar(soru,D){
  const r=ara(soru),[a,b]=r.H;
  if(!r.q.length)return {...r,tur:'bos'};
  if(r.q.length===1&&!/ned(ir|en)|ne demek|ne ise|kac|nerede/.test(duz(soru))){const d=D.find(d=>d.k.some(k=>kok(k)===r.q[0]));if(d)return {...r,tur:'dal',dal:d}}
  if(a&&a.p>=.5&&(a.en>=.45||a.kap>=.75)){if(b&&b.p>a.p*(a.en<.9?.93:.985))return {...r,tur:'yakin'};return {...r,tur:'cevap',id:a.id}}
  if(a&&(a.p>=.3||a.p>=.22&&!r.yok.length))return {...r,tur:'yakin'};
  return {...r,tur:r.K.length?'kitap':'yok'}}
/* kitabın soru-cevap çiftleri; türü İngilizce satır belirler, metin Türkçe satırdan gelir */
function ciftler(EN,TR){const o=[];let c=null,dur=false;for(const s of Object.keys(EN).map(Number).sort((a,b)=>a-b)){if(s<8)continue;const en=EN[s].split('\n'),tr=TR[s].split('\n');en.forEach((l,i)=>{const t=(tr[i]||'').trim();
  if(/^Q\./.test(l)){c={s,q:t.replace(/^[SQ]\.\s*/,''),c:'',en:l.replace(/^Q\.\s*/,'')};o.push(c);dur=false}
  else if(/^A\./.test(l)&&c){c.c=t.replace(/^[AC]\.\s*/,'')}
  else if(/^\d+\. [A-Z “”,’().&—]{5,}/.test(l)||/^(Fig\.|GLOTTIS|OPEN|PART)/.test(l))dur=true;
  else if(c&&!dur&&!/^[⟦*†]/.test(l)&&t)c.c+=(c.c?' ':'')+t})}return o.filter(x=>x.c)}
return {kur,ara,karar,ciftler,kokler,duz}})();
