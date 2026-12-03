/* Animaciones de ejercicios: figura esquemática dibujada en SVG. */
(function(){
const LT=38,LN=24,HR=11,LU=24,LF=24,LTH=38,LSH=38,G=180;
const rad=a=>a*Math.PI/180,dir=a=>[Math.sin(rad(a)),Math.cos(rad(a))];
const C={ink:'#181A1B',far:'#A3A8AB',hi:'#00C4C8',band:'#6100C8',prop:'#E4E6E7',line:'#C7CACC',dark:'#55595C',wood:'#C9A27A'};
const r1=n=>Math.round(n*10)/10;

function limb(B,spec,L1,L2,hip,sh){
 if(Array.isArray(spec)){
  const d1=dir(spec[0]),E=[B[0]+L1*spec[2]*d1[0],B[1]+L1*spec[2]*d1[1]],d2=dir(spec[1]);
  return[E,[E[0]+L2*spec[3]*d2[0],E[1]+L2*spec[3]*d2[1]],spec[1]];
 }
 const k=spec.k||1,l1=L1*k,l2=L2*k;let T=spec.p;
 if(spec.r==='h')T=[hip[0]+T[0],hip[1]+T[1]];else if(spec.r==='s')T=[sh[0]+T[0],sh[1]+T[1]];
 const dx=T[0]-B[0],dy=T[1]-B[1],d=Math.hypot(dx,dy),base=Math.atan2(dy,dx);
 const dd=Math.min(Math.max(d,Math.abs(l1-l2)+.01),l1+l2-.01);
 const al=Math.acos(Math.max(-1,Math.min(1,(l1*l1+dd*dd-l2*l2)/(2*l1*dd))));
 const ang=base+(spec.s||-1)*al,E=[B[0]+l1*Math.cos(ang),B[1]+l1*Math.sin(ang)];
 const vx=T[0]-E[0],vy=T[1]-E[1],vl=Math.hypot(vx,vy)||1;
 return[E,[E[0]+l2*vx/vl,E[1]+l2*vy/vl],Math.atan2(vx/vl,vy/vl)*180/Math.PI];
}
function norm(l){return Array.isArray(l)?[l[0],l[1],l.length>2?l[2]:1,l.length>3?l[3]:(l.length>2?l[2]:1)]:Object.assign({},l)}
const BASE={x:150,y:104,t:180,c:0,hd:0,ho:0,nk:1,a1:[8,14],a2:[-8,-4],l1:{p:[156,G],s:-1},l2:{p:[145,G],s:-1}};
function lp(a,b,t){
 if(typeof a==='number')return a+((typeof b==='number'?b:a)-a)*t;
 if(Array.isArray(a))return a.map((v,i)=>lp(v,b?b[i]:v,t));
 if(a&&typeof a==='object'){const o={};for(const k in a)o[k]=(k==='s'||k==='r')?a[k]:lp(a[k],b?b[k]:a[k],t);return o}
 return a;
}
function build(ex){
 const base=Object.assign({},BASE,ex.base||{});
 ex._k=ex.keys.map(k=>{const o=Object.assign({},base,k);['a1','a2','l1','l2'].forEach(n=>o[n]=norm(o[n]));return o});
 ex._w=ex.keys.map(k=>k.w||1);
}
function sample(ex,p){
 if(!ex._k)build(ex);
 const K=ex._k,W=ex._w,tot=W.reduce((a,b)=>a+b,0);let x=p*tot,i=0;
 while(i<K.length-1&&x>W[i]){x-=W[i];i++}
 const t=Math.min(1,x/W[i]),e=(1-Math.cos(Math.PI*t))/2;
 return lp(K[i],K[(i+1)%K.length],e);
}
function figure(P,ex){
 const H=[P.x,P.y],dt=dir(P.t),S=[H[0]+LT*dt[0],H[1]+LT*dt[1]];
 const dh=dir(P.t+P.hd),fw=dir(P.t-90),HC=[S[0]+LN*P.nk*dh[0]+P.ho*fw[0],S[1]+LN*P.nk*dh[1]+P.ho*fw[1]];
 const pr=dir(P.t+90),M=[(H[0]+S[0])/2+P.c*pr[0],(H[1]+S[1])/2+P.c*pr[1]];
 const sp=ex&&ex.nf?dir(P.t-90):[0,0],S1=[S[0]+sp[0]*10,S[1]+sp[1]*10],S2=[S[0]-sp[0]*10,S[1]-sp[1]*10],H1=[H[0]+sp[0]*6,H[1]+sp[1]*6],H2=[H[0]-sp[0]*6,H[1]-sp[1]*6];
 const A1=limb(S1,P.a1,LU,LF,H,S),A2=limb(S2,P.a2,LU,LF,H,S),L1=limb(H1,P.l1,LTH,LSH,H,S),L2=limb(H2,P.l2,LTH,LSH,H,S);
 return{H,S,HC,M,A1,A2,L1,L2,S1,S2,H1,H2};
}
function pt(F,w){return w==='a1'?F.A1[1]:w==='a2'?F.A2[1]:w==='l1'?F.L1[1]:w==='l2'?F.L2[1]:w==='hip'?F.H:w==='mid'?[(F.A1[1][0]+F.A2[1][0])/2,(F.A1[1][1]+F.A2[1][1])/2]:w}
const ln=(a,b,c,w)=>`<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${c}" stroke-width="${w||8}" stroke-linecap="round"/>`;
let DEF=[],GN=0;
const K={skin:'skin',skinF:'far',hair:'hair',top:'cloth',short:'cloth',shoe:'shoe',mu:'mu',line:'#8F969B'};
const MAT={skin:['#BFC4C8','#F4F6F7','#CDD2D5','#858D93'],far:['#A0A6AB','#D0D4D7','#ACB2B6','#6E767C'],cloth:['#8A9196','#B8BEC2','#8E959A','#565D61'],hair:['#55595C','#7C8184','#4A4E51','#26292B'],shoe:['#666B6F','#959BA0','#5E6468','#33373A'],mu:['#D9474C','#FF9F92','#E5484D','#931C22'],muF:['#B53A3F','#E8786F','#C43E43','#7A191E']};
const LIGHT=[-.55,-.83];
const P2=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function lg(a,b,mat){const id='g'+(GN++),c=MAT[mat];DEF.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}"><stop offset="0" stop-color="${c[0]}"/><stop offset=".28" stop-color="${c[1]}"/><stop offset=".62" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`);return `url(#${id})`}
function across(mid,n,w,mat){let s=n;if(n[0]*LIGHT[0]+n[1]*LIGHT[1]<0)s=[-n[0],-n[1]];return lg([mid[0]+s[0]*w,mid[1]+s[1]*w],[mid[0]-s[0]*w,mid[1]-s[1]*w],mat)}
function rg(c,r,mat){const id='g'+(GN++),m=MAT[mat];DEF.push(`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r}" fx="${r1(c[0]+LIGHT[0]*r*.45)}" fy="${r1(c[1]+LIGHT[1]*r*.45)}"><stop offset="0" stop-color="${m[1]}"/><stop offset=".6" stop-color="${m[2]}"/><stop offset="1" stop-color="${m[3]}"/></radialGradient>`);return `url(#${id})`}
function cap(a,b,ra,rb,mat){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
 const f=MAT[mat]?across(P2(a,b,.5),[nx,ny],Math.max(ra,rb)*1.02,mat):mat;
 return `<path d="M${r1(a[0]+nx*ra)} ${r1(a[1]+ny*ra)}L${r1(b[0]+nx*rb)} ${r1(b[1]+ny*rb)}L${r1(b[0]-nx*rb)} ${r1(b[1]-ny*rb)}L${r1(a[0]-nx*ra)} ${r1(a[1]-ny*ra)}Z" fill="${f}"/><circle cx="${r1(a[0])}" cy="${r1(a[1])}" r="${ra}" fill="${f}"/><circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="${rb}" fill="${f}"/>`;
}
function ball(c,r,mat){return `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="${r}" fill="${rg(c,r*1.15,mat)}"/>`}
function halo(){return ''}
function lensPoly(O,I,mid,n,w,mat){return `<path d="M${O.map(x=>r1(x[0])+' '+r1(x[1])).join('L')}L${I.slice().reverse().map(x=>r1(x[0])+' '+r1(x[1])).join('L')}Z" fill="${across(mid,n,w,mat)}" filter="url(#mb)"/>`}
function lens(a,b,wa,wb,side,t0,t1,op){
 const vx=b[0]-a[0],vy=b[1]-a[1],L=Math.hypot(vx,vy)||1,n=[vy/L,-vx/L],O=[],I=[];
 for(let k=0;k<=14;k++){const u=k/14,t=t0+(t1-t0)*u,p=[a[0]+vx*t,a[1]+vy*t],w=wa+(wb-wa)*t,s=Math.sin(Math.PI*u);
  if(side===0){const q=w*.86*Math.sqrt(s);O.push([p[0]+n[0]*q,p[1]+n[1]*q]);I.push([p[0]-n[0]*q,p[1]-n[1]*q])}
  else{const o=w*(.52+.46*s),i=w*(.52-.82*s);O.push([p[0]+n[0]*side*o,p[1]+n[1]*side*o]);I.push([p[0]+n[0]*side*i,p[1]+n[1]*side*i])}}
 return lensPoly(O,I,P2(a,b,(t0+t1)/2),[-vy/L,vx/L],Math.max(wa,wb),op<.8?'muF':'mu');
}
function tlens(pts,side,t0,t1,op,wf){
 const q=pts.filter(x=>x.t>=t0-1e-6&&x.t<=t1+1e-6),O=[],I=[],N=q.length-1;
 q.forEach((x,k)=>{const u=N?k/N:0,s=Math.sin(Math.PI*u),n=x.n,p=x.p;
  if(side===0){const w=(wf||.85)*Math.sqrt(s);O.push([p[0]+n[0]*x.wf*w,p[1]+n[1]*x.wf*w]);I.push([p[0]-n[0]*x.wb*w,p[1]-n[1]*x.wb*w])}
  else{const w=side>0?x.wf:x.wb,o=w*(.52+.46*s),i=w*(.52-.85*s);O.push([p[0]+n[0]*side*o,p[1]+n[1]*side*o]);I.push([p[0]+n[0]*side*i,p[1]+n[1]*side*i])}});
 const m=q[Math.floor(N/2)]||pts[10];return lensPoly(O,I,m.p,m.n,Math.max(m.wf,m.wb),'mu');
}
function armSvg(S,A,far){const sk=far?'far':'skin';return cap(S,A[0],5.8,4.4,sk)+cap(A[0],A[1],4.5,3.2,sk)+ball(A[1],4.2,sk)}
function legSvg(H,L,far,foot,fs){
 const sk=far?'far':'skin';
 let s=cap(L[0],L[1],6,3.5,sk)+cap(H,L[0],9,6,sk)+cap(H,P2(H,L[0],.3),9.3,8.4,'cloth');
 if(foot){const d=dir(L[2]+90*(fs||1)),e=[L[1][0]+10*d[0],L[1][1]+10*d[1]];s+=cap([L[1][0]-1.5*d[0],L[1][1]-1.5*d[1]],e,4.4,3.4,'shoe')}
 return s;
}
function lerpW(pts,t){for(let i=1;i<pts.length;i++)if(t<=pts[i][0]){const a=pts[i-1],b=pts[i],k=(t-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return pts[pts.length-1][1]}
const WF=[[0,9.5],[.3,8],[.47,7.2],[.68,11.8],[.86,9],[1,8]],WB=[[0,14],[.2,11.5],[.47,7.8],[.72,9],[1,8.5]],WS=[[0,14],[.25,12],[.47,9.2],[.75,12],[1,13]];
function torsoPts(F,P,front){
 const N=20,pts=[],fv=dir(P.t-90);
 for(let i=0;i<=N;i++){const t=i/N,u=1-t;
  const p=[u*u*F.H[0]+2*u*t*F.M[0]+t*t*F.S[0],u*u*F.H[1]+2*u*t*F.M[1]+t*t*F.S[1]];
  const tg=[2*u*(F.M[0]-F.H[0])+2*t*(F.S[0]-F.M[0]),2*u*(F.M[1]-F.H[1])+2*t*(F.S[1]-F.M[1])],tl=Math.hypot(tg[0],tg[1])||1;
  let n=[-tg[1]/tl,tg[0]/tl];if(n[0]*fv[0]+n[1]*fv[1]<0)n=[-n[0],-n[1]];
  const wf=front?lerpW(WS,t):lerpW(WF,t),wb=front?lerpW(WS,t):lerpW(WB,t);
  pts.push({t,p,n,wf,wb,f:[p[0]+n[0]*wf,p[1]+n[1]*wf],b:[p[0]-n[0]*wb,p[1]-n[1]*wb]});
 }
 return pts;
}
function torsoSvg(F,P,front,pts){
 const pg=(t0,t1,mat)=>{const q=pts.filter(x=>x.t>=t0-1e-6&&x.t<=t1+1e-6),m=q[Math.floor((q.length-1)/2)],w=(m.wf+m.wb)/2,c=[m.p[0]+m.n[0]*(m.wf-m.wb)/2,m.p[1]+m.n[1]*(m.wf-m.wb)/2],f=across(c,m.n,w,mat);return `<path d="M${q.map(x=>r1(x.f[0])+' '+r1(x.f[1])).join('L')}L${q.slice().reverse().map(x=>r1(x.b[0])+' '+r1(x.b[1])).join('L')}Z" fill="${f}" stroke="${f}" stroke-width=".8" stroke-linejoin="round"/>`};
 return pg(0,1,'skin')+pg(0,.3,'cloth')+pg(.62,.95,'cloth')+(front?ball(F.S1,6.5,'skin')+ball(F.S2,6.5,'skin'):ball(F.S,7,'skin'));
}
function headSvg(F,P,front,back){
 const u=dir(P.t+P.hd),b=dir(P.t+P.hd+90),H=F.HC;let s='';
 if(front){
  s+=ball([H[0]+u[0]*1.6,H[1]+u[1]*1.6],12,'hair');
  if(!back)s+=ball([H[0]-u[0]*1.6,H[1]-u[1]*1.6],10.2,'skin');
  s+=ball([H[0]+u[0]*12.5,H[1]+u[1]*12.5],5.6,'hair');
 }else{
  s+=cap([H[0]+b[0]*8+u[0]*5,H[1]+b[1]*8+u[1]*5],[H[0]+b[0]*16-u[0]*7,H[1]+b[1]*16-u[1]*7],4.6,2.4,'hair');
  s+=ball([H[0]+b[0]*2.6+u[0]*2.2,H[1]+b[1]*2.6+u[1]*2.2],10.8,'hair');
  s+=ball([H[0]-b[0]*2.2-u[0]*1.2,H[1]-b[1]*2.2-u[1]*1.2],9.6,'skin');
 }
 return s;
}
const MU={glute:'Glúteo',quad:'Cuádriceps',ham:'Isquiotibiales',calf:'Gemelos',adduct:'Aductores',hipflex:'Flexor de cadera',abs:'Abdomen',obl:'Oblicuos',erect:'Lumbar',lats:'Dorsal',upback:'Espalda alta',tspine:'Columna torácica',traps:'Trapecio superior',pecs:'Pectoral',serratus:'Serrato',delt:'Hombro',reardelt:'Hombro posterior',rotcuff:'Manguito rotador',biceps:'Bíceps',triceps:'Tríceps',forearm:'Antebrazo y dedos',neck:'Cuello'};
// músculos de miembros: [miembro,segmento(0 sup/1 inf),lado,t0,t1]
const ML={quad:[['l',0,1,.12,.95]],ham:[['l',0,-1,.12,.92]],calf:[['l',1,-1,.06,.6]],adduct:[['l',0,0,.08,.75]],hipflex:[['l',0,1,0,.42]],biceps:[['a',0,1,.08,.92]],triceps:[['a',0,-1,.08,.92]],forearm:[['a',1,0,.04,.9]]};
// músculos del tronco: [lado,t0,t1,ancho(centrado)]
const MT={glute:[[-1,0,.3]],abs:[[1,.18,.62]],obl:[[0,.22,.6,.55]],erect:[[-1,.1,.55]],lats:[[-1,.46,.86]],upback:[[-1,.7,1]],tspine:[[-1,.58,.98]],pecs:[[1,.68,.96]],serratus:[[0,.5,.74,.45]],hipflex:[[1,0,.16]]};
const MTF={glute:[[0,0,.3,.9]],abs:[[0,.18,.62,.5]],obl:[[0,.22,.6,.9]],erect:[[0,.1,.6,.35]],lats:[[0,.44,.84,.95]],upback:[[0,.68,1,.9]],tspine:[[0,.58,.98,.5]],pecs:[[0,.68,.96,.85]],serratus:[[0,.5,.74,.9]],hipflex:[[0,0,.18,.7]]};
function limbMus(mu,B,Lm,arm,far){
 let s='';const op=far?.6:.9,w=arm?[[5.6,4.6],[4.6,3.4]]:[[8.5,6],[6,3.6]];
 for(const m of mu){for(const d of (ML[m]||[])){if((d[0]==='a')!==arm)continue;const seg=d[1]===0?[B,Lm[0]]:[Lm[0],Lm[1]],ww=w[d[1]];s+=lens(seg[0],seg[1],ww[0],ww[1],d[2],d[3],d[4],op)}}
 return s;
}
function trunkMus(mu,pts,front,F,P){
 let s='';
 for(const m of mu){for(const d of ((front?MTF:MT)[m]||[]))s+=tlens(pts,d[0],d[1],d[2],.88,d[3])}
 const sh=F.S,bk=dir(P.t+90);
 if(mu.includes('delt')||mu.includes('rotcuff'))(front?[F.S1,F.S2]:[sh]).forEach(c=>{s+=ball(c,front?7.4:7.2,'mu')});
 if(mu.includes('reardelt'))(front?[F.S1,F.S2]:[[sh[0]+bk[0]*3,sh[1]+bk[1]*3]]).forEach(c=>{s+=ball(c,front?7.4:6.2,'mu')});
 if(mu.includes('traps')||mu.includes('neck'))s+=lens(F.S,F.HC,front?8:5,4,mu.includes('neck')?0:(front?0:-1),.05,.75,.9);
 return s;
}
function props(ex,F){
 let s='';
 for(const p of ex.props||[]){
  const k=p[0];
  if(k==='floor')s+=`<line x1="12" y1="186" x2="288" y2="186" stroke="${C.line}" stroke-width="3" stroke-linecap="round"/>`;
  else if(k==='bar')s+=`<line x1="70" y1="${p[1]}" x2="230" y2="${p[1]}" stroke="${C.dark}" stroke-width="5" stroke-linecap="round"/>`;
  else if(k==='board')s+=`<rect x="112" y="${p[1]-10}" width="76" height="12" rx="3" fill="${C.wood}"/>`;
  else if(k==='box')s+=`<rect x="${p[1]}" y="${p[2]}" width="${p[3]}" height="${p[4]}" rx="6" fill="${C.prop}"/>`;
  else if(k==='mat')s+=`<rect x="34" y="58" width="232" height="132" rx="16" fill="#DDF7F7"/>`;
  else if(k==='bg')s+=`<rect x="70" y="8" width="160" height="178" rx="10" fill="#F1F2F3"/>`;
  else if(k==='towel')s+=`<circle cx="${p[1]}" cy="${p[2]}" r="7" fill="#7FDDE0"/>`;
  else if(k==='scale')s+=`<rect x="${p[1]}" y="174" width="${p[2]}" height="9" rx="3" fill="${C.dark}"/>`;
  else if(k==='frame')s+=`<rect x="${p[1]}" y="8" width="10" height="178" rx="3" fill="${C.prop}"/>`;
  else if(k==='anchor')s+=`<circle cx="${p[1]}" cy="${p[2]}" r="5" fill="${C.dark}"/>`;
 }
 return s;
}
function over(ex,F){
 let s='';
 for(const p of ex.props||[]){
  if(p[0]==='band'){const a=pt(F,p[1]),b=pt(F,p[2]);s+=ln(a,b,C.band,3)}
  if(p[0]==='kb'){const a=pt(F,p[1]),o=p[2]||[0,9];const c=[a[0]+o[0],a[1]+o[1]];s+=`<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="9" fill="${C.ink}"/><circle cx="${r1(c[0])}" cy="${r1(c[1]-9)}" r="5" fill="none" stroke="${C.ink}" stroke-width="3"/>`}
 }
 return s;
}
function hand(p){
 const o=(1-Math.cos(2*Math.PI*p))/2,spread=4+o*22,bx=150,by=150;
 let s=`<rect x="114" y="126" width="72" height="66" rx="22" fill="${rg([150,150],48,'skin')}"/><rect x="122" y="184" width="56" height="16" fill="#8E959A"/>`;
 const xs=[-27,-9,9,27],ls=[54,62,60,48];let tips=[];
 xs.forEach((x,i)=>{const a=180-(i-1.5)*spread*.9,d=dir(a),b=[bx+x*(.62+.38*o),by-16],e=[b[0]+ls[i]*d[0],b[1]+ls[i]*d[1]];tips.push(e);s+=cap(b,e,6.5,5,'skin')});
 s+=cap([124,160],[102-o*6,130],8,6,'far');
 const mx=(tips[0][0]+tips[3][0])/2,my=(tips[0][1]+tips[3][1])/2+14,rx=Math.abs(tips[3][0]-tips[0][0])/2+10;
 s+=`<ellipse cx="${r1(mx)}" cy="${r1(my)}" rx="${r1(rx)}" ry="7" fill="none" stroke="${C.band}" stroke-width="3"/>`;
 return s;
}
function crimp(p){
 const q=p<.25?p/.25:p<.75?1:1-(p-.75)/.25,o=(1-Math.cos(Math.PI*q))/2;
 const O=[[118,70],[150,92],[172,112],[190,121]],Hf=[[122,84],[166,86],[168,118],[192,119]];
 const P=O.map((a,i)=>[a[0]+(Hf[i][0]-a[0])*o,a[1]+(Hf[i][1]-a[1])*o]);
 let s=`<rect x="160" y="124" width="110" height="62" rx="4" fill="${C.wood}"/><rect x="160" y="124" width="110" height="5" fill="#B48A5E"/>`;
 s+=cap(P[0],[60,165],17,15,'skin')+lensPoly([[P[0][0]-6,P[0][1]+8],[60,160]],[[64,172],[P[0][0]+4,P[0][1]+16]],[70,160],[-.7,.7],14,'mu')+cap([60,165],[30,196],15,15,'cloth');
 s+=cap([90,126],[128,140],7,6,'far');
 s+=`<polyline points="${P.map(a=>r1(a[0])+','+r1(a[1])).join(' ')}" fill="none" stroke="#E5484D" stroke-opacity=".5" stroke-width="22" filter="url(#mb)" stroke-linecap="round" stroke-linejoin="round"/>`+cap(P[0],P[1],8,7,'skin')+cap(P[1],P[2],7,6.2,'skin')+cap(P[2],P[3],6.2,5.6,'skin');
 if(o>.9){s+=`<path d="M${r1(P[1][0]-16)} ${r1(P[1][1])} A16 16 0 0 0 ${r1(P[1][0])} ${r1(P[1][1]+16)}" fill="none" stroke="${C.band}" stroke-width="3"/><text x="${r1(P[1][0]-48)}" y="${r1(P[1][1]+34)}" font-family="Inter,sans-serif" font-size="15" font-weight="600" fill="${C.band}">90\u00B0</text>`}
 s+=`<text x="20" y="28" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="${C.dark}">${o>.9?'Semiarqueo':'Mano abierta'}</text>`;
 return s;
}
function shadow(ex,F){
 if(!(ex.props||[]).some(p=>p[0]==='floor'))return '';
 const xs=[F.H[0],F.L1[1][0],F.L2[1][0],F.A1[1][0],F.A2[1][0],F.S[0]].filter((x,i)=>i<3||[F.A1[1][1],F.A2[1][1],F.S[1]][i-3]>150);
 const x0=Math.min(...xs),x1=Math.max(...xs);
 return `<ellipse cx="${r1((x0+x1)/2)}" cy="187" rx="${r1((x1-x0)/2+16)}" ry="4.5" fill="#000" fill-opacity=".13" filter="url(#sh)"/>`;
}
function render(ex,p){
 DEF=[];if(GN>1e6)GN=0;
 const fl='<filter id="mb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.6"/></filter><filter id="sh" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="2.5"/></filter>';
 let s;
 if(ex.custom==='crimp')s=crimp(p);
 else if(ex.custom==='hand')s=hand(p);
 else{
  const P=sample(ex,p),F=figure(P,ex),mu=ex.mu||[],ft=!ex.nf,fr=!!ex.nf,pts=torsoPts(F,P,fr);
  s=props(ex,F)+shadow(ex,F);
  s+=armSvg(F.S2,F.A2,true)+limbMus(mu,F.S2,F.A2,true,true)+legSvg(F.H2,F.L2,true,ft,ex.fs2||ex.fs)+limbMus(mu,F.H2,F.L2,false,true);
  s+=torsoSvg(F,P,fr,pts)+trunkMus(mu,pts,fr,F,P);
  s+=legSvg(F.H1,F.L1,false,ft,ex.fs)+limbMus(mu,F.H1,F.L1,false,false)+headSvg(F,P,fr,ex.bk);
  s+=armSvg(F.S1,F.A1,false)+limbMus(mu,F.S1,F.A1,true,false)+over(ex,F);
 }
 return `<defs>${fl}${DEF.join('')}</defs>`+s;
}

// Poses
const QD={x:110,y:142,t:105,a1:{p:[149,G],s:1},a2:{p:[146,G],s:1},l1:[0,-90],l2:[3,-90]};
const SUP={y:176,t:-90};
const A={
jacks:{mu:['quad','calf','delt'],nf:1,dur:1000,keys:[{a1:[16,10],a2:[-16,-10],l1:{p:[158,G],s:1},l2:{p:[142,G],s:-1}},{y:98,a1:[150,165],a2:[-150,-165],l1:{p:[184,G-4],s:1},l2:{p:[116,G-4],s:-1}}]},
gatovaca:{mu:['erect','abs','tspine'],dur:3600,props:[['floor']],base:QD,keys:[{c:13,hd:-40},{c:-10,hd:28}],hi:['t']},
libro:{mu:['tspine','pecs'],nf:1,dur:4200,props:[['mat']],base:{x:190,y:112,t:-90,a2:[0,0],l1:[4,88],l2:[2,92]},keys:[{a1:[0,0,1]},{a1:[0,0,.12],w:.35},{a1:[180,180,.12]},{a1:[180,180,1],w:.6},{a1:[180,180,.12],w:.35},{a1:[0,0,.12]}],hi:['a1']},
rotcuad:{mu:['tspine','obl'],dur:3000,props:[['floor']],base:QD,keys:[{a1:[178,30]},{a1:[2,160],hd:-20}],hi:['a1']},
aperturas:{mu:['upback','reardelt'],bk:1,nf:1,dur:2000,props:[['band','a1','a2']],keys:[{a1:[100,100,.32],a2:[-100,-100,.32]},{a1:[92,92,1],a2:[-92,-92,1]}],hi:['a1','a2']},
ytw:{mu:['upback','reardelt'],bk:1,nf:1,dur:3600,keys:[{a1:[145,145],a2:[-145,-145]},{a1:[92,92],a2:[-92,-92]},{a1:[55,155],a2:[-55,-155]}],hi:['a1','a2']},
rotext:{mu:['rotcuff','reardelt'],bk:1,nf:1,dur:2200,props:[['anchor',58,120],['band','a1',[58,120]]],keys:[{a1:[4,-80]},{a1:[4,85]}],hi:['a1']},
wallslide:{mu:['upback','serratus','delt'],bk:1,nf:1,dur:2800,props:[['bg']],keys:[{a1:[60,165],a2:[-60,-165]},{a1:[148,172],a2:[-148,-172]}],hi:['a1','a2']},
scappush:{mu:['serratus','pecs'],dur:2200,props:[['floor']],base:QD,keys:[{t:102,c:-5},{t:108,c:8}],hi:['t']},
scappull:{mu:['lats','upback','forearm'],dur:2200,props:[['bar',36]],base:{y:124,a1:{p:[158,38],s:-1},a2:{p:[142,38],s:1},l1:[6,-25],l2:[2,-30]},keys:[{y:129,a1:{p:[158,38],s:-1,k:1.1},a2:{p:[142,38],s:1,k:1.1},nk:.7},{y:124,a1:{p:[158,38],s:-1,k:1},a2:{p:[142,38],s:1,k:1},nk:1}],hi:['t']},
deadbug:{mu:['abs','obl'],dur:3600,props:[['floor']],base:Object.assign({x:186,a1:[180,180],a2:[180,180],l1:[180,90],l2:[178,90]},SUP),keys:[{},{a1:[-100,-100],l2:[100,100]},{},{a2:[-100,-100],l1:[100,100]}],hi:['a1','l2']},
sideplank:{mu:['obl','glute','delt'],dur:2600,props:[['floor']],base:{x:160,a2:[0,-90],a1:[180,180],l1:{p:[232,G],s:-1},l2:{p:[228,G],s:-1}},keys:[{y:168,t:-107,c:-4},{y:162.6,t:-100,c:0}],hi:['t']},
hollow:{mu:['abs','hipflex'],dur:2400,props:[['floor']],base:{x:150,y:176},keys:[{t:-100,c:3,l1:[100,100],l2:[98,98],a1:[-104,-104],a2:[-102,-102]},{t:-108,c:6,l1:[108,108],l2:[106,106],a1:[-112,-112],a2:[-110,-110]}],hi:['t']},
pallof:{mu:['obl','abs'],dur:2400,props:[['floor'],['anchor',30,78],['band','a1',[30,78]]],keys:[{a1:[20,115],a2:[16,118]},{a1:[90,90],a2:[88,88]}],hi:['a1']},
kneeraise:{mu:['abs','hipflex','forearm'],dur:2400,props:[['bar',36]],base:{y:124,a1:{p:[158,38],s:-1},a2:{p:[142,38],s:1}},keys:[{l1:[4,-6],l2:[1,-8]},{l1:[96,2],l2:[93,0]}],hi:['l1']},
bulgara:{mu:['quad','glute'],dur:3000,props:[['floor'],['box',30,140,72,46],['kb','a1',[6,-2]]],keys:[{x:156,y:110,t:176,a1:[25,165],a2:[20,168],l1:{p:[186,G],s:-1},l2:{p:[96,140],s:-1}},{x:150,y:140,t:168,a1:[25,165],a2:[20,168],l1:{p:[186,G],s:-1},l2:{p:[96,140],s:-1}}],hi:['l1']},
hipthrust:{mu:['glute','ham'],dur:2800,props:[['floor'],['box',36,130,82,56],['kb','hip',[2,-12]]],base:{a1:{p:[4,-14],r:'h',s:1},a2:{p:[0,-14],r:'h',s:1},l1:{p:[200,G],s:-1},l2:{p:[194,G],s:-1}},keys:[{x:130,y:166,t:-152},{x:160,y:130,t:-90}],hi:['l1']},
rdl:{mu:['ham','glute','erect'],dur:3200,props:[['floor'],['kb','a1']],base:{l2:{p:[150,G],s:-1}},keys:[{x:150,y:104,t:180,l1:[-6,-6],a1:[5,5]},{x:140,y:106,t:98,l1:[-84,-84],a1:[0,0]}],hi:['l1']},
cosaca:{mu:['adduct','quad','glute'],nf:1,dur:4400,props:[['floor'],['kb','mid',[0,8]]],base:{a1:[18,-165],a2:[-18,165]},keys:[{x:150,y:128,l1:{p:[200,G],s:-1},l2:{p:[100,G],s:1}},{x:128,y:160,l1:{p:[200,G],s:-1},l2:{p:[100,G],s:1}},{x:150,y:128,l1:{p:[200,G],s:-1},l2:{p:[100,G],s:1}},{x:172,y:160,l1:{p:[200,G],s:-1},l2:{p:[100,G],s:1}}],hi:['l1','l2']},
swing:{mu:['glute','ham','erect'],dur:1700,props:[['floor'],['kb','mid',[0,8]]],base:{l1:{p:[156,G],s:-1},l2:{p:[146,G],s:-1}},keys:[{x:128,y:114,t:128,a1:[-28,-28],a2:[-26,-26]},{x:150,y:104,t:180,a1:[90,90],a2:[88,88],w:1}],hi:['t']},
remo:{mu:['lats','upback','biceps'],dur:2600,props:[['floor'],['box',140,150,60,36,-14,10],['kb','a1']],base:{x:112,y:112,t:96,a2:{p:[166,150],s:1},l1:{p:[124,G],s:-1},l2:{p:[100,G],s:-1}},keys:[{a1:[0,0]},{a1:[-150,0]}],hi:['a1']},
negativa:{mu:['lats','biceps','upback'],dur:5000,props:[['bar',36]],base:{l1:[10,-28],l2:[6,-32]},keys:[{y:90,a1:{p:[158,38],s:1},a2:{p:[142,38],s:1},w:.4},{y:90,a1:{p:[158,38],s:1},a2:{p:[142,38],s:1},w:3},{y:124,a1:{p:[158,38],s:1},a2:{p:[142,38],s:1},w:.8}],hi:['a1']},
facepull:{mu:['reardelt','upback'],dur:2400,props:[['floor'],['anchor',268,40],['band','a1',[268,40]]],keys:[{a1:{p:[196,52],s:-1},a2:{p:[192,54],s:-1}},{a1:{p:[168,44],s:-1},a2:{p:[164,46],s:-1}}],hi:['a1']},
yprone:{mu:['upback','reardelt'],dur:2200,props:[['floor']],base:{x:104,y:176,t:90,l1:[-90,-90],l2:[-92,-92]},keys:[{a1:[94,94],a2:[95,95]},{a1:[114,114],a2:[112,112],hd:-12}],hi:['a1']},
flexiones:{mu:['pecs','triceps','delt'],dur:2200,props:[['floor']],base:{a1:{p:[180,G],s:1},a2:{p:[176,G],s:1},l1:{p:[80,G],s:1},l2:{p:[84,G],s:1}},keys:[{x:143.6,y:148.2,t:115},{x:134.3,y:170.9,t:97.4}],hi:['a1']},
puente:{mu:['glute','ham'],dur:2600,props:[['floor']],base:{a1:[90,90],a2:[88,88],l1:{p:[178,G],s:-1},l2:{p:[172,G],s:-1}},keys:[{x:140,y:176,t:-90},{x:128,y:152,t:-56}],hi:['t']},
multipresa:{mu:['forearm','lats','upback'],dur:5000,props:[['floor'],['board',54]],base:{y:142,l1:{p:[198,G],s:-1},l2:{p:[190,G],s:-1}},keys:[{a1:{p:[158,56],s:-1},a2:{p:[142,56],s:1},w:.12},{a1:{p:[158,56],s:-1},a2:{p:[142,56],s:1},nk:.9,w:.6},{a1:[20,40],a2:[14,36],w:.13},{a1:[20,40],a2:[14,36],w:.15}],hi:['a1','a2']},
extensores:{mu:['forearm'],custom:'hand',dur:1600},
semiarqueo:{mu:['forearm'],custom:'crimp',dur:3600},
toalla:{mu:['tspine','pecs'],dur:4000,props:[['floor'],['towel',158,176]],base:{x:190,y:176,t:-90,c:-9,hd:10,l1:{p:[232,G],s:-1},l2:{p:[226,G],s:-1}},keys:[{a1:[-130,-130],a2:[-128,-128]},{a1:[-98,-98],a2:[-96,-96]}],hi:['a1']},
pectoral:{mu:['pecs','delt'],dur:3200,props:[['floor'],['frame',180]],base:{a1:{p:[176,42],s:1},l1:{p:[168,G],s:-1},l2:{p:[140,G],s:-1}},keys:[{x:150,t:180},{x:158,t:174}],hi:['a1']},
nino:{mu:['lats','erect'],dur:3800,props:[['floor']],base:{l1:[69,-90],l2:[66,-90]},keys:[{x:100,y:165,t:100,hd:-22,a1:{p:[182,G],s:1},a2:{p:[178,G],s:1}},{x:97,y:166,t:97,hd:-22,a1:{p:[187,G],s:1},a2:{p:[183,G],s:1}}],hi:['a1','t']},
flexor:{mu:['hipflex','quad'],dur:3400,props:[['floor']],base:{t:180,a1:[-35,140],a2:[-30,145],l1:{p:[200,G],s:-1},l2:{p:[96,G],s:-1}},keys:[{x:150,y:146},{x:162,y:150}],hi:['l2']},
rana:{mu:['adduct'],dur:3400,props:[['floor']],base:{a1:{p:[176,G],s:1},a2:{p:[172,G],s:1},l1:{p:[72,G],s:-1},l2:{p:[76,G],s:-1}},keys:[{x:110,y:142,t:70},{x:96,y:152,t:72}],hi:['l1']},
chintuck:{mu:['neck'],dur:2400,keys:[{ho:7},{ho:-3}],hi:['h']},
trapecio:{mu:['traps'],nf:1,dur:3200,keys:[{hd:0,a2:[-150,130]},{hd:24,a2:[-150,120]}],hi:['h']},
pancake:{mu:['adduct','ham'],dur:3800,props:[['floor']],base:{x:110,y:176,l1:[90,90],l2:[88,88]},keys:[{t:166,a1:[80,80],a2:[78,78]},{t:112,a1:[96,96],a2:[95,95]}],hi:['t']},
isquios:{mu:['ham','calf'],dur:3800,props:[['floor'],['band','a1','l1']],base:{x:176,y:176,t:-90,l2:[90,90],a1:{p:[176,128],s:-1},a2:{p:[172,130],s:-1}},keys:[{l1:[148,148]},{l1:[172,172]}],hi:['l1']},
mariposa:{mu:['adduct'],nf:1,dur:3600,props:[['floor']],base:{x:150,y:172,t:180,a1:{p:[166,176],s:1},a2:{p:[134,176],s:-1}},keys:[{l1:[62,-112,1,.95],l2:[-62,112,1,.95]},{l1:[74,-104,1,.95],l2:[-74,104,1,.95]}],hi:['l1','l2']},
elevador:{mu:['traps','neck'],dur:3600,base:{a2:{p:[-4,-34],r:'s',s:1}},keys:[{hd:-6,a2:{p:[-4,-34],r:'s',s:1}},{hd:-42,a2:{p:[8,-26],r:'s',s:1}}],hi:['h']},
stepalto:{mu:['quad','glute','hipflex'],dur:3000,props:[['floor'],['box',164,128,72,52]],base:{a1:[-20,-5],a2:[20,30]},keys:[{x:148,y:112,t:166,l1:{p:[188,128],s:-1},l2:{p:[124,180],s:-1}},{x:180,y:56,t:180,l1:{p:[186,128],s:-1},l2:{p:[208,94],s:-1},a1:[25,45],a2:[-25,-10]}],hi:['l1']},
compresion:{mu:['hipflex','abs','quad'],dur:2600,props:[['floor']],base:{x:118,y:174,t:176,a1:{p:[168,178],s:1},a2:{p:[164,178],s:1},l2:[90,90]},keys:[{l1:[90,90]},{l1:[108,108]}],hi:['l1']},
domgoma:{mu:['lats','biceps','upback'],dur:3000,props:[['bar',36],['band',[150,38],'l1']],base:{l1:[10,-30],l2:[6,-34]},keys:[{y:124,a1:{p:[158,38],s:1},a2:{p:[142,38],s:1}},{y:84,a1:{p:[158,38],s:1},a2:{p:[142,38],s:1}}],hi:['a1','t']},
pullover:{mu:['lats','triceps','pecs'],dur:3200,props:[['floor'],['kb','mid',[0,4]]],base:{x:176,y:172,t:-90,l1:{p:[206,180],s:1},l2:{p:[200,180],s:1}},keys:[{a1:[180,180],a2:[178,178]},{a1:[-112,-112],a2:[-114,-114]}],hi:['a1']},
jalonrecto:{mu:['lats','triceps','abs'],dur:2800,props:[['floor'],['anchor',236,46],['band',[236,46],'mid']],base:{x:150,y:106,t:170,l1:{p:[160,180],s:-1},l2:{p:[146,180],s:-1}},keys:[{a1:[142,142],a2:[140,140]},{a1:[8,8],a2:[6,6]}],hi:['a1']},
sentadilla:{mu:['glute','adduct'],dur:3000,props:[['floor']],base:{a1:[76,76],a2:[74,74],l1:{p:[162,G],s:-1},l2:{p:[158,G],s:-1}},keys:[{x:132,y:158,t:156},{x:134,y:154,t:162}],hi:['l1']},
paloma:{mu:['glute','hipflex'],dur:3800,props:[['floor']],base:{x:150,y:168,l1:[74,-96,1,.6],l2:[-80,-88]},keys:[{t:178,a1:[22,10],a2:[18,6]},{t:112,a1:[96,96],a2:[94,94]}],hi:['l2']}
};

// Ejercicios: nombre, pasos en español, clave, animación
const DB={
jacks:{n:'Jumping jacks o comba',st:['Salta abriendo piernas y brazos a la vez','Vuelve a cerrar con otro salto','Ritmo suave y constante: solo es para subir pulsaciones'],k:'Aterriza con las rodillas blandas'},
gatovaca:{n:'Gato-vaca',st:['A cuatro patas: manos bajo los hombros y rodillas bajo la cadera','Al soltar el aire, redondea la espalda hacia el techo y mete la barbilla','Al coger aire, hunde la espalda y mira al frente'],k:'Lento, siguiendo la respiración'},
libro:{n:'Libro abierto',st:['Túmbate de lado con las rodillas dobladas y los brazos juntos al frente','Abre el brazo de arriba hacia el otro lado, siguiéndolo con la mirada','Vuelve despacio a la posición inicial'],k:'Las rodillas no se separan del suelo'},
rotcuad:{n:'Rotación en cuadrupedia',st:['A cuatro patas, con una mano en la nuca','Gira el codo hacia el techo abriendo el pecho','Llévalo después hacia el brazo de apoyo'],k:'Gira la espalda alta, no la cadera'},
aperturas:{n:'Aperturas con goma',st:['Goma al frente, a la altura del pecho, con los brazos rectos','Sepárala hasta tocar el pecho juntando los omóplatos','Vuelve controlando la goma'],k:'Los hombros no suben hacia las orejas'},
ytw:{n:'Y-T-W',st:['De pie, inclinada un poco hacia delante','Sube los brazos formando una Y, luego una T y luego una W','En cada letra, lleva los omóplatos atrás y abajo'],k:'Movimiento pequeño y controlado'},
rotext:{n:'Rotación externa con goma',st:['Codo pegado al costado y doblado a 90°, con la goma atada a un lado','Gira el antebrazo hacia fuera contra la goma','Vuelve despacio sin despegar el codo'],k:'El codo no se separa del cuerpo'},
wallslide:{n:'Wall slides',st:['Espalda y antebrazos apoyados en la pared, brazos en W','Desliza los brazos hacia arriba sin despegarlos','Baja de nuevo hasta la W'],k:'Sin encoger los hombros'},
scappush:{n:'Flexiones escapulares',st:['A cuatro patas o en plancha, con los brazos rectos','Deja que los omóplatos se junten y el pecho baje un poco','Empuja el suelo para separarlos y redondear la espalda alta'],k:'Los codos no se doblan'},
scappull:{n:'Dominadas escapulares',st:['Cuélgate de la barra con los brazos rectos','Sube unos centímetros solo bajando los hombros','Baja controlada sin soltar la barra'],k:'Es la colgada activa: hombros lejos de las orejas'},
deadbug:{n:'Dead bug',st:['Boca arriba, brazos al techo y rodillas dobladas a 90°','Estira a la vez un brazo y la pierna contraria','Vuelve al centro y cambia de lado'],k:'La zona lumbar no se despega del suelo'},
sideplank:{n:'Plancha lateral',st:['Apoyada en un antebrazo y en el lateral de los pies','Sube la cadera hasta que el cuerpo forme una línea recta','Aguanta respirando con normalidad'],k:'Cadera alta y hombro lejos de la oreja'},
hollow:{n:'Hollow body',st:['Boca arriba, con la zona lumbar pegada al suelo','Despega piernas y hombros: el cuerpo forma una banana','Aguanta sin que la lumbar se arquee'],k:'Si se arquea la lumbar, dobla las rodillas'},
pallof:{n:'Pallof press',st:['Goma atada a un lado a la altura del pecho, de pie y de lado a ella','Empuja las manos al frente desde el pecho','Aguanta un segundo y vuelve, sin que la goma te gire'],k:'El tronco no rota'},
kneeraise:{n:'Elevación de rodillas colgada',st:['Cuélgate con los hombros activos','Sube las rodillas hacia el pecho','Baja controlada, sin balancearte'],k:'Primero bajas los hombros, luego subes rodillas'},
bulgara:{n:'Sentadilla búlgara',st:['Pie de atrás apoyado en una silla y kettlebell al pecho','Baja la rodilla de atrás hacia el suelo con el tronco recto','Sube empujando con el pie de delante'],k:'La rodilla de delante sigue la línea del pie'},
hipthrust:{n:'Hip thrust',st:['Espalda alta apoyada en el sofá y kettlebell sobre la cadera','Sube la cadera apretando el glúteo hasta quedar en línea','Baja controlada'],k:'Arriba, barbilla hacia el pecho y glúteo apretado'},
rdl:{n:'Peso muerto a una pierna',st:['De pie sobre una pierna con la kettlebell en la mano contraria','Inclina el tronco hacia delante mientras la otra pierna se estira atrás','Vuelve arriba apretando el glúteo'],k:'Espalda recta: la cadera es la bisagra'},
cosaca:{n:'Sentadilla cosaca',st:['Piernas muy abiertas y kettlebell al pecho','Baja hacia un lado mientras la otra pierna queda estirada','Pasa al otro lado por el centro'],k:'El talón de la pierna doblada no se levanta'},
swing:{n:'Swing con kettlebell',st:['Pies a la anchura de la cadera y kettlebell entre las piernas','Lleva la cadera atrás como para sentarte','Empuja fuerte hacia delante: la kettlebell sube al pecho sola'],k:'Los brazos no tiran: todo sale de la cadera'},
remo:{n:'Remo a una mano',st:['Mano y apoyo en una silla, espalda plana','Sube la kettlebell llevando el codo hacia la cadera','Baja controlada hasta estirar el brazo'],k:'Primero el omóplato, luego el codo'},
negativa:{n:'Dominada negativa',st:['Sube arriba de la barra con ayuda de una silla','Baja muy despacio, en 4–5 segundos','Al llegar abajo, vuelve a subir con la silla'],k:'Empieza bajando los hombros, no colgando de ellos'},
facepull:{n:'Face pull con goma',st:['Goma atada alta, en la barra o en una puerta','Tira hacia la cara con los codos altos','Al final, separa las manos y vuelve despacio'],k:'Sin encoger los hombros'},
yprone:{n:'Y en prono',st:['Boca abajo, brazos en Y con los pulgares hacia arriba','Despega los brazos del suelo bajando los omóplatos','Aguanta un segundo y baja'],k:'La frente cerca del suelo: el cuello no se estira'},
flexiones:{n:'Flexiones',st:['Manos algo más abiertas que los hombros y cuerpo en línea','Baja el pecho con los codos a unos 45°','Empuja el suelo para subir'],k:'Si cuesta, apoya las rodillas'},
puente:{n:'Puente de glúteo',st:['Boca arriba con las rodillas dobladas y los pies en el suelo','Sube la cadera apretando el glúteo','Baja despacio'],k:'Empuja con los talones'},
multipresa:{n:'Colgada en multipresa',st:['En el roco: regleta de 20 mm, en semiarqueo o mano abierta','Pies apoyados en el suelo o en un banco para quitar peso','Cuelga el tiempo indicado a esfuerzo 6 de 10 (semanas 1–3) y suelta en el descanso'],k:'Hombros bajados y nunca arqueo completo. Para si duele la base de un dedo'},
semiarqueo:{n:'Agarre en semiarqueo',st:['Apoya las yemas en la regleta','Dobla la segunda falange en ángulo recto (unos 90°)','La última falange queda casi plana sobre la presa'],k:'Nunca arqueo completo: el pulgar no se cierra encima del índice'},
extensores:{n:'Extensores con goma',st:['Pon una goma elástica alrededor de los dedos juntos','Ábrelos contra la goma todo lo que puedas','Ciérralos despacio'],k:'Protege codos y antebrazos: no te lo saltes'},
toalla:{n:'Extensión torácica',st:['Túmbate con una toalla enrollada bajo los omóplatos','Brazos por encima de la cabeza y respira hondo','Cambia la toalla de altura cada 30 s'],k:'Que se mueva la espalda alta, no el cuello'},
pectoral:{n:'Pectoral en el marco',st:['Antebrazo apoyado en el marco de una puerta, codo a la altura del hombro','Da un paso adelante hasta notar el estiramiento','Aguanta respirando'],k:'Sin dolor en el hombro'},
nino:{n:'Postura del niño',st:['De rodillas, siéntate sobre los talones','Lleva el pecho al suelo con los brazos estirados al frente','Para el dorsal, pasa las manos hacia un lado'],k:'Brazos largos, sin arquear la espalda'},
flexor:{n:'Flexor de cadera en zancada',st:['Rodilla de atrás en el suelo y pie de delante apoyado','Lleva la cadera hacia delante, con el glúteo de atrás apretado','Aguanta y cambia de lado'],k:'No arquees la lumbar'},
rana:{n:'Rana',st:['A cuatro patas, rodillas muy separadas y tobillos en línea con ellas','Apóyate en los antebrazos','Lleva la cadera hacia atrás despacio'],k:'Sin forzar: la apertura llega con los días'},
chintuck:{n:'Retracción de barbilla',st:['De pie o sentada, mirando al frente','Lleva la cabeza hacia atrás haciendo doble barbilla','Vuelve y repite'],k:'La cabeza no se inclina arriba ni abajo'},
trapecio:{n:'Estiramiento de trapecio',st:['Sentada o de pie, con el hombro bajo','Inclina la oreja hacia el hombro contrario','Ayúdate con la mano, muy suave'],k:'El otro hombro no sube'},
pancake:{n:'Pancake',st:['Sentada con las piernas muy abiertas','Inclínate al frente con la espalda larga','Respira y baja un poco en cada exhalación'],k:'Sale de la cadera, no de redondear la espalda'},
isquios:{n:'Isquios con goma',st:['Tumbada, goma en la planta de un pie','Sube la pierna estirada hasta notar el estiramiento','La otra pierna, apoyada en el suelo'],k:'Rodilla estirada, sin dolor'},
mariposa:{n:'Mariposa',st:['Sentada, junta las plantas de los pies','Deja caer las rodillas hacia los lados','Inclínate un poco al frente con la espalda larga'],k:'No empujes las rodillas con las manos: que caigan solas'},
elevador:{n:'Estiramiento del elevador de la escápula',st:['Sentada, sujeta el borde de la silla con una mano','Gira la cabeza 45° hacia el otro lado y mira a la axila','Con la otra mano en la nuca, deja caer el peso de la mano'],k:'Tirón suave en la parte de atrás del cuello, nunca dolor'},
stepalto:{n:'Subida a cajón alto',st:['Pon un pie en un cajón o banco a la altura de la rodilla o más','Inclina el pecho sobre esa rodilla','Sube empujando solo con esa pierna y la otra rodilla sube al pecho'],k:'El pie de abajo no empuja: todo sale de la pierna de arriba'},
compresion:{n:'Elevación de pierna sentada',st:['Sentada con las piernas estiradas y las manos junto a las rodillas','Levanta una pierna estirada unos centímetros del suelo','Aguanta 2 s arriba y baja despacio'],k:'Espalda recta: si te echas atrás, no cuenta'},
domgoma:{n:'Dominada con goma',st:['Pasa una goma por la barra y mete un pie o la rodilla','Baja los hombros y sube hasta pasar la barbilla','Baja controlada hasta estirar los brazos'],k:'Primero los hombros abajo, luego tiras con los codos hacia las costillas'},
pullover:{n:'Pullover con kettlebell',st:['Tumbada boca arriba, kettlebell sujeta con las dos manos sobre el pecho','Llévala por detrás de la cabeza con los brazos casi estirados','Vuelve arriba apretando el dorsal'],k:'La zona lumbar no se despega del suelo'},
jalonrecto:{n:'Jalón con brazos rectos',st:['Goma atada arriba, frente a ti, y cadera un poco hacia atrás','Con los brazos estirados, baja la goma hasta los muslos','Sube despacio hasta la altura de los ojos'],k:'Los codos no se doblan: es el dorsal el que tira'},
sentadilla:{n:'Sentadilla profunda',st:['Pies algo más abiertos que la cadera','Baja hasta abajo con los talones en el suelo','Aguanta con el pecho alto'],k:'Si se levantan los talones, ponte algo debajo'},
paloma:{n:'Paloma',st:['Una pierna doblada delante y la otra estirada atrás','Cadera cuadrada al frente','Inclínate sobre la pierna de delante'],k:'Si molesta la rodilla, sube la cadera con un cojín'}
};
for(const k in DB)DB[k].a=A[k];

function play(svg,id){
 const ex=A[id];if(!ex||!svg)return()=>{};
 let raf=0,t0=performance.now();const red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const f=now=>{const p=red?.5:((now-t0)%ex.dur)/ex.dur;try{svg.innerHTML=render(ex,p)}catch(e){}if(!red)raf=requestAnimationFrame(f)};
 raf=requestAnimationFrame(f);
 return()=>cancelAnimationFrame(raf);
}
window.EXA={DB,A,MU,render,play,sample,figure};
})();
