/* Kitabın basılı egzersizleri. Nota yazımı: harf = nota (C Do4, c Do5, C, Do3), sayı = süre, ^ diyez, _ bemol, = natürel,
   | ölçü, || bölüm sonu, z sus, (3 üçleme, > vurgu, . kesik, V kitaptaki v işareti, H uzatma, T trill, {} çarpma, [ ] bağ, & "ve benzeri". */
window.EGZ=(()=>{
const x3=(a,b)=>`${a} ${a} ${a} ${b}`,x4=a=>`${a} ${a} ${a} ${a}`;
const E=[];const e=(id,g,ad,s,m,n,o={})=>E.push({id,g,ad,s,m,L:16,k:'C',hiz:72,...o,n});
const G=[['nefes','Nefes ve hazırlık'],['reg','Registerler'],['por','Portamento ve nefes yerleri'],['dizi','Dizinin hazırlanması ve diziler'],['kos','Koşular'],['nuans','Işık ve gölge'],['dort','Dörtlü aralık'],['arp','Arpej'],['kro','Kromatik diziler ve pasajlar'],['sus','Messa di voce, dönüş, trill']];

/* Registerler */
e('gogus-ikili','reg','Göğüs: ikişer',21,'C','G,A, G,A, G,A, G,A, ||',{L:8,o:['21:2'],z:'gogus'});
e('gogus-uclu','reg','Göğüs: üçer',21,'C','G,A,B,A, G,A,B,A, | G,A,B,A, G,A,B,A, | G,2 z2 z4 ||',{L:8,o:[],z:'gogus'});
e('gogus-dortlu','reg','Göğüs: dörder',22,'6/8','G,A,B, CB,A, | G,A,B, CB,A, | G,3 z3 ||',{L:8,o:['22:0'],z:'gogus'});
e('gogus-besli','reg','Göğüs: beşer',22,'C|','G,A,B,C DCB,A, | G,A,B,C DCB,A, | G,2 z2 z4 ||',{L:8,o:[],z:'gogus'});
e('orta-vurus','reg','Orta: her sesi ayrı başlat',22,'','E z F z ^F z G z ^G z A z _B z =B z c2 ||',{L:8,serbest:1,stil:'staccato',o:['22:2'],z:'orta1'});
e('orta-onarim','reg','Orta: yukarıdan aşağı onarma',23,'','c2 B2 c2 B2 & || c2 _B2 c2 B2 & || c2 B2 A2 B2 c2 B2 A2 B2 & ||',{L:4,serbest:1,hiz:96,o:['23:0'],z:'orta2'});
e('orta-onarim2','reg','Orta: bemollü biçimi',23,'','c2 _B2 A2 B2 c2 B2 A2 B2 & || c2 _B2 _A2 B2 c2 B2 A2 B2 & ||',{L:4,serbest:1,hiz:96,o:['23:1'],z:'orta2'});
e('kaynas-tam','reg','Kaynaştırma: bir ton',28,'','C D C D || ^C ^D C D || =D E D E ||',{L:2,serbest:1,hiz:92,o:['28:5'],z:'kaynas'});
e('kaynas-yarim','reg','Kaynaştırma: yarım ton',28,'','^C D C D & || D _E D E & || _E _F E F & || E F E F & ||',{L:2,serbest:1,hiz:92,o:['28:6'],z:'kaynas'});
e('kaynas-ayni','reg','Kaynaştırma: aynı nota üstünde',28,'','_D D D D & || =D D D D & || _E E E E & || =E E E E & ||',{L:2,serbest:1,hiz:92,ayri:1,o:[],z:'kaynas'});

/* Portamento, nefes */
e('portamento','por','Portamento',29,'','C E G E C || C F A F C || C G _B G C || C A c A C || C G _B G C || C F A F C || C E G E C ||',{L:2,serbest:1,hiz:84,stil:'portamento',por:1,o:['29:0','29:2'],z:'por'});
e('nefes-tek','por','Kesintisiz söylenen biçim',29,'2/4','CEAG FEDC | DFBA GFED | EGcB AGFE | FAdc BAGF | GBed cBAG | Acfe dcBA | Bdgf edcB | c4 z4 ||',{o:['29:4','29:5'],z:'nefesyer'});
e('nefes-ara','por','Nefes için durarak',29,'2/4','CEAG FEDC | DFBA GFED | E4 z4 | EGcB AGFE | FAdc BAGF | G4 z4 | GBed cBAG | Acfe dcBA | B4 z4 | Bdgf edcB | c4 z4 ||',{o:['29:6','29:7'],z:'nefesyer'});

/* Dizi */
e('ikili','dizi','İkili aralık üstünde',30,'C',`${x3('CB,CB,','CB,CE')} | D^CDC DCDC DCDC DCDF | ${x3('EDED','EDEG')} | ${x3('FEFE','FEFA')} | G^FGF GFGF GFGF GFGB | =FEFE FEFE FEFE FEFA | ${x3('EDED','EDEG')} | D^CDC DCDC DCDC DCDF | E4 z4 z8 ||`,{o:['30:0','30:3','30:6'],z:'hazir'});
e('ikili-ara','dizi','İkili aralık, nefes araları ile',30,'C',`${x3('CB,CB,','CB,CE')} | D4 z4 z8 | D^CDC DCDC DCDC DCDF | E4 z4 z8 & ||`,{o:['30:9'],z:'hazir'});
e('uclu-1','dizi','Üçlü aralık üstünde, 1. dizek',30,'C',`${x3('CDED','CDEC')} | ${x3('DEFE','DEFD')} | ${x3('EFGF','EFGE')} | ${x3('FGAG','FGAF')} | ${x3('GABA','GABG')} | ${x3('FGAG','FGAF')} | ${x3('EFGF','EFGE')} | ${x3('DEFE','DEFD')} | C4 z4 z8 ||`,{o:['30:10','31:0','31:4'],z:'hazir'});
e('uclu-2','dizi','Üçlü aralık üstünde, 2. dizek',30,'C',`${x3('EDCD','ECDE')} | ${x3('FEDE','FDEF')} | ${x3('GFEF','GEFG')} | ${x3('AGFG','AFGA')} | ${x3('BAGA','BGAB')} | ${x3('AGFG','AFGA')} | ${x3('GFEF','GEFG')} | ${x3('FEDE','FDEF')} | E4 z4 z8 ||`,{o:['30:11','31:1','31:5'],z:'hazir'});
e('oktav','dizi','Majör dizi: oktav',31,'C','C2DE FGAB c2BA GFED | C4 z4 z8 ||',{o:['31:8'],z:'major'});
e('dokuzlu','dizi','Majör dizi: dokuzlu',31,'C','CDEF GABc dcBA GFED | C4 z4 z8 ||',{o:[],z:'major'});
e('onikili','dizi','Majör dizi: on ikili',31,'3/4','C2DE FGAB cdef | g2fe dcBA GFED | C4 z4 z4 ||',{o:['31:10'],z:'major'});
e('gecit-1','dizi','Dizi pasajı, 1. dizek',31,'C','C2DE FGAB cBAG FEDC | D2EF GABc dcBA GFED | E2FG ABcd edcB AGFE | F2GA Bcde fedc BAGF | VG2AB cdef gfed cBAG | F2GA Bcde fedc BAGF | VE2FG ABcd edcB AGFE | D2EF GABc dcBA GFED | C4 z4 z8 ||',{o:['31:12','32:0','32:4'],z:'gecit'});
e('gecit-2','dizi','Dizi pasajı, 2. dizek',31,'C','CDEF GABc edcB AGFE | DEFG ABcd fedc BAGF | EFGA Bcde gfed cBAG | FGAB cdef agfe dcBA | GABc defa gfed cBAG | FGAB cdeg fedc BAGF | EFGA Bcdf edcB AGFE | DEFG ABce dcBA GFED | C4 z4 z8 ||',{o:['31:13','32:1','32:5'],z:'gecit'});
e('oktav-atlama','dizi','Oktav atlamasıyla diziler',32,'3/4','C2c2 CDEF GABc | d2D2 dcBA GFED | E2e2 VEFGA Bcde | f2F2 fedc BAGF | G2g2 VGABc defg | f2F2 fedc BAGF | E2e2 VEFGA Bcde | d2D2 dcBA GFED | C4 z4 z4 ||',{o:['32:8','32:10'],z:'gecit'});
e('surekli','dizi','Sürekli dizi pasajı',32,'2/4','zCDE FGAB | cded cBAG | FEDC B,CDE | zDEF GABc | defe dcBA | GFED ^CDEF | zEFG ABcd | efgf edcB | AGFE DEFG | zFGA Bcde | fgfe dcBA | GFED ^CDEF | zEFG ABcd | efed cBAG | FEDC B,CDE | zDEF GABc | dedc BAGF | EDCB, A,B,CD | C4 z4 ||',{o:['32:12','33:0','33:2','33:4'],z:'gecit'});
e('minor','dizi','Minör dizi: armonik ve melodik',33,'C','A,2B,C DEF^G A2^GF EDCB, | A,4 z4 z8 || A,2B,C DE^F^G A2=G=F EDCB, | A,4 z4 z8 ||',{o:['33:6'],z:'minor'});
e('minor-gecit','dizi','Minör dizi pasajı',33,'C','A,2B,C DEF^G AGFE DCB,A, | B,2CD EF^GA BAGF EDCB, | VC2DE ^F^GAB cBA=G =FEDC | D2EF ^GABc dcBA =G=FED | VE2^F^G ABcd edcB A=G=FE | D2EF ^GABc dcBA GFED | VC2DE F^GAB cBAG FEDC | B,2CD EF^GA BAGF EDCB, | A,4 z4 z8 ||',{o:['33:7','33:10','33:13'],z:'minor'});

/* Koşular */
e('iki-nota','kos','İki nota üstünde',34,'C','cCDC EDFE GFAG BAcB | dDED FEGF AGBA cBdc | eEFE GFAG BAcB dced | Ffef decd BcAB GAFG | Eede cdBc ABGA FGEF | Ddcd BcAB GAFG EFDE | C4 ||',{serbest:1,o:['34:0','34:1'],z:'kosu'});
e('ucleme','kos','Üçlemeler',34,'2/4','(3CDC (3EFE | (3DED (3FGF | (3EFE (3GAG | (3FGF (3ABA | (3GAG (3BcB | (3ABA (3cdc | (3BcB (3ded | c2 z2 | (3cdc (3efe | (3BcB (3ded | (3ABA (3cdc | (3GAG (3BcB | (3FGF (3ABA | (3EFE (3GAG | (3DED (3FGF | C2 z2 ||',{L:8,o:['34:2','34:5'],z:'kosu'});
[['CDEC DEFD EFGE FGAF GABG ABcA BcdB c','cdec BcdB ABcA GABG FGAF EFGE DEFD C'],['CEDC DFED EGFE FAGF GBAG AcBA BdcB c','cedc BdcB AcBA GBAG FAGF EGFE DFED C'],['ECDE FDEF GEFG AFGA BGAB cABc dBcd e','ecde dBcd cABc BGAB AFGA GEFG FDEF E'],['EDCE FEDF GFEG AGFA BAGB cBAc dcBd e','edce dcBd cBAc BAGB AGFA GFEG FEDF E'],['CDFE DEGF EFAG FGBA GAcB ABdc Bced c','cdfe Bced ABdc GAcB FGBA EFAG DEGF E'],['ECFE FDGF GEAG AFBA BGcB cAdc dBed e','ecfe dBed cAdc BGcB AFBA GEAG FDGF E']].forEach((a,i)=>{const y=t=>{const q=t.split(' ');return `z4 ${q[0]} | ${q[1]} ${q[2]} | ${q[3]} ${q[4]} | ${q[5]} ${q[6]} | ${q[7]}4 z4 ||`};
  e('dort-nota-'+(i+1),'kos',`Dört nota, ${i+1}. kalıp: çıkış ve iniş`,34,'2/4',y(a[0])+' '+y(a[1]),{o:['34:'+(8+i),'35:'+i],z:'dortnota'})});
e('alti-nota','kos','Altı nota üstünde',35,'6/8','z4z2 CDCDEF | DEDEFG EFEFGA | FGFGAB GAGABc | ABABcd BcBcde | c6 z4z2 | z4z2 cdcdef | BcBcde ABABcd | GAGABc FGFGAB | EFEFGA DEDEFG | C6 z4z2 ||',{o:['35:8','35:11'],z:'kosu'});
e('alti-ornek','kos','Altı nota: örnek kalıplar',35,'','CDB,CDE || CFEDEC || ECB,CDE || B,CDCFE || DCB,CB,C || CDECDE || EDCEDC || EFDECE || ECB,CDE || EDECB,C || ECB,CEC || EFEDEC || CB,CDEC || CDEFGA || CEFEDC ||',{serbest:1,bol:1,o:['35:14','35:15'],z:'kosu'});
e('sekiz-nota','kos','Sekiz nota üstünde',35,'2/4','z8 CEFEDCB,C | DFGFEDCD EGAGFEDE | FABAGFEF GBcBAGFG | AcdcBAGA BdedcBAB | c12 z4 | z8 cefedcBc | BdedcBAB AcdcBAGA | GBcBAGFG FABAGFEF | EGAGFEDE DFGFEDCD | C8 z8 ||',{L:32,o:['35:16','36:0'],z:'sekiz'});
e('sekiz-ornek','kos','Sekiz nota: örnek kalıplar',36,'','CEFEFEDC || CDCDEFEF || CFEDCGFE || EFEFECDC || EFDECEDE || CEB,DCEDC || ECDEFEDC || EFDECEDE || CB,CDCDB,C || EFEDCDEC || EDCDECDE || EFECB,CDE || CEDFEGFE || CDCB,CDFE || EFEDECB,C || CB,CDCDB,C || CFEDCEDC || EB,DCEDFE || ECB,CB,CDE || CEDECFEC || EFEDCDEC || EDEDCEDE || CDEDECDE || CEB,DCEDE || EB,CFEB,DC ||',{L:32,serbest:1,bol:1,hiz:60,o:['36:3','36:4','36:5','36:6','36:7'],z:'sekiz'});
e('genis-1','kos','Geniş koşular a, 1. dizek',36,'C','C4- C2B,C (3D2B,2C2 (3E2B,2C2 | (3F2B,2C2 (3G2B,2C2 (3A2B,2C2 (3_B2=B,2C2 | A4 z4 z8 ||',{o:['36:8'],z:'genis'});
e('genis-2','kos','Geniş koşular a, 2. dizek',36,'C','C4- C2B,C DCB,C ECB,C | FCB,C GCB,C ACB,C _BC=B,C | A4 z4 z8 ||',{o:['36:9'],z:'genis'});
e('genis-3','kos','Geniş koşular a, 3. dizek',36,'C','C16- C2B,CDCB,C ECB,CDCB,C | FCB,CDCB,C GCB,CDCB,C ACB,CDCB,C _BC=B,CDCB,C | A8 z8 z16 ||',{L:32,hiz:60,o:['36:10'],z:'genis'});
e('genis-4','kos','Geniş koşular b, 1. dizek',37,'C','D4- D2^CD (3E2C2D2 (3^F2C2D2 | (3G2^C2D2 (3A2C2D2 (3B2C2D2 (3=c2^C2D2 | B4 z4 z8 ||',{o:['37:0'],z:'genis'});
e('genis-5','kos','Geniş koşular b, 2. dizek',37,'C','D4- D2^CD EDCD ^FDCD | GD^CD ADCD BDCD =cD^CD | B4 z4 z8 ||',{o:['37:1'],z:'genis'});
e('genis-6','kos','Geniş koşular b, 3. dizek',37,'C','D16- D2^CDEDCD ^FDCDEDCD | GD^CDEDCD ADCDEDCD BDCDEDCD =cD^CDEDCD | B8 z8 z16 ||',{L:32,hiz:60,o:['37:2'],z:'genis'});
e('onalti','kos','On altı notalı pasajlar',37,'C','CDEF GAGF EFED CDEC | DEFG ABAG FGFE DEFD | VEFGA _BcBA GAGF EFGE | FGA_B cdcB ABAG FGAF | GBde fedc =Bcdc BAGF | EGcd edcB AGdc BAGF | EDVcB AGed cBfd BGFD | C4 ||',{serbest:1,o:['37:5','37:7','37:9'],z:'kosu'});
e('uzun','kos','Uzun koşu, üç vuruşlu',37,'3/4','CcBAGFED CB,CDEDEF G^FGABABc | VDdcBAGFE D^CDEFEFG AGAB=cBcd | VEedcBAGF EDEFGFGA BABcdcde | VFfedcBAG FEFGAGAB cBcdedef | VGgfedcBA G^FGABABc dcde=fefg | VFfedcBAG FEFGAGAB cBcdedef | VEedcBAGF EDEFGFGA BABcdcde | VDdcBAGFE D^CDEFEFG AGAB=cBcd | CcBAGFED C8 z8 ||',{L:32,hiz:56,o:['37:11','37:14','38:0','38:3'],z:'kosu'});
e('simile','kos','Uzun dizi kalıbı (simile)',38,'C','C2DEFGAB cdedcfed edcBAGAB cdcBAGFE | D8 & ||',{L:32,serbest:1,hiz:56,o:['38:6'],z:'kosu'});

/* Işık ve gölge */
e('uzatma','nuans','Uzatma: yazılan ve söylenen',38,'','CEDC DFED || CFEB,DC DGFCED || CFEB,2D/C/ DGFC2E/D/ & ||',{serbest:1,bol:1,etiket:['Yazılan','Yazılan (altı nota)','Söylenen (altı nota)'],o:['38:7'],z:'uzatma'});
e('fp-grup','nuans','Forte-piano: gruplar',39,'','{f}CEDC {p}DFED {f}CE {p}DC {f}DF {p}ED ||'.replace(/\{([fp])\}/g,'!$1!'),{serbest:1,o:['39:0'],z:'fp'});
e('fp-dizi','nuans','Dizide açılma ve sönme',39,'C','!<!CDEF GABc !>!dcBA GFED | C4 z4 z8 ||',{o:[],z:'fp'});
const vur=(t,v)=>{let i=0;return t.replace(/[A-G][,']?/gi,m=>(v.includes(++i)?'>':'')+m)};
const D4=['CEDC','DFED'],D6=['CFEB,DC','DGFCED'],D8=['CFEDCGFE','DGFEDAGF'];
e('fp-dort','nuans','Dört nota: vurguyu gezdir',39,'',[[1],[2],[3],[4],[1,3],[2,4]].map(v=>D4.map(t=>vur(t,v)).join(' ')+' & ||').join(' '),{serbest:1,bol:1,etiket:['1','2','3','4','1 ve 3','2 ve 4'],o:['39:1','39:2'],z:'fp'});
e('fp-alti','nuans','Altı nota: vurguyu gezdir',39,'',[D6.map(t=>vur(t,[1,4])).join(' ')].concat([[2,5],[3,6],[1,3,5],[2,4,6],[1,4,6],[1,3,6]].map(v=>vur(D6[0],v))).map(t=>t+' & ||').join(' '),{serbest:1,bol:1,etiket:['1, 4','2, 5','3, 6','1, 3, 5','2, 4, 6','1, 4, 6','1, 3, 6'],o:['39:3','39:4'],z:'fp'});
e('fp-sekiz','nuans','Sekiz nota: vurguyu gezdir',39,'',[D8.map(t=>vur(t,[1,3,6])).join(' ')].concat([[1,3,7],[2,4,7],[2,5,7],[3,5,8],[3,6,8]].map(v=>vur(D8[0],v))).map(t=>t+' & ||').join(' '),{serbest:1,bol:1,etiket:['1, 3, 6','1, 3, 7','2, 4, 7','2, 5, 7','3, 5, 8','3, 6, 8'],o:['39:5','39:6'],z:'fp'});
e('legato-staccato','nuans','Bağlı ve kesik sesler',39,'','[CF][ED] [CG][FE] [DA][GF] & || [CF].E.D [CG].F.E || .C[FE]D .C[GF]E || .C[FE].D .C[GF].E || [CF].E.D [CG].F.E || C[FED] C[GFE] D[GFE] D[AGF] | E4 & ||',{serbest:1,bol:1,o:['39:7','39:8'],z:'bag'});

/* Dörtlü */
e('dortlu-1','dort','Dörtlü aralık, 1. egzersiz',40,'C',`${x3('CFED','CGFE')} | ${x3('DGFE','DAGF')} | ${x3('EAGF','EBAG')} | ${x3('FBAG','FcBA')} | ${x3('GcBA','GdcB')} | ${x3('AdcB','Aedc')} | ${x3('Bedc','Bfed')} | c4 z4 z8 | ${x3('cfed','cedc')} | ${x3('Bedc','BdcB')} | ${x3('AdcB','AcBA')} | ${x3('GcBA','GBAG')} | ${x3('FBAG','FAGF')} | ${x3('EAGF','EGFE')} | ${x3('DGFE','DFED')} | C4 z4 z8 ||`,{o:['40:0','40:2','40:4','40:6'],z:'dortlu'});
e('dortlu-2','dort','Dörtlü aralık, 2. egzersiz',40,'C',`${x3('EB,CD','ECDE')} | ${x3('FCDE','FDEF')} | V${x3('GDEF','GEFG')} | ${x3('AEFG','AFGA')} | V${x3('BFGA','BGAB')} | ${x3('cGAB','cABc')} | V${x3('dABc','dBcd')} | e4 z4 z8 | ${x3('eBcd','eABc')} | ${x3('dABc','dGAB')} | V${x3('cGAB','cFGA')} | ${x3('BFGA','BEFG')} | V${x3('AEFG','ADEF')} | ${x3('GDEF','GCDE')} | V${x3('FCDE','FB,CD')} | E4 z4 z8 ||`,{o:['40:8','40:11','41:0','41:3'],z:'dortlu'});

/* Arpej */
e('arpej-1','arp','Arpej, 1. egzersiz',41,'C','ECEG cecG ECEA cecA | FDFA dfdA FDFB dfdB | VGEGB egeB GEGc egec | AFAc fafc AFAd fafd | VBGBd gecG AFAc fdBF | GEGB ecAE FDFA dBGF | E4 ||',{serbest:1,o:['41:6','41:8'],z:'arpej'});
e('arpej-2','arp','Arpej, 2. egzersiz',42,'3/4','cCEG cEGc eGce | gecG ecGE cGEC | VGB,DG BDGB dGBd | fdBG dBGD BGFD | C4 ||',{serbest:1,o:['42:0'],z:'arpej'});
e('arpej-3','arp','Arpej, 3. egzersiz',42,'9/8','A,EC AEc AEC | A,FC AFc AFC | VB,FD BFd BFD | B,GD BGd BGD | VCGE cGe cGE | CAE cAe cAE | VDAF dAf dAF | DAf C^Ae B,Bd | VEBg ^D^Bf Cce | F^Ae FBd EGd | VEA=c ^DAc E^G=B | A2 ||',{L:8,k:'A',serbest:1,hiz:96,uc:1,o:['42:2','42:4','42:6'],z:'arpej'});
e('arpej-4','arp','Arpej, 4. egzersiz',42,'6/8','CGEcGe DBFdBf | EcGecg FcAfca | EcGecg DBFdBf | C2 z2 z4 z4 ||',{hiz:58,o:['42:8'],z:'arpej'});

/* Kromatik */
e('kro-bolum','kro','Bölümler: Do ile Mi arası',43,'C','C4 E4 C4 z4 || C^CD^D E_E=D_D C4 z4 ||',{serbest:1,hiz:56,o:['43:0'],z:'krodizi'});
e('kro-bolum2','kro','Bölümler: Do ile La♭ arası',43,'2/4','C4 E4 _A4 E4 C4 || C^CD^D EF^FG | _AG^F=F E_ED_D | C4 z4 ||',{serbest:1,hiz:56,o:['43:0','43:2'],z:'krodizi'});
e('kro-oktav','kro','Oktav boyunca',43,'3/4','C4 E4 _A4 c4 A4 E4 C4 || C^CD^D EF^FG _A=A_B=B | c4 z4 z4 | cB_BA _AG^F=F E_ED_D | C4 z4 z4 ||',{serbest:1,hiz:56,o:['43:4'],z:'krodizi'});
e('kro-onikili','kro','On ikili boyunca',43,'2/4','C4 E4 G4 c4 e4 g4 || z4 C2^CD | ^DEF^F G^GA_B | =Bc^cd ^def^f | g2z2 g2^f=f | e_ed_d cB_BA | _AG^F=F E_ED_D | C4 z4 ||',{serbest:1,hiz:56,o:['43:6','43:8'],z:'krodizi'});
e('kro-ucleme','kro','Kromatik üçlemeler',44,'2/4','(3CGE (3CEG | (3CA^F (3GEC | (3^C_BG (3^FAD | (3^DcA (3^GBE | (3^EdB (3^A^c^F | (3^^Fe^c (3^B^d^G | (3e^cA (3c^G^F | (3dA^G (3BFE | (3cGF (3AED | (3GDC (3FCB, | C2 z2 ||',{L:8,hiz:60,o:['44:0','44:2'],z:'kropas'});
e('kro-diyatonik','kro','Diyatonik ve kromatik pasaj',44,'2/4','CDEF ^FGAG | EFGA =ABcB | GA=AB =Bc_dc | Aedc dc=Bc | =B2z2 GdBG | AfcA Gd=BG | AfcA Gd=BG | AcAF GcGE | FAFD EGEC | =B,CE_G FE^F=A | G^F=Ac BAce | dcde =ABc^F | G=ACD =FEDC | G8 | =B8 | c8 ||',{k:'Eb',hiz:60,o:['44:4','44:6','44:8'],z:'kropas'});
e('kro-arpej','kro','Kromatik arpejler',44,'C','CGEC ^CGEC D_AFD ^D=A^FD | E_BGE =F_c_AF ^F=c=AF G_d_BG | ^G=d=BG A_ecA ^A=e_d_B =B=f=dB | c4 z4 z8 ||',{hiz:60,o:['44:10','44:12'],z:'kropas'});
e('kro-arpej2','kro','Kromatik arpejler, inen pasaj',45,'2/4','z4 c_e_gA | _B_d_fG ^G=B=dF | ^F=A=c^D EG_B^C | DF_A=C =B,DGF | E4 z4 ||',{hiz:60,o:['45:0'],z:'kropas'});
e('kro-pas1','kro','Kromatik pasaj, 1',45,'2/4','EDCD E^FA_E | D^GB=F E^A^c=G | ^Fc_e__B _Adf_c | _B=e_dG ^Fc_eF | G_B_dE F_A_c=D | _E_G=A=C =B,D=GF | E4 z4 ||',{hiz:60,o:['45:2','45:4'],z:'kropas'});
e('kro-pas2','kro','Kromatik pasaj, 2',45,'2/4','CFEG C^F_EA | D^GFB E_B=G_d | ^FcA_e _AdBf | _Be^cg =Bf^Gd | A_e^Fc G_d=E_B | F_cD_A _E=AC^F | EGCE DFB,D | C4 z4 ||',{hiz:60,o:['45:6','45:8'],z:'kropas'});
e('kro-pas3','kro','Kromatik pasaj, 3',45,'6/8','CG_BeBG _DGB_eBG | =DG_BdBG _EGB_dBG || =E4 z4 z4 || =EG_BcBG _EGB_dBG | =DG_BdBG _DGB_eBG | CG_B=eBG C4 z2 ||',{serbest:1,hiz:54,o:['45:10','45:11'],z:'kropas'});

/* Süsler */
e('messa','sus','Messa di voce: tenorlar için',46,'','!<>!e !<>!f !<>!^f !<>!g ||',{L:1,serbest:1,hiz:50,hizsabit:1,stil:'messa',o:[],z:'messa'});
e('tekrar','sus','Tekrarlanan sesler',47,'C','G4 (6GA_Bcde ffffff/ffffff/ (6fgfdBG | F4 {GF}E2F2 A6G2 | F4 ||'.replace('ffffff/ffffff/','(6f/f/f/f/f/f/(6f/f/f/f/f/f/'),{serbest:1,hiz:50,o:['47:0'],z:'tekrar'});
e('donus-1','sus','Dönüş: nota ve dönüş',48,'2/4','z8 C4DCB,C | D4ED^CD E4FEDE | F4GFEF G4AG^FG | A4BA^GA B4cBAB | c8 z8 | z8 c4dcBc | B4cBAB A4BA^GA | =G4AG^FG =F4GFEF | E4FEDE D4EDCD | C8 z8 ||',{L:32,hiz:56,o:['48:0','48:4'],z:'donus'});
e('donus-2','sus','Dönüş: beş eşit nota',48,'2/4','z4 (5CDCB,C | (5DED^CD (5EFEDE | (5FGFEF (5GAG^FG | (5ABA^GA (5BcBAB | c4 z4 | c4- (5cdcBc | (5BcBAB (5ABAGA | (5GAG^FG (5=FGFEF | (5EFEDE (5DEDCD | C4 z4 ||',{hiz:56,o:['48:1','48:5'],z:'donus'});
e('trill','sus','Trill: hazırlık, trill, bitiş',49,'','G4 ^F2G2AGA/G/A/ HTG16 G3F G4 ||',{serbest:1,hiz:56,o:['49:9'],z:'trill'});
e('trill-cikan','sus','Kromatik dizide trill: çıkış',50,'3/4','DCDC D^CDC EDED E^DED FEFE GFGF | G^FGF AGAG A^GAG BABA B^ABA cBcB{AB} | c8 z8 z8 ||',{L:32,hiz:44,o:['50:3'],z:'trillkro'});
e('trill-inen','sus','Kromatik dizide trill: iniş',50,'3/4','dcdc cBcB c_BcB BABA B_ABA AGAG | G^FGF G=FGF FEFE F_EFE EDED E_DED{CD} | C8 z8 z8 ||',{L:32,hiz:44,o:['50:5'],z:'trillkro'});
e('trill-inen2','sus','İniş, üçlü atlamasıyla',50,'3/4','dcdc dBcB c_BcB cABA B_ABA BGAG | A^FGF G=FGF GEFE F_EFE FDED E_DED{CD} | C8 z8 z8 ||',{L:32,hiz:44,o:['50:6'],z:'trillkro'});
e('trill-donus','sus','Trill dönüşü',50,'','cdcd cdcB/c/ ||',{L:32,serbest:1,hiz:44,o:['50:7'],z:'trilldonus'});
e('trill-hazirlik','sus','Eski usul hazırlık',51,'','A8- A2B2A2G2 ^F2G2A2B2 c2d2c2B2 A2D2=E2G2 F2G2 TA8 G2B2A2 | G4 ||',{k:'Bb',serbest:1,hiz:66,o:['51:3'],z:'trillhaz'});
e('trill-uzun','sus','Uzun trill: hazırlık ve bitiş',51,'','Hc8- cBcG e^dec gdeB =d3/2c/ f3e | !p!e2d2ede/d/e/ HTd16 c2e2d2 | c4 ||',{serbest:1,hiz:60,o:['51:5'],z:'trillhaz'});

/* ---- çözümleyici ---- */
const KEY={C:{},A:{F:1,C:1,G:1},Eb:{B:-1,E:-1,A:-1},Bb:{B:-1,E:-1}},YAR={C:0,D:2,E:4,F:5,G:7,A:9,B:11},HRF='CDEFGAB';
const OLC={'C':1,'C|':1,'2/4':.5,'3/4':.75,'6/8':.75,'9/8':1.125,'':0};
function coz(x){if(x._o)return x._o;const O=[];const tok=x.n.match(/\|\||\||![^!]+!|\(\d|[\[\]{}&V]|[HT.>]*(?:\^\^|__|[\^_=])?[A-Ga-g][,']*[\d]*(?:\/\d*)?-?|z\d*(?:\/\d*)?|\s+/g)||[];
  let ari={},tup=null,ince=false,bag=0,im={},grup=0,bek=null;
  for(const t of tok){
    if(/^\s/.test(t)){grup++;continue}
    if(t==='|'||t==='||'){O.push({t:t==='|'?'b':'bb'});ari={};grup++;continue}
    if(t[0]==='!'){im.d=t.slice(1,-1);continue}
    if(t[0]==='('){const p=+t[1];tup={p,q:p===3?2:4,k:p,id:O.length};grup++;continue}
    if(t==='['){bag=1;im.sl=1;continue}if(t===']'){const s=[...O].reverse().find(q=>q.t==='n');s.sr=1;bag=0;continue}
    if(t==='{'){ince=true;continue}if(t==='}'){ince=false;continue}
    if(t==='&'){O.push({t:'c'});grup++;continue}if(t==='V'){im.v=1;continue}
    const m=t.match(/^([HT.>]*)(\^\^|__|[\^_=])?([A-Ga-gz])([,']*)(\d*)(\/(\d*))?(-)?$/);let u=(m[5]?+m[5]:1);if(m[6])u/=m[7]?+m[7]:2;let s=u/x.L;let ts=null;
    if(ince)s=0;else if(tup){s=s*tup.q/tup.p;ts=tup;if(--tup.k===0)tup=null}
    if(m[3]==='z'){O.push({t:'z',u:u/x.L,s,...im});im={};grup++;continue}
    const H=m[3].toUpperCase();let o=m[3]===H?4:5;for(const c of m[4])o+=c===','?-1:1;const ad=H+o;
    if(m[2])ari[ad]={'^^':2,'__':-2,'^':1,'_':-1,'=':0}[m[2]];const al=ad in ari?ari[ad]:(KEY[x.k][H]||0);
    O.push({t:'n',h:H,o,al,yaz:m[2]||'',midi:12*(o+1)+YAR[H]+al,b:HRF.indexOf(H)+7*o,u:u/x.L,s,g:grup,ts,ince,bagli:bag,...im,ac:m[1].includes('>'),st:m[1].includes('.'),fer:m[1].includes('H'),tr:m[1].includes('T'),tie:!!m[8]});im={}}
  return x._o=O}
/* ölçü toplamları doğru mu */
function olcu(x){const h=[];let t=0,i=1;for(const q of coz(x)){if(q.t==='b'||q.t==='bb'){if(!x.serbest&&t&&Math.abs(t-OLC[x.m])>1e-6)h.push([i,t]);t=0;i++}else if(q.s)t+=q.s}return h}
return {E,G,coz,olcu,KEY,id:Object.fromEntries(E.map(x=>[x.id,x]))}})();
