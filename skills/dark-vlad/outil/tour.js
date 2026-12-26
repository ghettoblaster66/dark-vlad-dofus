// Usage : node tour.js calib 697,340@0,0 969,512@9,1      (une fois, au placement : pixel@case, 2 points ou plus)
//         node tour.js new                                 (avant chaque combat)
//         node tour.js t=2 moi=697,342 vlad=901,409 dit=vd [touche=f|e] pv=9700 max=9970 vpv=15000 cd=0,0,0,0,0 [clair=0|1]
// moi / vlad : pixels des pieds sur la capture, ou case "c3,-1". dit : v d c, ou - si rien.
// cd : chiffres affichés sur les icônes Ardeur, Férocité, Vivacité, Vigueur, Courage (0 = prêt).
// clair : 1 = Clairvoyance prête, 0 = utilisée. Sans l'option, l'outil retient s'il l'a conseillée.
const fs=require('fs'),path=require('path'),FI=require('./donnees.js'),F=FI.etat;
const page=fs.readFileSync(path.join(__dirname,'page.src.html'),'utf8'), grab=n=>page.split('\n').find(l=>l.startsWith('function '+n+'('));
const plan=page.slice(page.indexOf('function path('),page.indexOf('function why('));
const E=new Function(fs.readFileSync(path.join(__dirname,'engine.js'),'utf8')+plan+grab('says')+';return {solve,plan,says,observe,ready,outlook,newCyc,FLOOR,K,ALL,CYC}')();
const stop=m=>{console.log('ERREUR : '+m);process.exit(1);};
const args=process.argv.slice(2),A={};args.forEach(x=>{const i=x.indexOf('=');i<0?A[x]=1:A[x.slice(0,i)]=x.slice(i+1);});
const write=(f,o)=>{fs.writeFileSync(f+'.tmp',JSON.stringify(o));fs.renameSync(f+'.tmp',f);}, put=o=>write(F,o), log=s=>fs.appendFileSync(FI.journal,s+'\n');
// Repère de l'écran : pixel = (ox + ux (x - y), oy + uy (x + y)). Valeurs par défaut : capture de 1500 x 812.
let G={ox:697,ux:34,oy:340,uy:17.15},calibre=false; try{G=JSON.parse(fs.readFileSync(FI.ecran));calibre=true;}catch(e){}
const pix=c=>[Math.round(G.ox+G.ux*(c[0]-c[1])),Math.round(G.oy+G.uy*(c[0]+c[1]))];
if(A.calib){
  const P=args.filter(x=>x.includes('@')).map(x=>x.split('@').map(s=>s.split(',').map(Number)));
  if(P.length<2||P.some(([p,c])=>!p||!c||p.length!==2||c.length!==2||[...p,...c].some(isNaN)))stop('il faut au moins 2 points, sous la forme pixelX,pixelY@caseX,caseY');
  const fit=(u,v)=>{const n=u.length,mu=u.reduce((a,b)=>a+b)/n,mv=v.reduce((a,b)=>a+b)/n;let a=0,b=0;u.forEach((x,i)=>{a+=(x-mu)*(v[i]-mv);b+=(x-mu)**2;});if(!b)stop('points alignés sur l’écran : prends deux cases à la fois plus à droite et plus bas');return[mv-a/b*mu,a/b];};
  const[ox,ux]=fit(P.map(([,c])=>c[0]-c[1]),P.map(([p])=>p[0])),[oy,uy]=fit(P.map(([,c])=>c[0]+c[1]),P.map(([p])=>p[1]));
  if(!(ux>0&&uy>0)||ux/uy<1.7||ux/uy>2.3)stop(`repère incohérent (largeur/hauteur de case = ${(ux/uy).toFixed(2)}, attendu environ 2). Relis les pixels et les cases.`);
  G={ox,ux,oy,uy};write(FI.ecran,G);
  console.log(`Écran calibré. À vérifier sur la capture : l'autel est entre ${pix([4,0])} et ${pix([5,1])}, les blocs d'herbe vers ${pix([4,-4])} et ${pix([3,5])}, un trou vers ${pix([1,2])}.`);process.exit();}
const blank=()=>({seq:Date.now(),turn:0,cy:E.newCyc(),flam:false,epee:false,vpv:15000,pv:10000,clair:true,mal:0});
if(A.new){put(blank());log(`\n=== Nouveau combat ${new Date().toISOString()}`);console.log('Nouveau combat prêt'+(calibre?'':' (écran non calibré : repère par défaut, capture de 1500 x 812)'));process.exit();}
let B=blank();try{B=JSON.parse(fs.readFileSync(F));}catch(e){}
const t=+A.t; if(!t||!A.moi||!A.vlad)stop('il manque t, moi ou vlad');
if(t>1&&!A.cd)stop('il manque cd (les chiffres sur les icônes 1 à 5)');
if(t===B.turn&&B.avant)B={...B,...B.avant}; // même tour relancé = correction
const avant={turn:B.turn,cy:B.cy,flam:B.flam,epee:B.epee,vpv:B.vpv,pv:B.pv,clair:B.clair,prevu:B.prevu||null,mal:B.mal||0};
const warn=[]; const cell=s=>{if(s[0]==='c')return s.slice(1).split(',').map(Number);const[x,y]=s.split(',').map(Number),a=(x-G.ox)/G.ux,b=(y-G.oy)/G.uy;if(isNaN(a+b))stop('position illisible : '+s);
  let best,bd=1e9;for(const c of E.ALL){const px=(c[0]-c[1]),py=c[0]+c[1],d=((px-a)*34)**2+((py-b)*17.15*1.6)**2;if(d<bd){bd=d;best=c;}} if(bd>500)warn.push('position '+s+' peu nette');return best;};
const me=cell(A.moi),vl=cell(A.vlad); for(const[n,c]of[['moi',me],['vlad',vl]])if(!E.FLOOR.has(E.K(...c)))warn.push(n+' sur une case interdite '+c);
if(E.K(...me)===E.K(...vl))stop('moi et vlad sur la même case, relire la capture');
if(t===B.turn+1||t===B.turn)if(B.prevu&&E.K(...B.prevu)!==E.K(...me))warn.push(`tu es en ${me}, le coup précédent devait finir en ${B.prevu}`);
if(t>1)for(const k of['pv','max','vpv'])if(!A[k])warn.push(k+' non fourni');
const dit=A.dit||'-',ann={v:dit.includes('v'),d:dit.includes('d'),c:dit.includes('c')},hit=A.touche||'';
if(t!==B.turn+1&&t!==B.turn)warn.push(`saut du tour ${B.turn} au tour ${t}`);
let cy=B.cy; for(let k=B.turn+1;k<t;k++){const o=(cy.o+1)%3;cy={o,gs:[0,1,2,3,4]};}
const o=(cy.o+1)%3,ob=E.observe(cy,ann); if(!ob)warn.push('annonce inattendue, prévu : '+E.says(cy));
cy=ob?ob.cy:{o,gs:o&&cy.gs.length?cy.gs:[0,1,2,3,4]};
const r=E.ready({flam:B.flam&&!hit.includes('f'),epee:B.epee&&!hit.includes('e')},ann);
const cds=(A.cd||'0,0,0,0,0').split(',').map(Number),pv=A.pv?+A.pv:B.pv,clair=A.clair!==undefined?A.clair!=='0':B.clair!==false;
if(cds.length!==5||cds.some(isNaN))stop('cd doit contenir 5 chiffres, par exemple cd=4,0,0,0,2');
const S={me,vl,pv,max:Math.max(pv,A.max?+A.max:9500),vpv:A.vpv?+A.vpv:B.vpv,cd:{ard:cds[0],fer:cds[1],viv:cds[2],vig:cds[3],cou:cds[4]},clair,flam:r.flam,epee:r.epee,vit:ann.v,cy,mal:(B.mal||0)+(hit.includes('f')?1:0)+(hit.includes('e')?1:0)};
const op=E.solve(S)[0],pl=E.plan(S,op),strip=x=>x.replace(/<[^>]+>/g,'');
put({seq:Date.now(),turn:t,ann:{...ann,f:hit.includes('f'),e:hit.includes('e')},cy,flam:S.flam,epee:S.epee,pv,vpv:S.vpv,clair:clair&&!op.clair,mal:S.mal,prevu:op.end,avant,S,warn});
const txt=`T${t} moi ${me} vlad ${vl} dit ${dit} touche ${hit||'-'} pv ${pv} cd ${cds} -> ${pl.L.map(strip).join(' / ')} | case1 px ${pix(op.pre)} fin px ${pix(op.end)} | risque ${op.risk}${warn.length?' | ATTENTION '+warn.join(' ; '):''} | ensuite : ${E.says(cy)}`;
log(txt);console.log(txt);
