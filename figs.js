/* Kitaptaki çizimlerin yeniden çizilmiş, hareketli sürümleri. Tuval: 800 x 600. */
(function(){
const R=n=>Math.round(n*10)/10;
const lerp=(a,b,k)=>a+(b-a)*k;
const osc=(t,s)=>.5-.5*Math.cos(t/s*Math.PI*2);          // 0..1..0
const yumusak=k=>k<0?0:k>1?1:k*k*(3-2*k);
const p=(d,f,s,w,x)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||3}" stroke-linejoin="round" stroke-linecap="round"`:''} ${x||''}/>`;
const el=(x,y,rx,ry,f,s,w,e)=>`<ellipse cx="${R(x)}" cy="${R(y)}" rx="${R(rx)}" ry="${R(ry)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||3}"`:''} ${e||''}/>`;
const g=(tr,s,x)=>`<g transform="${tr}" ${x||''}>${s}</g>`;
const yazi=(x,y,s,c,o={})=>`<text x="${R(x)}" y="${R(y)}" fill="${o.f||c.ink}" font-size="${R((o.fs||c.fs)*.92)}" font-weight="${o.w||600}" text-anchor="${o.a||'middle'}" font-family="Montserrat, Arial, sans-serif">${s}</text>`;
const ok=(x1,y1,x2,y2,col,w=5)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*3.2;
  const q=(d)=>`${R(x2-h*Math.cos(a+d))},${R(y2-h*Math.sin(a+d))}`;
  return p(`M${R(x1)},${R(y1)}L${R(x2)},${R(y2)}`,0,col,w)+p(`M${q(.5)}L${R(x2)},${R(y2)}L${q(-.5)}`,0,col,w)};
const boru=(l,w,ic,dis)=>{const d='M'+l.map(q=>q.join(',')).join('L');return [p(d,0,dis,w+5),p(d,0,ic,w)]};
const kutu=(tr,cx,cy,s,ox,oy)=>({s,tr:`translate(${ox},${oy}) scale(${s}) translate(${-cx},${-cy})`,f:(x,y)=>[(x-cx)*s+ox,(y-cy)*s+oy]});
const F={};

/* ---------- Şekil 1-2: gırtlak kıkırdakları ---------- */
{
 const on=kutu(0,418,225,1.28,400,14), ar=kutu(0,953,225,1.28,400,14);
 F.girtlak={ad:'Gırtlak kıkırdakları',sayfa:8,sekil:'Şekil 1 ve 2',ozgun:'o-girtlak',
  aciklama:'Gırtlağın iskeleti. Kitap önden ve arkadan görünüşü ayrı ayrı veriyor. Küçük dil kapağı (epiglottis) iki çizimde de gösterilmiyor.',
  anlar:[['on','Önden'],['arka','Arkadan']],
  svg(t,an,c){
   const rings=(x1,x2,y0)=>[0,1,2].map(i=>p(`M${x1},${y0+i*27}Q${(x1+x2)/2},${y0+i*27+9} ${x2},${y0+i*27}L${x2},${y0+i*27+19}Q${(x1+x2)/2},${y0+i*27+28} ${x1},${y0+i*27+19}Z`,c.cart2,c.ink,2.2)).join('');
   if(an!=='arka') return g(on.tr,
     p('M340,592L340,680L481,680L481,592Z',c.pink2)+rings(338,483,600)+
     p('M343,480Q410,540 480,488L470,520Q412,560 350,515Z',c.red)+
     p('M286,505Q310,560 336,580L340,600Q412,586 484,600L488,580Q530,545 544,500L526,486L482,490Q410,562 342,480L300,488Z',c.cart2,c.ink,2.6)+
     p('M247,238Q258,228 269,238L268,318Q300,280 345,277Q388,282 400,340L415,362L430,335Q440,285 485,279Q535,282 562,322L568,244Q580,234 593,244Q596,330 582,392Q562,452 530,512Q520,522 512,508L478,488Q412,508 343,480L304,508Q290,514 284,498Q256,430 249,350Z',c.cart,c.ink,2.8)+
     p('M415,366L415,494',0,c.ink,1.6,'opacity=".45"')+
     p('M285,340Q330,300 378,330Q395,400 398,470Q330,470 290,440Z M545,340Q500,300 452,330Q436,400 432,475Q500,474 540,440Z',c.bg,0,0,'opacity=".28"')+
     el(300,500,8,10,c.yel,c.ink,2)+el(521,503,8,10,c.yel,c.ink,2));
   return g(ar.tr,
     p('M789,238Q798,230 807,238L806,345Q850,292 905,289Q942,292 955,345Q965,288 1005,285Q1060,292 1098,345L1091,236Q1104,228 1116,236L1128,350Q1115,430 1066,540L1045,560L870,560L842,540Q800,460 778,350Z',c.cart,c.ink,2.8)+
     p('M822,350Q880,305 930,320L940,370L880,440L848,470Z M1085,350Q1030,300 975,320L970,370L1020,440L1058,470Z',c.ink,0,0,'opacity=".13"')+
     rings(891,1027,628)+
     p('M862,470Q880,450 905,450L1008,450Q1040,455 1058,476Q1062,520 1052,545Q1040,570 1034,618Q958,640 886,618Q880,570 852,545Q842,510 862,470Z',c.cart2,c.ink,2.8)+
     p('M958,462L958,600',0,c.bg,7,'opacity=".6"')+
     p('M885,448Q890,400 920,384L948,392L946,446Z',c.pink2,c.ink,2.6)+p('M1018,448Q1012,400 986,384L956,392L958,446Z',c.pink2,c.ink,2.6)+
     el(951,416,17,33,c.red)+
     el(930,382,15,8,c.yel,c.ink,2)+el(973,382,15,8,c.yel,c.ink,2)+
     el(859,496,12,18,c.bg,c.ink,2)+el(1046,489,12,18,c.bg,c.ink,2));
  },
  etiket(an){return an!=='arka'?on1:ar1}};
 const on1=[[1,256,270,215,270,'Tiroid (kalkan) kıkırdağın üst boynuzu','Upper horn of the thyroid cartilage'],[2,320,390,215,390,'Tiroid kıkırdak','Thyroid cartilage'],[3,296,500,215,480,'Tiroidin alt boynuzu; krikoidle eklemleşir','Lower horn of the thyroid cartilage'],[4,352,560,215,570,'Krikoid (halka) kıkırdak','Cricoid cartilage'],[5,360,645,215,650,'Nefes borusunun üst ucu','Upper end of the trachea']].map(l=>[l[0],...on.f(l[1],l[2]),...on.f(l[3],l[4]),l[5],l[6]]);
 const ar1=[[1,1106,280,1170,262,'Tiroidin üst boynuzu','Upper horn of the thyroid cartilage'],[2,1060,335,1170,325,'Tiroid kıkırdak','Thyroid cartilage'],[3,980,382,1170,388,'Santorini kıkırdağı','Santorini'],[4,995,425,1170,450,'Sağ aritenoid kıkırdak','Arytenoid of the right side'],[5,1000,520,1170,513,'Krikoid kıkırdak','Cricoid cartilage'],[6,1050,545,1170,576,'Tiroidin alt boynuzu; krikoidle eklemleşir','Lower horn of the thyroid cartilage'],[7,1000,650,1170,640,'Nefes borusunun üst ucu','Upper end of the trachea']].map(l=>[l[0],...ar.f(l[1],l[2]),...ar.f(l[3],l[4]),l[5],l[6]]);
}

/* ---------- Şekil 3: baş kesiti ---------- */
{
 const k=kutu(0,50,25,.69,40,12);
 const lab=[[1,548,352,430,300,'Östaki borusunun yutağa açıldığı yer','Opening into the pharynx of the Eustachian tube'],[2,545,410,880,130,'Yumuşak damak','Soft palate'],[3,618,428,880,214,'Boğazın ön direği (ön yutak kemeri)','Anterior pillar of the fauces'],[4,572,470,880,298,'Bademcik','Tonsil'],[5,556,515,880,382,'Boğazın arka direği','Posterior pillar of the fauces'],[6,572,630,880,466,'Epiglottis (gırtlak kapağı)','Epiglottis'],[7,538,700,880,550,'Sol aritenoid kıkırdak','Arytenoid cartilage of the left side'],[8,596,708,880,634,'Yalancı ses teli','False vocal cord'],[9,600,736,880,718,'Gerçek ses teli. İkisinin arasında Morgagni karıncığı var','True vocal cord'],[10,565,815,880,802,'Nefes borusu','Trachea'],[11,488,820,330,800,'Yemek borusu','Œsophagus, or gullet']];
 F.bas={ad:'Baş ve boğazın kesiti',sayfa:9,sekil:'Şekil 3',ozgun:'o-bas',
  aciklama:'Başın orta çizginin solundan alınmış dikey kesiti. Sesin gırtlaktan çıkıp yutaktan, ağızdan ve burundan geçtiği yol tek bakışta görülüyor.',
  anlar:[['yol','Hava ve ses yolu'],['parca','Yalnız parçalar']],
  svg(t,an,c){
   let s=p('M655,28L85,385Q45,412 60,440Q120,500 200,525Q246,545 242,610Q236,760 175,900L600,900Q640,770 650,692Q655,655 690,632Q778,582 806,540Q816,502 800,482Q814,462 804,440Q816,400 800,362Q780,338 828,326Q845,290 800,256Q740,216 706,190Q690,120 685,80Z',c.pink2,c.ink,4);
   s+=p('M648,62L95,398Q200,428 340,440Q408,470 436,400Q470,330 488,252Q500,235 515,262L540,240L572,236L650,206Q676,150 648,62Z',c.cart2,c.ink,2.5);
   s+=p('M488,252Q478,330 440,400L432,452Q440,650 382,900L352,900Q425,640 395,480Q400,440 436,400',c.cart,c.ink,2);
   [[476,478,52,84,2],[482,560,54,50,3],[478,616,52,48,5],[465,672,52,48,9],[452,725,52,46,11],[439,775,52,44,13],[424,826,54,46,14],[410,878,54,46,15]].forEach(v=>s+=`<rect x="${v[0]-v[2]/2}" y="${v[1]-v[3]/2}" width="${v[2]}" height="${v[3]}" rx="9" fill="${c.bone}" stroke="${c.ink}" stroke-width="2.4" transform="rotate(${v[4]} ${v[0]} ${v[1]})"/>`);
   // burun boşluğu
   s+=p('M578,236L705,212L792,268Q826,288 806,314Q740,328 680,344L596,352Q556,340 560,300Q566,250 578,236Z',c.oda,c.ink,2.6);
   s+=p('M585,300Q640,236 690,250Q712,262 690,276Q640,284 600,318Q580,326 585,300Z M600,334Q660,292 730,290Q752,300 730,312Q670,316 630,340Z',c.pink,c.ink,2);
   // yutak + ağız + gırtlak boşluğu
   s+=p('M508,372Q520,336 560,330L600,352Q548,372 526,452Q532,470 545,452Q566,402 612,384Q705,372 762,428L758,470Q690,432 636,458Q584,492 584,562Q586,612 612,668L634,712L640,730Q610,790 580,900L494,900Q520,800 524,724L520,690Q540,650 530,600Q512,560 514,480Z',c.oda,c.ink,2.6);
   s+=p('M524,722Q516,800 482,900L458,900Q492,800 506,700L514,560',c.pink,c.ink,2.2);
   // damak
   s+=p('M598,366Q665,340 744,332L772,424Q742,386 700,374Q645,368 604,382Z',c.bone,c.ink,2.6);
   s+=p('M604,362Q540,384 523,448Q528,466 543,452Q562,402 608,384Z',c.pink,c.ink,3);
   // direkler ve bademcik
   s+=p('M634,404Q606,430 604,486',0,c.pink,11)+p('M556,470Q540,520 552,560',0,c.pink,9)+el(575,470,15,25,c.red,c.ink,2);
   // diş ve dil
   s+=p('M640,430L660,424L664,440L684,428L690,444L710,436L714,450L734,446L738,462L756,462',0,c.bone,9);
   s+=p('M756,474Q692,436 640,458Q588,494 586,560Q592,612 640,642L752,534Q772,504 756,474Z',c.pink,c.ink,3);
   for(let i=0;i<6;i++) s+=p(`M${612+i*4},${610-i*4}Q${600+i*26},${520-i*8} ${662+i*17},${462+i*3}`,0,c.red,1.8,'opacity=".5"');
   s+=el(772,512,18,42,c.bone,c.ink,2.4)+p('M770,400L776,462',0,c.bone,10);
   // epiglottis
   s+=p('M552,574Q546,616 580,666Q604,704 630,716L636,706Q610,684 594,656Q566,612 560,574Q556,568 552,574Z',c.yel,c.ink,2.4);
   // aritenoid, teller
   s+=p('M524,722Q526,692 540,690Q548,700 540,724Z',c.cart,c.ink,2.4);
   s+=p('M542,708Q590,702 630,714',0,c.pink,8)+p('M538,728Q590,724 636,732',0,c.tel,9)+p('M538,728Q590,724 636,732',0,c.red,4);
   s+=p('M596,790L622,742L644,722Q636,770 612,830L598,900L578,900Z',c.cart,c.ink,2.2);
   if(an==='yol'){
     const yol='M545,900L575,770L588,728L560,640L548,540L560,430';
     s+=p(yol,0,c.yel,9,`stroke-dasharray="3 26" stroke-dashoffset="${R(-t*70)}"`);
     s+=p('M556,440Q600,408 700,406L820,470',0,c.yel,9,`stroke-dasharray="3 26" stroke-dashoffset="${R(-t*70)}"`);
     s+=p('M548,420Q540,360 610,330L830,306',0,c.yel,6,`stroke-dasharray="3 26" stroke-dashoffset="${R(-t*50)}" opacity=".8"`);
   }
   return `<g clip-path="inset(0)">${g(k.tr,s)}</g>`;
  },
  etiket(){return lab.map(l=>[l[0],...k.f(l[1],l[2]),...k.f(l[3],l[4]),l[5],l[6]])}};
}

/* ---------- Şekil 4: akciğerler ---------- */
{
 const k=kutu(0,545,85,.7,400,12);
 const dal={sol:[[[[520,532],[440,588]],44],[[[438,590],[430,500],[425,378]],18],[[[428,470],[380,398]],12],[[[430,505],[328,484]],13],[[[436,470],[462,402]],10],[[[434,530],[362,562]],13],[[[425,606],[330,626],[232,622]],17],[[[300,632],[262,668]],10],[[[418,628],[404,740]],20],[[[404,650],[312,748],[206,768]],16],[[[310,750],[292,800],[272,885]],11],[[[404,738],[432,834]],11],[[[402,736],[322,846]],12],[[[404,740],[386,865]],10]],
  sag:[[[[570,532],[690,572]],42],[[[694,572],[722,480],[748,398]],18],[[[714,500],[664,430]],13],[[[722,500],[798,444]],11],[[[728,540],[848,528]],12],[[[720,580],[800,604],[890,612]],17],[[[838,608],[892,652]],9],[[[704,590],[714,690]],26],[[[704,650],[606,634]],12],[[[706,690],[634,752]],14],[[[718,690],[742,830]],17],[[[742,828],[704,888]],9],[[[744,828],[772,886]],9],[[[704,700],[656,852]],12],[[[736,690],[806,770],[824,888]],13],[[[742,676],[872,716]],11],[[[806,760],[876,790]],9]]};
 const sol='M500,505C502,420 480,350 420,350C330,350 255,410 225,490C180,590 158,720 172,925L372,905C420,862 470,850 495,835C520,800 525,740 500,720C530,680 528,620 522,575Z';
 const sag='M588,505C590,420 620,350 690,352C780,360 830,430 862,520C900,620 916,760 910,925L640,905C604,860 600,770 602,720C600,680 580,660 575,580Z';
 const giz=(l,c)=>{const a=l.map(d=>boru(d[0],d[1],c.pink,c.ink));return a.map(x=>x[0]).join('')+a.map(x=>x[1]).join('')};
 F.akciger={ad:'Akciğerler, nefes borusu ve gırtlak',sayfa:10,sekil:'Şekil 4',ozgun:'o-akciger',
  aciklama:'Körüğün kendisi. Nefes borusu iki ana dala ayrılır, dallar akciğerin içine yayılır ve küçük keseciklerde biter.',
  anlar:[['dongu','Nefes alıp verme'],['al','Nefes al'],['ver','Nefes ver']],
  svg(t,an,c){
   const o=an==='al'?yumusak((t%4)/3):an==='ver'?1-yumusak((t%4)/3):osc(t,6);
   const icer=an==='al'||(an==='dongu'&&(t%6)<3);
   const z=1+.07*o; const zg=`translate(545,560) scale(${R(z*100)/100},${R((1+.06*o)*100)/100}) translate(-545,-560)`;
   let s=g(zg,p(sol,c.pink2,c.ink,4)+p(sag,c.pink2,c.ink,4)+p('M196,600Q300,640 420,740 M890,640Q800,690 690,760',0,c.ink,2,'opacity=".25"')+giz(dal.sol,c)+giz(dal.sag,c));
   s+=p('M508,232L508,505Q520,540 545,540Q572,540 580,505L580,232Z',c.cart2,c.ink,3.5);
   for(let i=0;i<11;i++) s+=p(`M511,${250+i*23}Q545,${260+i*23} 577,${250+i*23}`,0,c.ink,2.4,'opacity=".55"');
   s+=p('M494,190L508,232L580,232L592,190Q545,172 494,190Z',c.cart2,c.ink,3)+p('M486,190Q476,150 488,130L504,96Q526,86 540,110L547,136L556,108Q570,86 594,98L608,130Q612,160 596,192Q545,172 486,190Z',c.cart,c.ink,3.5);
   const y=(a,b)=>p(a,0,c.yel,11,`stroke-dasharray="1 30" stroke-dashoffset="${R((icer?-1:1)*t*80)}"`);
   s+=y('M545,120L545,520L440,588L404,740L320,846')+y('M545,520L690,572L714,690L742,830')+y('M440,588L430,500L425,384')+y('M690,572L722,480L746,402');
   return g(k.tr,s);
  },
  etiket(){return [[1,575,140,700,130,'Gırtlağın tiroid kıkırdağı','Thyroid cartilage of the larynx'],[2,570,212,700,208,'Gırtlağın krikoid kıkırdağı','Cricoid cartilage of the larynx'],[3,560,330,700,286,'Nefes borusu; akciğerde dallanıp keseciklerde biten bronşlarla sonlanır','Trachea, or wind-pipe']].map(l=>[l[0],...k.f(l[1],l[2]),...k.f(l[3],l[4]),l[5],l[6]])}};
}

/* ---------- Şekil 5: göğüs kafesi ---------- */
{
 const k=kutu(0,625,75,1.36,400,14);
 const kab=[[512,150,138],[496,178,162],[484,208,188],[476,240,214],[470,272,240],[465,304,266],[464,334,292],[466,362],[471,388],[478,412]];
 const uc=[[566,340],[546,372],[524,404]];
 F.kafes={ad:'Göğüs kafesi ve diyafram',sayfa:11,sekil:'Şekil 5',ozgun:'o-kafes',
  aciklama:'Koni biçimli kafes. Özgün şekilde diyafram çizilmemiş (“not represented”). Burada kitabın tarifine göre eklendi: hafif kubbeli, kafesin tabanını kapatan geniş ve ince kas.',
  anlar:[['dongu','Diyafram çalışırken'],['kaburga','Kaburga grupları']],
  svg(t,an,c){
   const o=an==='kaburga'?0:osc(t,5);
   const yan=(m)=>{const X=x=>m?1250-x:x;let a='',b='';
    kab.forEach((r,i)=>{const yk=-7*o,xo=r[0]-5*o,yo=r[1]+yk;const col=i<7?c.cart:c.yel;
      const arka=`M${X(608)},${yo-14}C${X(570)},${yo-46} ${X(xo+8)},${yo-34} ${X(xo)},${yo}`;
      a+=p(arka,0,c.ink,11,'opacity=".9"')+p(arka,0,c.cart2,7.5);
      const son=i<7?[604,r[2]+yk*.5]:[uc[i-7][0],uc[i-7][1]+yk*.6];
      const on=`M${X(xo)},${yo}C${X(xo+2)},${yo+34} ${X(lerp(xo,son[0],.55))},${lerp(yo,son[1],.55)+26} ${X(son[0])},${son[1]}`;
      b+=p(on,0,c.ink,14.5)+p(on,0,col,10.5)});
    const kk=`M${X(524)},${404-4*o}Q${X(556)},${356-4*o} ${X(606)},${304-3*o}`;
    b=p(kk,0,c.ink,13)+p(kk,0,c.yel,9)+b;
    [[356,498,448],[374,522,462]].forEach(f=>{const d=`M${X(606)},${f[0]}Q${X(545)},${f[0]+8} ${X(f[1])},${f[2]-3*o}`;a+=p(d,0,c.ink,14)+p(d,0,c.pink,10)});
    return [a,b]};
   const L=yan(0),Rr=yan(1);
   let s='';for(let i=0;i<14;i++){const y=82+i*30;s+=`<rect x="${605-i*.4}" y="${y}" width="${40+i*.8}" height="25" rx="5" fill="${c.bone}" stroke="${c.ink}" stroke-width="2"/>`}
   s+=L[0]+Rr[0];
   const h=lerp(300,366,o);
   const di=`M480,${420-4*o}C520,${h+8} 570,${h} 625,${h+6}C680,${h} 730,${h+8} 770,${420-4*o}C730,${h+44} 690,${h+22} 625,${h+26}C560,${h+22} 520,${h+44} 480,${420-4*o}Z`;
   if(an!=='kaburga') s+=p(di,c.red,c.ink,2.6,'opacity=".94"');
   s+=L[1]+Rr[1];
   // köprücük + göğüs kemiği
   [0,1].forEach(m=>{const X=x=>m?1250-x:x;const d=`M${X(606)},${128-5*o}Q${X(530)},${108-5*o} ${X(440)},${122-5*o}`;s+=p(d,0,c.ink,14)+p(d,0,c.bone,10)});
   s+=p(`M598,${122-4*o}Q625,${134-4*o} 652,${122-4*o}L642,${178-4*o}L642,${290-4*o}Q640,${308-4*o} 632,${312-4*o}L625,${346-4*o}L618,${312-4*o}Q610,${308-4*o} 608,${290-4*o}L608,${178-4*o}Z`,c.bone,c.ink,3);
   if(an!=='kaburga') s+=ok(700,h-34+30*(1-o)*0,700,h-6,c.yel,4);
   return g(k.tr,s);
  },
  etiket(an){const L=[[1,625,220,625,240,'Göğüs kemiği (sternum)','Sternum'],[2,470,262,425,262,'Göğüs kemiğine bağlı yedi kaburga','Seven united to the sternum'],[3,482,400,425,372,'Kıkırdakla birbirine bağlı üç kaburga','Three attached by a cartilaginous border'],[4,512,452,425,452,'İki yüzen kaburga','Two are floating'],[5,625,470,700,482,'Omurga','Vertebral column']];
   if(an!=='kaburga') L.push([6,750,398,822,430,'Diyafram (metne göre eklendi)','Diaphragm (not represented)']);
   return L.map(l=>[l[0],...k.f(l[1],l[2]),...k.f(l[3],l[4]),l[5],l[6]])}};
}

/* ---------- Metne göre: üç soluk alma biçimi ---------- */
F.solunum={ad:'Üç soluk alma biçimi',sayfa:11,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Kitapta bu üç durum yalnızca sözle anlatılıyor. Yandan bakış: karın, kaburga ve diyaframın her birinde ne yaptığını gösterir.',
 anlar:[['karin','Karından (kısmi)'],['gogus','Göğüsten (tam)'],['kopru','Köprücükten']],
 svg(t,an,c){
  const o=osc(t,5); const kar=an==='karin',gog=an==='gogus',kop=an==='kopru';
  const g1=gog?34*o:kop?8*o:0, kr=kar?30*o:gog?-14*o:0, om=kop?26*o:0, up=gog?14*o:kop?16*o:0;
  // yüz sola bakar; ön taraf solda
  let s=p(`M340,40Q300,44 296,92L280,120L298,128Q296,160 330,164L340,176L342,${204-om}Q290,${214-om} 268,${250-om}Q${238-g1},${300-up} ${236-g1},${350-up*.6}Q${244-g1*.6},400 ${252-kr},440Q${250-kr},510 280,580L520,580Q540,470 532,400Q556,320 536,${250-om}Q500,${212-om} 436,${202-om}L436,150Q458,120 446,84Q420,36 340,40Z`,c.pink2,c.ink,4);
  // omurga
  for(let i=0;i<11;i++) s+=`<rect x="${472+Math.sin(i*.55)*10}" y="${222+i*32}" width="30" height="24" rx="6" fill="${c.bone}" stroke="${c.ink}" stroke-width="2"/>`;
  // akciğer
  const dy=kar?lerp(392,424,o):gog?lerp(392,440,o):lerp(392,398,o);
  const lx=270-g1*.85, ly=246-om*.5-(kop?10*o:0);
  s+=p(`M392,${ly-14}Q300,${ly-6} ${lx+4},${330-up*.6}Q${lx-4},${370} ${lx+6},${dy+10}Q370,${dy-60+ (kar?46*o:gog?56*o:4*o)} 480,${dy+26}Q488,300 460,${ly+10}Q430,${ly-14} 392,${ly-14}Z`,c.pink,c.ink,3);
  s+=p(`M392,150L392,${ly+70}`,0,c.ink,22)+p(`M392,150L392,${ly+70}`,0,c.cart2,16)+p(`M392,${ly+70}L340,${ly+118}M392,${ly+70}L436,${ly+120}`,0,c.cart2,10);
  // diyafram
  const tep=dy-58+(kar?46*o:gog?56*o:4*o);
  s+=p(`M${lx-2},${dy+14}Q370,${tep} 484,${dy+30}`,0,c.ink,17)+p(`M${lx-2},${dy+14}Q370,${tep} 484,${dy+30}`,0,c.red,12);
  // kaburgalar
  for(let i=0;i<5;i++){const y=262+i*28,d=`M486,${y-6}Q380,${y+34-up} ${lx-4+Math.abs(2-i)*5},${y+36-up*1.5}`;s+=p(d,0,c.ink,9,'opacity=".75"')+p(d,0,c.cart,6)}
  // hava
  s+=p(`M200,128L292,126Q380,128 392,160L392,${ly+60}`,0,c.yel,8,`stroke-dasharray="1 24" stroke-dashoffset="${R(((t%5)<2.5?-1:1)*t*60)}"`);
  if(kar) s+=ok(200,452,lerp(206,176,o),452,c.red,7);
  if(gog){s+=ok(196,340,lerp(196,160,o),lerp(340,322,o),c.red,7)+ok(180,470,214,470,c.red,7)}
  if(kop) s+=ok(236,252,236,lerp(238,198,o),c.red,7)+ok(566,252,566,lerp(238,198,o),c.red,7);
  const yz=kar?['Diyafram düzleşir','Karın hafifçe öne çıkar','Kaburgalar oynamaz']:gog?['Diyafram tam kasılır','Kaburgalar yükselir','Karın içeri çekilir']:['Alt kaburgalar','genişleyemezse nefes','köprücükten alınır'];
  return g('translate(-104,0)',s)+yz.map((x,i)=>yazi(456,300+i*(c.fs*1.7),x,c,{a:'start'})).join('');
 },
 etiket(){return []}};

/* ---------- Şekil 6-7-8: glottis ---------- */
{
 const sk=kutu(0,345,200,1.22,205,300), sg=kutu(0,0,0,1.75,588,170);
 F.glottis={ad:'Glottis: açık, kapalı, titreşen',sayfa:12,sekil:'Şekil 6, 7 ve 8',ozgun:'o-glottis',
  aciklama:'Solda aynadan (laringoskop) görünüş, sağda yatay kesit. Üçgen biçim sessizliğin, çizgi biçim çalışmanın hâlidir. Kitaptaki noktalı çizgiler burada hareketle gösteriliyor.',
  anlar:[['acik','Açık (nefes)'],['kapan','Açıktan kapalıya'],['titres','Titreşim (yavaşlatılmış)'],['parlak','Parlak ses'],['ortulu','Örtülü ses']],
  svg(t,an,c){
   let o=an==='acik'?1:an==='kapan'?osc(t,5):0, d=0;
   if(an==='titres'||an==='parlak') d=Math.max(0,Math.sin(t*4.2))*.16;
   if(an==='ortulu') d=.07+Math.max(0,Math.sin(t*4.2))*.11;
   const q=o+d;
   // ayna görünüşü: ön taraf (epiglottis) altta
   const w=34*q, uy=128, ax=345, ay=252;
   let s=p('M232,232Q236,140 300,104Q345,82 392,104Q454,140 458,232Q345,300 232,232Z',c.pink,c.ink,3);
   s+=p(`M${ax-30-20*q},${uy-4}Q262,170 262,232Q310,262 ${ax-6},${ay+4}Z M${ax+30+20*q},${uy-4}Q428,170 428,232Q380,262 ${ax+6},${ay+4}Z`,c.pinkk,c.ink,2);
   s+=p(`M${ax-w},${uy}L${ax},${ay}L${ax+w},${uy}Q${ax},${uy-10} ${ax-w},${uy}Z`,c.derin,0);
   s+=p(`M${ax-w-1},${uy}L${ax-1},${ay}L${ax-26},${ay-16}L${ax-w-25},${uy+4}Z`,c.tel,c.ink,2)+p(`M${ax+w+1},${uy}L${ax+1},${ay}L${ax+26},${ay-16}L${ax+w+25},${uy+4}Z`,c.tel,c.ink,2);
   s+=el(ax-15-22*q,112,15,12,c.yel,c.ink,2.2)+el(ax+15+22*q,112,15,12,c.yel,c.ink,2.2);
   s+=p('M214,214Q235,198 258,222Q345,306 432,222Q455,198 476,214Q496,240 470,262Q345,330 220,262Q194,240 214,214Z',c.cart,c.ink,3)+p('M238,230Q345,322 452,230',0,c.bg,5,'opacity=".8"');
   let L=g(sk.tr,s);
   // yatay kesit: ön uç üstte
   const th=(o*28+d*50)*Math.PI/180, px=38+18*o,py=117+45;
   const vx=px-38*Math.cos(th)+45*Math.sin(th), vy=py-38*Math.sin(th)-45*Math.cos(th);
   let r=p('M-84,56Q-44,8 0,0Q44,8 84,56L76,64Q40,22 0,14Q-40,22 -76,64Z',c.cart,c.ink,2.2);
   r+=p('M-64,196Q0,228 64,196L58,178Q0,204 -58,178Z',c.cart2,c.ink,2.2);
   const ax2=px-38*Math.cos(th)-13*Math.sin(th),ay2=py-38*Math.sin(th)+13*Math.cos(th);
   r+=p(`M0,10L${R(vx)},${R(vy)}L${R(ax2)},${R(ay2)}Q0,${R(ay2+10)} ${R(-ax2)},${R(ay2)}L${R(-vx)},${R(vy)}Z`,o+d>.02?c.derin:'none',0);
   [1,-1].forEach(m=>{
     r+=g(`scale(${m},1)`,p(`M0,10L${R(vx)},${R(vy)}L${R(vx+13)},${R(vy+4)}Q${R(vx/2+24)},70 0,10Z`,c.pink,c.ink,2.2)+
       g(`translate(${px},${py}) rotate(${R(th*180/Math.PI)}) translate(-38,-45)`,p('M0,-3Q6,14 24,20Q62,28 62,48Q54,70 28,62Q8,60 0,58Z',c.yel,c.ink,2.4))+
       ok(52,168,20,218,c.red,3.6));
   });
   if(an==='titres'||an==='parlak'||an==='ortulu'){
     const f=(t*4.2/(2*Math.PI))%1; r+='';
   }
   L+=g(sg.tr,r);
   L+=yazi(205,118,'Aynadan',c)+yazi(588,118,'Yatay kesit',c);
   if(an==='parlak'||an==='ortulu'||an==='titres'){
     // hava patlamaları
     const y=572; let z='';
     for(let i=0;i<9;i++){const x=((i*92+t*62)%828)-20;z+=an==='ortulu'?el(x,y,30,9,c.yel,0,0,'opacity=".75"'):el(x,y,16,16,c.yel,c.ink,2)}
     if(an==='ortulu') z+=p(`M0,${y}L800,${y}`,0,c.yel,8,'opacity=".6"');
     L+=z;
   }
   return L;
  },
  etiket(an){const o=an==='acik'?1:0;const A=[['a',345+15+22*o,112,440,82,'Aritenoid üzerindeki Santorini kıkırdağının kabartısı','Eminence formed by the cartilage of Santorini'],['b',345+16+20*o,175,505,140,'Gerçek ses teli; ikisinin arası glottis','The true vocal cord'],['c',415,205,520,196,'Yalancı ses telleri','The false vocal cords'],['d',400,290,470,318,'Epiglottis (kuş bakışı)','The epiglottis']].map(l=>[l[0],...sk.f(l[1],l[2]),...sk.f(l[3],l[4]),l[5],l[6]]);return A}};
}

/* ---------- Şekil 9: gırtlağın yandan yana kesiti + registerler ---------- */
{
 const k=kutu(0,490,70,1.24,290,12);
 F.kesit={ad:'Ses tellerinin kesiti ve üç register',sayfa:13,sekil:'Şekil 9',ozgun:'o-kesit',
  aciklama:'Gırtlağın yandan yana kesiti. Göğüs, orta ve kafa seçenekleri kitabın 15. PDF sayfasındaki tarife göre çizildi: temasın derinliği ve titreşen boy değişir.',
  anlar:[['nefes','Nefes (açık)'],['gogus','Göğüs registeri'],['orta','Orta (falsetto)'],['kafa','Kafa registeri']],
  svg(t,an,c){
   const nef=an==='nefes';const v=nef?0:Math.max(0,Math.sin(t*(an==='gogus'?4:an==='orta'?5.4:7)));
   const gap=nef?20:v*(an==='gogus'?9:an==='orta'?7:5);
   const T=an==='gogus'||nef?44:an==='orta'?12:9, y0=334;
   const kal=an==='kafa'?.72:1;
   let s=p('M405,112Q410,72 450,76Q490,92 530,76Q572,78 572,130L565,215Q570,245 590,262Q602,300 576,400L566,560L418,560L404,400Q374,300 382,262Q410,245 415,215Z',c.pink2,c.ink,3);
   s+=p('M420,120Q424,88 452,90Q490,104 528,90Q556,92 558,124L548,200Q520,262 490,276Q458,262 432,200Z',c.yel,c.ink,2.2,'opacity=".92"');
   s+=p('M388,268Q400,262 408,276L412,392Q404,402 398,390Q382,320 388,268Z M592,268Q580,262 572,276L568,392Q576,402 582,390Q598,320 592,268Z',c.cart,c.ink,2.4);
   s+=el(426,456,12,36,c.cart2,c.ink,2.4)+el(554,456,12,36,c.cart2,c.ink,2.4)+el(426,522,10,20,c.cart2,c.ink,2.4)+el(554,522,10,20,c.cart2,c.ink,2.4);
   // boşluk
   s+=p(`M452,228Q490,258 528,228L506,296Q512,304 520,300Q552,290 552,318Q550,344 520,${y0}L460,${y0}Q430,344 428,318Q428,290 460,300Q470,304 474,296Z`,c.derin,c.ink,2.2);
   s+=p(`M478,${y0-8}L502,${y0-8}L506,400Q536,440 540,560L440,560Q444,440 474,400Z`,c.derin,c.ink,2.2);
   [1,-1].forEach(m=>{const X=x=>490+m*x;
     const d=`M${X(gap)},${y0}Q${X(gap-1)},${y0+T*.5} ${X(gap+1)},${y0+T}Q${X(gap+10)},${y0+T+26} ${X(46)},470L${X(66)},420Q${X(72)},350 ${X(62)},336Q${X(38)},${y0+4} ${X(gap)},${y0}Z`;
     s+=p(d,c.pink,c.ink,2.6)+p(`M${X(26+gap*.4)},${y0+14}Q${X(60)},${y0+4} ${X(62)},${y0+26}Q${X(58)},400 ${X(48)},420Q${X(26)},${y0+50} ${X(26+gap*.4)},${y0+14}Z`,c.red);
     s+=p(`M${X(gap)},${y0}Q${X(gap-1)},${y0+T*.5} ${X(gap+1)},${y0+T}`,0,c.yel,6);
     s+=p(`M${X(16)},296Q${X(30)},282 ${X(40)},292`,0,c.pink,9);
   });
   let r='';
   if(!nef){
     // yukarıdan boy şeması
     const x=662,y1=150,y2=455,b=an==='kafa'?350:y2; const a=an==='gogus'?16:an==='orta'?8:6;
     r+=yazi(x,104,'Titreşen boy',c)+p(`M${x-52},${y1}L${x-52},${y2}L${x+52},${y2}L${x+52},${y1}Q${x},${y1-26} ${x-52},${y1}Z`,c.pink2,c.ink,3);
     const n=v*a;
     r+=p(`M${x},${y1}Q${x-n*1.6},${(y1+b)/2} ${x},${b}Q${x+n*1.6},${(y1+b)/2} ${x},${y1}Z`,c.derin,c.yel,an==='gogus'?9:4.5);
     r+=p(`M${x-30},${y2}L${x-4},352L${x-3},${y2}Z M${x+30},${y2}L${x+4},352L${x+3},${y2}Z`,c.cart,c.ink,2.6);
     if(an==='kafa') r+=p(`M${x},354L${x},${y2-4}`,0,c.ink,4);
     const m={gogus:['bütün boy,','bütün derinlik'],orta:['yalnız','kenarlar değer'],kafa:['yalnız','ses telleri']}[an];
     r+=yazi(x,y2+c.fs*1.6,m[0],c)+yazi(x,y2+c.fs*2.9,m[1],c);
   }
   return g(nef?'translate(110,0)':'',`<g clip-path="inset(0)">${g(k.tr,s)}</g>`)+r;
  },
  etiket(an){const L=[[1,470,170,350,130,'Epiglottis yastığı','Cushion of the epiglottis'],[2,398,330,338,250,'Tiroid kıkırdak','Section of the thyroid cartilage'],[3,426,456,338,440,'Krikoid kıkırdak','Section of the cricoid'],[4,426,522,338,516,'Nefes borusunun ilk halkası','First ring of the trachea'],[5,520,296,640,238,'Yalancı ses teli','The false cord in section'],[6,540,318,640,304,'Morgagni karıncığı','The ventricle of Morgagni'],[7,530,370,640,372,'Gerçek ses teli ve içindeki kas','The true vocal cord in section']];
   const kay=an==='nefes'?110:0;return L.map(l=>{const a=k.f(l[1],l[2]),b=k.f(l[3],l[4]);if(l[0]>4&&!kay)b[0]-=0;return [l[0],a[0]+kay,a[1],b[0]+kay,b[1],l[5],l[6]]})}};
}

/* ---------- Şekil 10: telin gerilmesi ---------- */
{
 const k=kutu(0,885,95,1.3,390,20);
 F.kikirdak={ad:'Ses teli nasıl gerilir',sayfa:13,sekil:'Şekil 10',ozgun:'o-kesit',
  aciklama:'Gırtlağın sağ yandan taslağı. Krikotiroid kas kasılınca krikoid kıkırdak d noktası çevresinde döner, a ile b arasındaki uzaklık büyür ve ses teli gerilir.',
  anlar:[['dongu','Gevşek ve gergin'],['gevsek','Gevşek'],['gergin','Gergin']],
  svg(t,an,c){
   const o=an==='gevsek'?0:an==='gergin'?1:osc(t,4), a=-10*o, th=a*Math.PI/180;
   const dn=(x,y)=>[825+(x-825)*Math.cos(th)-(y-378)*Math.sin(th),378+(x-825)*Math.sin(th)+(y-378)*Math.cos(th)];
   const v=dn(845,262);
   let s='';[0,1,2].forEach(i=>s+=`<rect x="808" y="${420+i*36}" width="130" height="32" rx="6" fill="${c.cart2}" stroke="${c.ink}" stroke-width="2.6"/>`);
   const kr=p('M778,276Q776,330 788,372Q796,412 812,420L938,416Q960,388 938,358L870,322Q826,284 800,274Z',c.cart2,c.ink,3)+p('M774,206Q766,202 772,196Q792,204 800,236L847,260Q838,272 802,275Q776,276 780,262Q792,238 774,206Z',c.yel,c.ink,2.8);
   s+=o>.03?g('',p('M778,276Q776,330 788,372Q796,412 812,420L938,416Q960,388 938,358L870,322Q826,284 800,274Z M774,206Q792,204 800,236L847,260Q838,272 802,275Q776,276 780,262Q792,238 774,206Z',0,c.ink,2,'stroke-dasharray="3 7" opacity=".55"')):'';
   s+=g(`rotate(${R(a*10)/10} 825 378)`,kr);
   s+=p('M755,100C745,100 742,114 748,130L790,215L800,330Q804,390 825,394Q842,388 834,355Q830,325 860,322L900,330L975,318Q985,290 995,265L1018,235Q1026,170 985,137Q950,122 900,148Q840,182 805,170Q782,155 770,115Q765,100 755,100Z',c.cart,c.ink,3,'fill-opacity=".62"');
   const tt=o>.6?Math.sin(t*40)*1.2:Math.sin(t*14)*4*(1-o);
   const d=`M${R(v[0])},${R(v[1])}Q${R((v[0]+998)/2)},${R(263+tt+7*(1-o))} 998,264`;
   s+=p(d,0,c.ink,lerp(15,10,o))+p(d,0,c.red,lerp(10,5.5,o));
   s+=el(825,378,5,5,c.ink);
   s+=ok(966,404,lerp(972,982,o),lerp(382,350,o),c.red,5)+ok(1022,276,lerp(1012,999,o),lerp(296,322,o),c.red,5);
   return g(k.tr,s);
  },
  etiket(){return [['a',800,250,712,250,'Aritenoid kıkırdak','The arytenoid cartilage'],['b',930,263,930,205,'Ses teli','The vocal cord'],['c',800,395,712,395,'Krikoid kıkırdak','The cricoid cartilage'],['d',825,378,880,378,'Hareketin varsayılan merkezi','The ideal centre of movement']].map(l=>[l[0],...k.f(l[1],l[2]),...k.f(l[3],l[4]),l[5],l[6]])}};
}

/* ---------- Şekil 12-15: tınılar ---------- */
{
 const k=kutu(0,250,85,1.72,46,16);
 F.tini={ad:'Açık ve koyu tını',sayfa:18,sekil:'Şekil 12, 13, 14 ve 15',ozgun:'o-tini',
  aciklama:'Gırtlak ile yumuşak damak hep ters yönde hareket eder. Açık tınıda gırtlak yükselir, damak iner. Koyu tınıda damak kalkar, gırtlak iner. Sağda aynı alanın ağızdan görünüşü var.',
  anlar:[['dongu','Açıktan koyuya'],['acik','Açık (parlak)'],['koyu','Koyu (kapalı)']],
  svg(t,an,c){
   const o=an==='acik'?0:an==='koyu'?1:osc(t,5);
   const pd=lerp(232,200,o), pdx=lerp(400,404,o), ly=lerp(-8,20,o);
   let s=p('M293,60L292,140L284,156L262,200Q256,220 286,219Q294,226 290,242Q288,250 296,252 L300,262Q306,312 332,312L384,309Q400,320 405,345Q424,372 424,440L512,440Q488,250 440,130L420,60Z',c.pink2,c.ink,3);
   // boşluklar
   s+=p(`M292,160L276,194Q286,214 320,212L372,209Q392,${lerp(212,199,o)} ${pdx},${pd-4}L420,196Q440,260 450,440L430,440Q428,340 424,306Q420,270 412,284Q398,248 366,245Q330,245 322,258L300,250L306,238Q314,222 340,220L372,216Q392,${lerp(222,207,o)} ${pdx-3},${pd+5}`,c.oda);
   s+=p('M419,190Q440,250 450,440',0,c.ink,3);
   // damak
   s+=p('M286,214Q300,216 320,211L372,207L372,218L336,221Q314,224 306,240L298,236Z',c.bone,c.ink,2);
   const da=`M370,212Q392,${lerp(212,200,o)} ${pdx},${pd}`;
   s+=p(da,0,c.ink,15)+p(da,0,c.pink,11);
   // dil
   s+=p(`M320,262Q330,${lerp(242,247,o)} 364,${lerp(243,249,o)}Q402,${lerp(248,256,o)} 412,300L400,${330}Q380,306 332,308Q314,300 312,268Z`,c.pink,c.ink,2.6);
   // gırtlak kutusu
   const G=`translate(0,${R(ly)})`;
   s+=g(G,p('M414,306Q412,282 419,276Q428,286 424,312Z',c.yel,c.ink,2)+p('M402,316L430,312L434,372L410,376Z',c.cart,c.ink,2.6)+p('M446,318L460,322L464,374L450,374Z',c.cart,c.ink,2.4)+p('M430,344L448,346',0,c.red,5));
   s+=ok(484,o>.5?322:374,484,o>.5?376:320,c.red,4.4);
   s+=ok(388,o>.5?198:176,388,o>.5?176:200,c.red,4);
   let L=`<g clip-path="inset(0)">${g(k.tr,s)}</g>`;
   // ağızdan görünüş
   const h=lerp(150,205,o),cx=652,by=370;
   let m=p(`M${cx-112},${by}C${cx-110},${by-h*.8} ${cx-50},${by-h} ${cx-14},${by-h}Q${cx},${by-h+lerp(30,22,o)} ${cx+14},${by-h}C${cx+50},${by-h} ${cx+110},${by-h*.8} ${cx+112},${by}Q${cx},${by-26} ${cx-112},${by}Z`,c.derin,c.ink,4);
   m+=p(`M${cx-112},${by}C${cx-110},${by-h*.7} ${cx-80},${by-h*.86} ${cx-66},${by-h*.86}Q${cx-92},${by-h*.4} ${cx-84},${by-8}Z M${cx+112},${by}C${cx+110},${by-h*.7} ${cx+80},${by-h*.86} ${cx+66},${by-h*.86}Q${cx+92},${by-h*.4} ${cx+84},${by-8}Z`,c.pink,c.ink,3);
   m+=p(`M${cx-112},${by}Q${cx},${by-34} ${cx+112},${by}Q${cx+100},${by+44} ${cx},${by+46}Q${cx-100},${by+44} ${cx-112},${by}Z`,c.pink,c.ink,4)+p(`M${cx},${by-10}L${cx},${by+36}`,0,c.red,3);
   L+=m+yazi(cx,by+46+c.fs*1.6,o>.5?'Koyu (sombre)':'Açık (clair)',c)+yazi(cx,by-225,'Ağızdan görünüş',c);
   return L;
  },
  etiket(an){const o=an==='koyu'?1:0;return [[1,398,o?205:226,500,140,'Yumuşak damak','Soft palate'],[2,416,340+(o?20:-8),340,372,'Gırtlak','Larynx'],[3,360,275,250,300,'Dil','Tongue'],[4,434,262,506,214,'Yutak','Pharynx']].map(l=>[l[0],...k.f(l[1],l[2]),...k.f(l[3],l[4]),l[5],l[6]])}};
}

/* ---------- Metne göre: kibrit deneyi ---------- */
F.kibrit={ad:'Kibrit deneyi: parlak ve örtülü ses',sayfa:14,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Kitaptaki sınama: ağzın önüne yanan bir kibrit tutulur. Parlak ses alevi oynatmaz, örtülü ses kaçan havayla oynatır.',
 anlar:[['parlak','Parlak ses'],['ortulu','Örtülü ses']],
 svg(t,an,c){const v=an==='ortulu';
  let s=p('M470,40Q360,50 356,140L322,196L356,210L352,232L372,240L354,256Q362,300 420,300L446,330L440,420Q360,440 330,600L760,600Q740,430 640,410L630,300Q680,240 664,150Q630,40 470,40Z',c.pink2,c.ink,5);
  s+=p('M352,232L372,240L354,256L392,248Z',c.derin,c.ink,3)+p('M520,60Q640,60 640,190Q630,270 600,300Q690,260 684,150Q650,20 480,34Q440,40 420,60Q460,50 520,60Z',c.sac)+el(408,158,8,8,c.ink);
  s+=p('M392,248Q480,250 520,320L530,420',0,c.oda,26)+p('M508,392L548,384',0,v?c.pink:c.red,v?8:12);
  const f=v?-46-22*Math.sin(t*9):Math.sin(t*2)*2, w=v?16:20;
  s+=p('M178,470L178,322',0,c.bone,13)+p('M178,470L178,322',0,c.ink,2,'opacity=".5"')+p('M178,332L178,318',0,c.red,16);
  s+=p(`M${178-w},300Q${178-w+f*.3},270 ${178+f},${v?232:206}Q${178+w+f*.4},266 ${178+w},300Q178,326 ${178-w},300Z`,c.yel,c.ink,3);
  if(v) for(let i=0;i<4;i++){const x=330-((t*120+i*40)%160);s+=p(`M${x},${238+i%2*18}q-14,-10 -28,0`,0,c.kas,5)}
  else for(let i=0;i<4;i++){const r=20+((t*70+i*50)%200);s+=p(`M${R(352-r*.75)},${R(244-r*.66)}A${r},${r} 0 0 0 ${R(352-r*.75)},${R(244+r*.66)}`,0,c.red,4,`opacity="${R(1-r/220)}"`)}
  return s+yazi(178,520,v?'Alev oynar':'Alev oynamaz',c)+yazi(178,520+c.fs*1.4,v?'hava kaçıyor':'glottis tam kapanıyor',c,{w:500});
 },etiket(){return []}};

/* ---------- Metne göre: atak ---------- */
F.atak={ad:'Sesin atağı',sayfa:20,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Bir sesin başlayışı üç hâlde. Glottis vuruşu sesi doğru yükseklikte, temiz ve net başlatır. Kitabın istemediği iki başlangıç: aşağıdan kayarak girmek ve nefes gürültüsüyle girmek.',
 anlar:[['temiz','Glottis vuruşu'],['kayan','Kaydırarak giriş'],['nefesli','Nefes gürültüsü']],
 svg(t,an,c){const T=(t%4)/3, X=x=>100+x*600, y=300, k=Math.min(1,T);
  let s='';for(let i=0;i<5;i++) s+=p(`M60,${200+i*50}L740,${200+i*50}`,0,c.ink,i===2?3:1.6,`opacity="${i===2?.8:.25}"`);
  const x0=.22;s+=p(`M${X(x0)},150L${X(x0)},450`,0,c.ink,2.4,'stroke-dasharray="6 8"')+yazi(X(x0),136,'notanın başı',c,{w:500});
  let d='';const n=80;for(let i=0;i<=n;i++){const u=i/n*k; if(an!=='kayan'&&u<x0) continue; if(u<.1) continue;
    const yy=an==='kayan'&&u<x0+.16?y+100*(1-yumusak((u-.1)/(x0+.06))):y;d+=(d?'L':'M')+R(X(u))+','+R(yy)}
  if(d) s+=p(d,0,c.red,16);
  if(an==='nefesli') for(let i=0;i<46;i++){const u=.06+(i*37%100)/100*.17;if(u<k) s+=el(X(u),y-34+(i*53%68),4,4,c.kas)}
  if(an==='temiz'&&k>x0) s+=el(X(x0),y,17,17,c.yel,c.ink,4);
  if(k<1) s+=p(`M${X(k)},160L${X(k)},440`,0,c.kas,3);
  const m={temiz:'Tam notanın ortasında, temiz başlar',kayan:'Aşağıdan yukarı kayar: yaygın bir kusur',nefesli:'Sesten önce hava kaçar'}[an];
  return s+yazi(400,520,m,c)},etiket(){return []}};

/* ---------- Metne göre: messa di voce ---------- */
F.messa={ad:'Messa di voce: şişen ses',sayfa:46,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Ses pianissimo başlar, süresinin yarısında en güçlü hâline varır, sonra aynı yoldan geri söner. Başlangıçta iki ayrı nefese bölünerek çalışılır.',
 anlar:[['tam','Tek nefeste'],['ikiye','İkiye bölünmüş']],
 svg(t,an,c){const T=(t%6)/5.4,k=Math.min(1,T);const h=u=>10+120*Math.sin(Math.min(1,u)*Math.PI);
  const X=u=>80+u*640+(an==='ikiye'&&u>.5?30:an==='ikiye'?-30:0);let a='',b='';for(let i=0;i<=60;i++){const u=i/60;if(an==='ikiye'&&i===30){}a+=(a?'L':'M')+R(X(u))+','+R(290-h(u));b='L'+R(X(u))+','+R(290+h(u))+b}
  const y1=u=>{let q='',w='';for(let i=0;i<=30;i++){const v=u[0]+(u[1]-u[0])*i/30;const x=80+v*640+(an==='ikiye'?(u[0]>=.5?30:-30):0);q+=(q?'L':'M')+R(x)+','+R(290-h(v));w='L'+R(x)+','+R(290+h(v))+w}return q+w+'Z'};
  let s=an==='ikiye'?p(y1([0,.5]),c.pink2,c.ink,3)+p(y1([.5,1]),c.pink2,c.ink,3):p(y1([0,1]),c.pink2,c.ink,3);
  if(k>.01){if(an==='ikiye'&&k>.5) s+=p(y1([0,.5]),c.pink)+p(y1([.5,k]),c.pink);else s+=p(y1([0,k]),c.pink)}
  s+=yazi(90,470,'pp',c,{fs:c.fs*1.3})+yazi(400,470,'f',c,{fs:c.fs*1.3})+yazi(710,470,'pp',c,{fs:c.fs*1.3});
  s+=yazi(400,130,an==='ikiye'?'1. nefeste büyüt, 2. nefeste söndür':'En güçlü yer: sürenin yarısı',c);
  return s},etiket(){return []}};

/* ---------- Metne göre: beş icra biçimi ---------- */
F.besyol={ad:'Pasajı söylemenin beş yolu',sayfa:27,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Aynı dört nota beş ayrı biçimde. Kitaba göre legato iyi seslendirmenin temelidir; ötekiler renk çeşitleridir.',
 anlar:[['legato','Legato'],['marcato','Marcato'],['portamento','Portamento'],['staccato','Staccato'],['aspirato','Aspirato']],
 svg(t,an,c){const n=[0,1,2,3],W=150,x=i=>110+i*W,y=i=>400-i*62,k=(t%4)/3.2*4;let s='';
  n.forEach(i=>{const w=an==='staccato'?52:an==='aspirato'?112:W;const on=k>i;
   if(an==='portamento'){return}
   s+=`<rect x="${x(i)}" y="${y(i)-20}" width="${w-3}" height="40" rx="${an==='legato'?5:12}" fill="${on?c.pink:c.pink2}" stroke="${c.ink}" stroke-width="3"/>`;
   if(an==='marcato') s+=p(`M${x(i)},${y(i)-20}L${x(i)+34},${y(i)-20}L${x(i)+34},${y(i)+20}L${x(i)},${y(i)+20}Z`,on?c.red:c.pink,c.ink,3)+p(`M${x(i)+50},${y(i)-66}L${x(i)+88},${y(i)-52}L${x(i)+50},${y(i)-38}`,0,c.ink,5);
   if(an==='staccato') s+=el(x(i)+26,y(i)-46,8,8,c.ink);
   if(an==='aspirato') for(let j=0;j<9;j++) s+=el(x(i)-28+(j*17%26),y(i)-16+(j*13%34),3.6,3.6,c.kas)});
  if(an==='portamento'){let d='M110,400';n.forEach(i=>{d+=`L${x(i)+80},${y(i)}`;if(i<3)d+=`C${x(i)+120},${y(i)} ${x(i)+W-10},${y(i+1)} ${x(i)+W+20},${y(i+1)}`});d+=`L${x(3)+W-4},${y(3)}`;
   s+=p(d,0,c.ink,44)+p(d,0,c.pink2,38)+p(d,0,c.pink,38,`pathLength="100" stroke-dasharray="${R(Math.min(100,k*25))} 200" stroke-linecap="butt"`)}
  if(an==='legato'||an==='portamento') s+=p(`M120,${340}Q360,${90} 660,${150}`,0,c.ink,an==='portamento'?5:0.01);
  const m={legato:'Notalar ayrı ayrı duyulur, arada boşluk yok',marcato:'Her notada güçlüden hafife bir vurgu',portamento:'Ses iki nota arasındaki her perdeden kayar',staccato:'Sesler arasında sessizlik var',aspirato:'Her notadan önce biraz nefes kaçar'}[an];
  return s+yazi(400,520,m,c)},etiket(){return []}};

/* ---------- Ses alanı tabloları ---------- */
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},TR={C:'Do',D:'Re',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
const midi=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);return PC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const trad=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);return TR[m[1]]+(m[2]==='#'?'♯':m[2]==='b'?'♭':'')+m[3]};
function tablo(id,ad,sekilAd,sayfa,ozgun,acik,alt,ust,sat){
 F[id]={ad,sayfa,sekil:sekilAd,ozgun,aciklama:acik,anlar:[['tablo','Tablo']],tikla:1,
  svg(t,an,c){const a=midi(alt),b=midi(ust),L=178,W=606,X=m=>L+(m-a)/(b-a+1)*W,wd=W/(b-a+1);const n=sat.length,h=Math.min(118,400/n),y0=70;
   let s='';
   sat.forEach((r,i)=>{const y=y0+i*h;s+=`<text x="16" y="${y+h*.5+c.fs*.3}" fill="${c.ink}" font-size="${c.fs}" font-weight="700" font-family="Montserrat, Arial, sans-serif">${r[0]}</text>`;
    r[1].forEach(q=>{const x1=X(midi(q[1])),x2=X(midi(q[2])+1);const f={g:c.pink,o:c.yel,k:c.cart,n:c.cart2}[q[0]];
     s+=`<rect x="${R(x1)}" y="${R(y+8)}" width="${R(x2-x1)}" height="${R(h-20)}" rx="10" fill="${f}" stroke="${c.ink}" stroke-width="2.6" ${q[0]==='n'?'stroke-dasharray="6 6"':''}/>`;
     const ym=y+8+(h-20)/2,ck={f:q[0]==='n'?c.ink:c.perde};
     if(q[1]===q[2]) return;
     if(x2-x1>c.fs*5.6) s+=yazi(x1+9,ym+c.fs*.35,trad(q[1]),c,{a:'start',...ck})+yazi(x2-9,ym+c.fs*.35,trad(q[2]),c,{a:'end',...ck});
     else s+=yazi((x1+x2)/2,ym-c.fs*.15,trad(q[1]),c,ck)+yazi((x1+x2)/2,ym+c.fs*1.05,trad(q[2]),c,ck)})});
   const ky=y0+n*h+16;for(let m=a;m<=b;m++){const si=[1,3,6,8,10].includes((m%12+12)%12);s+=`<rect data-nota="${m}" x="${R(X(m))}" y="${ky}" width="${R(wd)}" height="66" fill="${si?c.siyah:'#ffffff'}" stroke="#181116" stroke-width="1.6" style="cursor:pointer"/>`;if(m%12===0) s+=yazi(X(m)+wd/2,ky+66+c.fs*1.15,'Do'+(m/12-1),c,{w:500})}
   const gs=[['g','Göğüs'],['o','Orta'],['k','Kafa']].filter(q=>sat.some(r=>r[1].some(z=>z[0]===q[0])));if(gs.length>1){let x=180;gs.forEach(q=>{s+=`<rect x="${x}" y="22" width="26" height="26" rx="7" fill="${{g:c.pink,o:c.yel,k:c.cart}[q[0]]}" stroke="${c.ink}" stroke-width="2"/>`+yazi(x+36,22+13+c.fs*.35,q[1],c,{a:'start'});x+=70+c.fs*4.4})}
   return s},etiket(){return []}};
}
tablo('kadin','Kadın seslerinde registerler','Kadın sesleri tablosu',17,'o-kadin','Üç kadın sesinin register sınırları. Göğüs registeri üçünde de aynı notada (Mi4) biter, orta bölüm eşittir, kafa registerinin ucu sese göre değişir. Klavyedeki notalara dokunup dinleyebilirsin.','C3','D6',
 [['Soprano',[['g','B3','E4'],['o','F4','C5'],['k','C#5','C6']]],['Mezzo',[['g','G3','E4'],['o','F4','C5'],['k','C#5','A5']]],['Kontralto',[['g','E3','E4'],['o','F4','C5'],['k','C#5','F5']]]]);
tablo('erkek','Erkek seslerinin alanı','Erkek sesleri tablosu',17,'o-erkek','Erkek seslerinde göğüs registeri baskındır. Her ses bir öncekinin üçlü üstüne yerleşir. Tabloda sınırlar birden çok notayla verilir, burada en geniş hâli çizili. Klavyedeki notalara dokunup dinleyebilirsin.','C2','D5',
 [['Tenor',[['g','C3','Bb4']]],['Bariton',[['g','G2','F#4']]],['Bas',[['g','Eb2','E4']]]]);
tablo('insan','İnsan sesinin toplam alanı','Birleşik tablo',18,'o-insan','Bütün insan seslerinin birleşik alanı. Kesikli çizgili son beşli (Re6–La6) kitaba göre çok seyrektir ve kendiliğinden gelmiyorsa denenmemelidir.','C2','A6',
 [['Kafa',[['k','C#5','C6'],['n','D6','A6']]],['Orta',[['o','A3','C#5']]],['Göğüs',[['g','C2','C#5']]]]);

/* ---------- Önsöz: laringoskop ---------- */
F.laringoskop={ad:'Laringoskop nasıl çalışır',sayfa:5,sekil:'Önsözdeki çizim',ozgun:'o-laringoskop',
 aciklama:'İki aynadan oluşur. Küçük ayna küçük dile dayanır, yansıtan yüzü aşağı bakar ve buğulanmaması için hafifçe ısıtılır. Öteki ayna ışığı onun üzerine düşürür.',
 anlar:[['isik','Işığın yolu'],['duz','Yalnız sahne']],
 svg(t,an,c){
  let s='',dr='';
  // lamba
  s+=p('M408,180L408,34L436,34L436,180Z',c.oda,c.ink,3)+p('M398,180L446,180L440,236L404,236Z',c.bone,c.ink,3)+p(`M422,226Q${408+Math.sin(t*5)*2},206 422,176Q${436+Math.sin(t*5)*2},206 422,226Z`,c.yel,c.ink,2.4);
  s+=p('M414,236L414,318 M430,236L430,318',0,c.ink,3)+p('M372,600L380,470L466,470L474,600Z',c.cart2,c.ink,3);
  dr+=p('M20,560Q40,430 130,380L190,350L196,300Q150,250 160,170Q180,90 260,92Q320,96 328,150L330,190L352,232L332,244L336,268L322,276L326,300Q318,324 280,320L272,350Q330,390 340,440L430,400L452,440L330,510L320,560Z',c.cart,c.ink,4);
  dr+=p('M160,170Q180,90 260,92Q318,96 328,150L250,150Q244,220 222,250L214,300L196,300Q150,250 160,170Z',c.sac)+p('M170,176Q240,170 334,150',0,c.bone,13)+p('M170,176Q240,170 334,150',0,c.ink,2);
  dr+=el(346,156,14,36,c.yel,c.ink,4)+el(306,206,7,7,c.ink);
  s+=g('translate(0,70)',dr);
  s+=p('M420,474Q400,400 436,326L470,318L486,336L470,350L474,430L452,510Z',c.pink2,c.ink,4);
  // hasta
  s+=p('M800,600L800,470Q760,410 716,396L712,330Q770,270 752,180Q720,90 630,96Q560,110 556,190L528,240L550,252L548,266L562,274L546,316Q556,356 612,352L628,380Q580,420 566,600Z',c.pink2,c.ink,4);
  s+=p('M600,104Q700,90 716,190Q716,250 690,300L712,330Q776,268 756,176Q724,86 630,94Q612,96 600,104Z',c.sac)+el(580,210,7,7,c.ink);
  s+=p('M550,276L560,274Q640,262 668,290Q690,330 676,470L640,470Q650,390 640,340Q620,316 552,312Z',c.derin,c.ink,3);
  s+=p('M562,310Q620,304 636,336L628,346Q600,350 566,340Z',c.pink,c.ink,2.6)+p('M560,274Q640,258 660,284Q652,298 640,284',0,c.pink,9);
  s+=p('M640,440L676,440',0,c.red,8);
  s+=p('M478,330L640,292',0,c.ink,5)+g('rotate(38 654 296)',el(654,296,22,6,c.yel,c.ink,3));
  if(an!=='duz'){const y=(d,o)=>p(d,0,c.yel,7,`stroke-dasharray="16 12" stroke-dashoffset="${R(-t*70)}"`);
   s+=p('M422,200L348,226L654,296L658,436',0,c.ink,10,'opacity=".25"')+y('M422,200L348,226')+y('M348,226L654,296')+y('M654,296L658,436')}
  return s},
 etiket(){return [[1,656,290,620,60,'Küçük ayna; küçük dile dayanır, yansıtan yüzü aşağı bakar','Small mirror placed against the uvula'],[2,346,212,346,90,'Işığı küçük aynaya düşüren ayna','The mirror that throws rays of light on the first'],[3,424,190,500,110,'Işık kaynağı (resimdeki lamba)','Lamp'],[4,664,440,740,520,'Aynada görülen glottis','The glottis']]}};

/* ---------- Metne göre: dört aygıt ---------- */
F.aygit={ad:'Ses aygıtının dört parçası',sayfa:8,sekil:'Metne göre çizildi',metinden:1,
 aciklama:'Kitap sesi dört ayrı aygıtın ortak işi olarak anlatır: körük (akciğerler), titreştirici (glottis), yansıtıcı (yutak) ve söz eklenince sesletici (ağız organları).',
 anlar:[['hepsi','Sırayla'],['koruk','Körük'],['titrestirici','Titreştirici'],['yansitici','Yansıtıcı'],['sesletici','Sesletici']],
 svg(t,an,c){
  const S=['koruk','titrestirici','yansitici','sesletici'];const i=an==='hepsi'?Math.floor(t/2.2)%4:S.indexOf(an);const y=n=>i===n||(an==='hepsi'&&n<i);
  const o=osc(t,4.4);
  let s=p('M356,16Q250,20 240,110L212,150L236,166L232,184L250,192L234,206Q238,250 290,250L318,262L314,312Q190,330 150,430L132,600L600,600L586,430Q560,340 440,312L436,250Q480,190 468,110Q440,14 356,16Z',c.pink2,c.ink,4.5);
  // yutak
  s+=p('M262,150L300,140Q380,132 400,160Q414,210 398,290L360,290Q372,240 356,214Q340,190 320,176L256,172Z',y(2)?c.yel:c.oda,c.ink,3);
  // ağız
  s+=p('M234,190L256,178L320,180Q344,192 352,216Q300,212 236,206Z',y(3)?c.yel:c.oda,c.ink,3)+p('M250,214Q300,184 340,206Q360,226 352,252Q310,250 262,238Z',y(3)?c.red:c.pink,c.ink,3);
  s+=p('M262,152Q330,140 372,156Q384,172 376,182Q360,166 330,166L262,170Z',c.bone,c.ink,2.4);
  // nefes borusu
  s+=p('M364,330L364,410M396,330L396,410',0,c.ink,3)+`<rect x="362" y="326" width="36" height="92" fill="${c.cart2}" stroke="${c.ink}" stroke-width="3"/>`;
  for(let q=0;q<4;q++) s+=p(`M362,${344+q*18}L398,${344+q*18}`,0,c.ink,2,'opacity=".5"');
  // akciğer
  const z=1+(i===0?.06*o:0);
  s+=g(`translate(380,500) scale(${R(z*100)/100}) translate(-380,-500)`,p('M362,410Q340,350 290,362Q200,400 190,560L200,590Q300,596 350,560Q364,520 362,410Z M398,410Q420,350 466,362Q550,400 556,560L546,590Q460,596 410,560Q396,520 398,410Z',y(0)?c.pink:c.cart2,c.ink,4)+p('M380,412L330,460L280,520M330,460L330,540M380,412L430,460L480,520M430,460L430,540',0,c.ink,10)+p('M380,412L330,460L280,520M330,460L330,540M380,412L430,460L480,520M430,460L430,540',0,c.cart2,6));
  // gırtlak
  s+=p('M350,284L408,284L412,330L350,330Z',y(1)?c.yel:c.cart,c.ink,3.4);const v=i===1?Math.abs(Math.sin(t*8))*7:0;s+=p(`M352,306L${378-v},306M408,306L${382+v},306`,0,c.red,8);
  if(i>=1||an==='hepsi'){const n=i;s+=p(n>=2?(n>=3?'M380,560L380,280Q396,200 340,190L190,196':'M380,560L380,280Q396,210 372,176'):n>=1?'M380,560L380,300':'M380,560L380,420',0,c.red,7,`stroke-dasharray="1 20" stroke-dashoffset="${R(-t*70)}"`)}
  const ad=[['Körük','akciğerler',500],['Titreştirici','glottis',318],['Yansıtıcı','yutak',220],['Sesletici','ağız organları',130]];
  const f=c.fs;ad.forEach((q,n)=>{const on=i===n;const yy=[520,372,232,96][n];s+=p(`M${[540,412,402,330][n]},${[500,308,220,196][n]}L606,${yy-f*.3}`,0,c.ink,on?3.5:1.6,`opacity="${on?1:.4}"`)+yazi(614,yy,q[0],c,{a:'start',w:on?800:600,f:on?c.vurgu:c.ink})+yazi(614,yy+f*1.2,q[1],c,{a:'start',w:500})});
  return g('translate(-60,0)',s)},etiket(){return []}};

const SIRA=['aygit','laringoskop','girtlak','bas','akciger','kafes','solunum','glottis','kesit','kikirdak','kibrit','tini','atak','kadin','erkek','insan','besyol','messa'];
const PAL={
 acik:{bg:'#ffffff',ink:'#181116',cart:'#7fd1b0',cart2:'#d1fae5',pink:'#f07fb0',pink2:'#fce7f3',pinkk:'#db4c8c',red:'#b40a56',yel:'#8f87f5',bone:'#f4f0f3',oda:'#ece6ea',derin:'#2b2028',kas:'#7a6c75',sac:'#2b2028',tel:'#ffffff',vurgu:'#b40a56',koyuYazi:'#181116',perde:'#181116',siyah:'#181116',biry:'#ffffff'},
 koyu:{bg:'#120d11',ink:'#f5edf2',cart:'#36ab89',cart2:'#14513f',pink:'#dc5a94',pink2:'#4a1b33',pinkk:'#9d2f66',red:'#f472b6',yel:'#a5b4fc',bone:'#917e8a',oda:'#2b2028',derin:'#0b070a',kas:'#c9b9c3',sac:'#0b070a',tel:'#f5edf2',vurgu:'#f472b6',koyuYazi:'#1e1b4b',perde:'#120d11',siyah:'#5a4753',biry:'#500724'}};
function etiketler(id,an,c,sec,sadece){
 const L=F[id].etiket(an);const r=c.fs*.78;
 return L.filter(l=>!sadece||sadece.includes(String(l[0]))).map(l=>{const s=sec!=null&&String(sec)===String(l[0]);
  return `<g data-et="${l[0]}" style="cursor:pointer">`+p(`M${R(l[1])},${R(l[2])}L${R(l[3])},${R(l[4])}`,0,c.bg,5,'opacity=".7"')+p(`M${R(l[1])},${R(l[2])}L${R(l[3])},${R(l[4])}`,0,c.ink,s?3:1.7)+el(l[1],l[2],s?8:4.5,s?8:4.5,s?c.yel:c.ink,s?c.ink:0,2)+el(l[3],l[4],r,r,s?c.yel:c.vurgu,c.bg,2.2)+yazi(l[3],l[4]+c.fs*.33,l[0],c,{w:700,f:s?c.koyuYazi:c.biry})+'</g>'}).join('');
}
window.FIG={F,SIRA,PAL,midi,trad,osc,
 icerik(id,t,an,c,o={}){const f=F[id];if(!f)return '';if(!f.anlar.some(a=>a[0]===an))an=f.anlar[0][0];return f.svg(t,an,c)+(o.etiket===false?'':etiketler(id,an,c,o.sec,o.sadece))},
 an(id,an){const f=F[id];return f&&f.anlar.some(a=>a[0]===an)?an:f?f.anlar[0][0]:''}};
})();
