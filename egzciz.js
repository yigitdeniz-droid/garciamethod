/* Notayı ekran genişliğine göre dizip SVG olarak çizer. */
window.EGZCIZ=(()=>{
const TR={C:'Do',D:'Re',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'},IS={2:'𝄪',1:'♯',0:'',['-1']:'♭',['-2']:'♭♭'};
const ad=(q)=>TR[q.h]+(q.al===2?'♯♯':IS[q.al]||'');
const nb=u=>u<=1.6/64?4:u<=1.6/32?3:u<=1.6/16?2:u<=1.6/8?1:0;
const nokta=u=>{const l=Math.log2(u);return Math.abs(l-Math.round(l))>.2};
const ANAH='M2 12C-8 10-10-4 0-9 11-13 19 0 10 8 0 15-16 9-15-6-14-22 9-30 9-48 9-58 3-62-1-54-7-40 4-6 6 14 8 28-4 31-7 23';
function isaret(k,x,y){ // arıza
  if(k===1)return `<path d="M${x-2.4} ${y-11}v23M${x+2.4} ${y-13}v23" class="in"/><path d="M${x-5.4} ${y-2.5}l10.8-3.6M${x-5.4} ${y+5.6}l10.8-3.6" class="kl"/>`;
  if(k===-1)return `<path d="M${x-3} ${y-16}V${y+6}C${x+9} ${y-1} ${x+4} ${y-8} ${x-3} ${y-2}" class="ar"/>`;
  if(k===0)return `<path d="M${x-3} ${y-13}V${y+5}M${x+3} ${y-5}V${y+13}" class="in"/><path d="M${x-3} ${y-3.4}l6-2.4M${x-3} ${y+5.4}l6-2.4" class="kl"/>`;
  if(k===2)return `<path d="M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8" class="ar"/>`;
  return isaret(-1,x-4,y)+isaret(-1,x+4,y)}
const KS={A:[[1,38],[1,35],[1,39]],Eb:[[-1,34],[-1,37],[-1,33]],Bb:[[-1,34],[-1,37]],C:[]};
const yy=b=>40-(b-30)*5;
function ciz(x,W,o={}){
  const Q=EGZ.coz(x),adl=o.adlar;let ni=0;Q.forEach(q=>{if(q.t==='n')q.i=ni++});
  /* yatay ölçü */
  const en=q=>{if(q.t==='b')return 12;if(q.t==='bb')return 20;if(q.t==='c')return 26;if(q.t==='z')return q.u>=.24?30:22;
    if(q.ince)return 13;let w=q.u<.05?(adl?25:16.5):q.u<.1?(adl?27:19):q.u<.2?28:q.u<.3?34:q.u<.6?44:60;if(q.yaz)w+=q.yaz.length>1?18:11;if(adl)w=Math.max(w,q.al?33:q.h==='G'?27:24);return w};
  const B=[];let c=[];Q.forEach((q,i)=>{c.push(q);if(q.t==='b'||q.t==='bb'){B.push(c);c=[]}});if(c.length)B.push(c);
  const bas=l=>38+KS[x.k].length*10+(l?0:(x.m?26:0))+6,max=W-6;
  const L=[];let cur=[],w=0;const yeni=()=>{if(cur.length){L.push(cur);cur=[];w=0}};
  for(const b of B){const bw=b.reduce((a,q)=>a+en(q),0);
    if(w&&w+bw>max-bas(L.length))yeni();
    if(bw>max-bas(L.length)){ // uzun ölçüyü kiriş gruplarından böl
      let g=[];const gr=[];b.forEach((q,i)=>{if(g.length&&q.g!==g[g.length-1].g&&q.t!=='b'&&q.t!=='bb'){gr.push(g);g=[]}g.push(q)});gr.push(g);
      for(const p of gr){const pw=p.reduce((a,q)=>a+en(q),0);if(w&&w+pw>max-bas(L.length))yeni();cur.push(...p);w+=pw}
    }else{cur.push(...b);w+=bw}}
  yeni();
  let S='',enX=0,Y=0,sec=0,basla=true;const tie=[];let slur=null,H=0;const satir=[];
  L.forEach((ln,li)=>{
    const ns=ln.filter(q=>q.t==='n');const bm=ns.map(q=>q.b);const topB=Math.max(38,...bm),dipB=Math.min(30,...bm);
    const ust=Math.max(34,(topB-38)*5+(ns.some(q=>q.ts||q.tr||q.fer)?46:36))+(x.etiket||x.bol?18:0),alt=Math.max(24,(30-dipB)*5+(ns.some(q=>q.ac||q.d||q.st||q.sl)?36:22))+(adl?20:0);
    const y0=Y+ust;let s='';const x0=bas(li),top=ln.reduce((a,q)=>a+en(q),0),son=li===L.length-1;let ek=(max-x0-top)/ln.length;if(son&&ek>7)ek=0;ek=Math.min(ek,16);
    const X1=x0+top+ek*ln.length;enX=Math.max(enX,X1);
    for(let k=0;k<5;k++)s+=`<path d="M2 ${k*10}H${X1.toFixed(1)}" class="dz"/>`;
    s+=`<path d="${ANAH}" transform="translate(17 30) scale(.86)" class="an"/>`;
    KS[x.k].forEach((q,i)=>s+=isaret(q[0],40+i*10,yy(q[1])));
    if(!li&&x.m){const zx=48+KS[x.k].length*10;if(x.m[0]==='C')s+=`<text x="${zx}" y="29" class="ol">C</text>${x.m[1]?`<path d="M${zx} 4V36" class="in"/>`:''}`;else{const [a,b]=x.m.split('/');s+=`<text x="${zx}" y="19" class="ol">${a}</text><text x="${zx}" y="39" class="ol">${b}</text>`}}
    let px=x0;ln.forEach(q=>{q.w=en(q)+ek;const pay=q.t==='n'&&q.yaz?(q.yaz.length>1?18:11):0;q.x=px+pay+(q.w-pay)/2;px+=q.w;q.li=li});
    /* kiriş grupları */
    const gr=[];ns.forEach(q=>{const l=gr[gr.length-1];if(l&&!q.ince&&!l[0].ince&&nb(q.u)&&nb(l[0].u)&&l[l.length-1].g===q.g&&ln.indexOf(q)-ln.indexOf(l[l.length-1])<=1+ln.slice(ln.indexOf(l[l.length-1]),ln.indexOf(q)).filter(z=>z.t==='n'&&z.ince).length)l.push(q);else if(l&&q.ince&&l[0].ince&&l[0].g===q.g)l.push(q);else gr.push([q])});
    gr.forEach(g=>{const inc=g[0].ince,r=inc?.62:1;const ort=g.reduce((a,q)=>a+q.b,0)/g.length,up=inc||ort<34,dx=(up?5.6:-5.6)*r,n=g.length;
      const kir=n>1,f=g[0],e=g[n-1];let bl=q=>yy(q.b)+(up?-1:1)*(inc?20:32);let a=bl(f),z=bl(e);
      if(kir){let d=Math.max(-9,Math.min(9,z-a));const m=(up?Math.min:Math.max)(...g.map((q,i)=>bl(q)-d*(q.x-f.x)/(e.x-f.x||1)));a=m;z=m+d}
      g.forEach((q,i)=>{const y=yy(q.b),hol=q.u>=.49;let t='';
        for(let k=28;k>=q.b;k-=2)t+=`<path d="M${q.x-10} ${yy(k)}h20" class="dz"/>`;for(let k=40;k<=q.b;k+=2)t+=`<path d="M${q.x-10} ${yy(k)}h20" class="dz"/>`;
        t+=`<ellipse cx="${q.x.toFixed(1)}" cy="${y}" rx="${6.3*r}" ry="${4.5*r}" transform="rotate(-20 ${q.x.toFixed(1)} ${y})" class="bs${hol?' bo':''}"/>`;
        const ye=kir?a+(z-a)*(q.x-f.x)/(e.x-f.x||1):a;if(q.u<1&&!(q.u>=.99))t+=`<path d="M${(q.x+dx).toFixed(1)} ${y}V${ye.toFixed(1)}" class="sp"/>`;
        if(!kir)for(let k=0;k<(inc?1:nb(q.u));k++){const fy=ye+(up?1:-1)*k*7;t+=`<path d="M${q.x+dx} ${fy}c1 ${up?7:-7} 9 ${up?8:-8} 6 ${up?17:-17}" class="ar"/>`}
        if(!inc&&nokta(q.u))t+=`<circle cx="${q.x+11}" cy="${y-(q.b%2?0:2.5)}" r="2" class="dl"/>`;
        if(q.yaz)t+=isaret(q.yaz==='='?0:q.al,q.x-(q.yaz.length>1?17:13),y);
        const alty=Math.max(up?y+10:Math.max(ye,y)+4,44),usty=Math.min(up?Math.min(ye,y)-5:y-9,-4);
        if(q.st)t+=`<circle cx="${q.x}" cy="${y+(up?11:-11)}" r="2" class="dl"/>`;
        if(q.ac)t+=`<path d="M${q.x-6} ${alty+2}l12 4l-12 4" class="ar"/>`;
        if(q.v)t+=`<path d="M${q.x-14} ${usty-8}l3.5 7l3.5-7" class="ar"/>`;
        if(q.tr)t+=`<text x="${q.x}" y="${usty-4}" class="it">tr</text>`;
        if(q.fer)t+=`<path d="M${q.x-9} ${usty-(q.tr?18:4)}a9 9 0 0 1 18 0" class="ar"/><circle cx="${q.x}" cy="${usty-(q.tr?21:7)}" r="1.7" class="dl"/>`;
        if(/^[fp]$/.test(q.d||''))t+=`<text x="${q.x}" y="${alty+14}" class="it">${q.d}</text>`;
        q.ay=up?y+9:y-9;q.up=up;q.Y=y0;
        s+=`<g class="no" data-i="${q.i}">${t}${adl&&!inc?`<text x="${q.x.toFixed(1)}" y="${40+alt-8}" class="na">${ad(q)}</text>`:''}<rect x="${(q.x-q.w/2).toFixed(1)}" y="${-ust+4}" width="${q.w.toFixed(1)}" height="${ust+alt+36}" class="vu"/></g>`;
        /* hairpin */
        const hp=q.d&&/[<>]/.test(q.d);if(hp){const j=ln.indexOf(q);let k=j;while(ln[k+1]&&ln[k+1].t==='n'&&!ln[k+1].d)k++;const A=q.x-8,Z=k===j?q.x+q.w/2+6:ln[k].x+4,hy=40+Math.max(14,(30-dipB)*5+16);
          if(q.d==='<>'){const M=(A-10+Z)/2;s+=`<path d="M${M-2} ${hy-5}L${A-14} ${hy}L${M-2} ${hy+5}M${M+2} ${hy-5}L${Z} ${hy}L${M+2} ${hy+5}" class="ar"/>`}
          else s+=q.d==='<'?`<path d="M${Z} ${hy-5}L${A} ${hy}L${Z} ${hy+5}" class="ar"/>`:`<path d="M${A} ${hy-5}L${Z} ${hy}L${A} ${hy+5}" class="ar"/>`}
      });
      if(kir){const m=Math.max(...g.map(q=>inc?1:nb(q.u))),at=X=>a+(z-a)*(X-f.x)/(e.x-f.x||1),d=up?1:-1;
        for(let k=0;k<m;k++){for(let i=0;i<n;i++){if((inc?1:nb(g[i].u))<=k)continue;let j=i;while(j+1<n&&(inc?1:nb(g[j+1].u))>k)j++;let A=g[i].x+dx,Z=g[j].x+dx;if(i===j){if(i>0)A-=8;else Z+=8}
          const p=d*k*6.4;s+=`<path d="M${A.toFixed(1)} ${(at(A-dx)+p).toFixed(1)}L${Z.toFixed(1)} ${(at(Z-dx)+p).toFixed(1)}v${d*4}L${A.toFixed(1)} ${(at(A-dx)+p+d*4).toFixed(1)}z" class="dl"/>`;i=j}}}
      const ts=f.ts;if(ts&&(!g.some(q=>q.ts!==ts)))s+=`<text x="${(f.x+e.x)/2+dx}" y="${up?Math.min(a,z)-4:Math.max(a,z)+13}" class="tp">${ts.p}</text>`;
    });
    ln.forEach((q,j)=>{
      if(q.t==='b')s+=`<path d="M${(q.x+q.w/2).toFixed(1)} 0V40" class="in"/>`;
      if(q.t==='bb')s+=`<path d="M${(q.x+q.w/2-5).toFixed(1)} 0V40" class="in"/><path d="M${(q.x+q.w/2-1).toFixed(1)} 0V40" class="kb"/>`;
      if(q.t==='c')s+=`<text x="${q.x}" y="24" class="it">vb.</text>`;
      if(q.t==='z'){const X=q.x;s+=q.u>=.99?`<path d="M${X-6} 10h12v5h-12z" class="dl"/>`:q.u>=.49?`<path d="M${X-6} 15h12v5h-12z" class="dl"/>`:q.u>=.24?`<path d="M${X-3} 7l6 8c-5 4-4 6 1 11c-7-3-9 1-3 7" class="ar"/>`:Array.from({length:nb(q.u)},(_,k)=>`<circle cx="${X-3-k*2}" cy="${14+k*8}" r="2.2" class="dl"/><path d="M${X-3-k*2} ${15+k*8}q5 2 8-2" class="ar"/>`).join('')+`<path d="M${X+5} 12L${X-1-nb(q.u)} ${22+nb(q.u)*7}" class="in"/>`}
      if(q.t==='n'&&basla&&(x.bol||x.etiket)){s+=`<text x="${q.x-10}" y="${-ust+14}" class="et">${x.etiket?x.etiket[sec]||'':sec+1}</text>`;basla=false}
      if(q.t==='bb'){sec++;basla=true}
    });
    S+=`<g transform="translate(0 ${y0})">${s}</g>`;satir.push([Y,ust+alt+40]);Y+=ust+40+alt});
  /* bağlar */
  const N=Q.filter(q=>q.t==='n'),yay=(a,b,ince)=>{if(a.li!==b.li)return '';const u=a.up&&b.up,d=u?1:-1,A=a.x+3,Z=b.x-3,y1=a.Y+(u?yy(a.b)+9:yy(a.b)-9),y2=b.Y+(u?yy(b.b)+9:yy(b.b)-9);const m=(u?Math.max(y1,y2):Math.min(y1,y2))+d*(8+Math.min(8,(Z-A)*.05));return `<path d="M${A.toFixed(1)} ${y1}Q${((A+Z)/2).toFixed(1)} ${m+d*3} ${Z.toFixed(1)} ${y2}" class="ar"/>`};
  Q.forEach((q,i)=>{if(q.t!=='n')return;const s=Q[i+1];if(q.tie&&s&&s.t==='n')S+=yay(q,s);if(x.por&&s&&s.t==='n')S+=yay(q,s);if(q.sl)slur=q;if(q.sr&&slur){S+=yay(slur,q);slur=null}});
  return {svg:`<svg viewBox="0 0 ${W} ${Math.ceil(Y)}" width="${W}" height="${Math.ceil(Y)}" role="img" aria-label="${x.ad}">${S}</svg>`,satir,h:Y,en:enX}}
/* çalınacak liste: [midi|null, vuruş, {v,st}, nota no] */
function sesle(x,o={}){const Q=EGZ.coz(x),K=EGZ.KEY[x.k],R=[];let i=0,vol=1;const per=[0,2,4,5,7,9,11];let hn=null;
  Q.forEach((q,j)=>{
    if(q.t==='n'){const no=i++;const d=q.d;if(d==='p')vol=.38;if(d==='f')vol=1;if(d==='<'||d==='>'){let k=j,c=0;while(Q[k]&&Q[k].t==='n'&&(k===j||!Q[k].d)){k++;c++}hn={d,c,k:0}}
      let v=vol;if(hn){const f=hn.k/Math.max(1,hn.c-1);v=hn.d==='<'?.3+.7*f:1-.7*f;hn.k++;if(hn.k>=hn.c)hn=null}
      if(x.id&&x.id.startsWith('fp-')&&/dort|alti|sekiz/.test(x.id))v=q.ac?1.15:.42;
      const st=q.st?'st':q.sr?'son':'';
      if(q.ince){const al=x.L===32?.04:.125,p=[...R].reverse().find(z=>!z[5]);if(p&&p[0]!=null&&p[1]>al*1.2){p[1]-=al;R.push([q.midi,al,{v,st:''},no,,1])}return}
      let s=q.s*4;if(q.fer)s*=1.5;const son=R[R.length-1];
      if(q.tr){const hh=q.b+1,h='CDEFGAB'[hh%7],ust=12*(Math.floor(hh/7)+1)+per[hh%7]+(K[h]||0),a=.125,n=Math.max(4,Math.round(s/a/2)*2);for(let k=0;k<n;k++)R.push([k%2?ust:q.midi,s/n,{v:.6+.4*Math.sin(Math.PI*k/n),st:'',yak:1},no]);return}
      const once=Q[j-1];if(once&&once.t==='n'&&once.tie&&once.midi===q.midi&&son){son[1]+=s;son[4]=son[4]||[];son[4].push([no,s]);return}
      R.push([q.midi,s,{v,st},no])}
    else if(q.t==='z')R.push([null,q.s*4,{},-1]);
    else if(q.t==='c'){if(Q[j+1])R.push([null,.5,{},-1])}
    else if(q.t==='bb'&&x.serbest&&Q[j+1])R.push([null,x.bol?1.5:1,{},-1])});
  return R}
return {ciz,sesle,ad}})();
