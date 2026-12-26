// ---------- Carte (relevée sur les captures) : x = bas-droite, y = bas-gauche, départ joueur = 0,0 ----------
const ROWS = {'-9':[-5,-5],'-8':[-6,-4],'-7':[-7,-3],'-6':[-8,-4],'-4':[-6,10],'-3':[-5,11],'-2':[-4,12],'-1':[-3,13],
  '0':[-4,14],'1':[-3,15],'2':[-4,14],'3':[-5,11],'4':[-6,10],'5':[-5,11],'6':[-6,12],'7':[-5,13],'8':[-6,14],'9':[-5,13],
  '10':[-4,12],'11':[-3,13],'12':[-4,12]};
const K = (x,y) => x+','+y;
const FLOOR = new Set(), WALL = new Set(['4,0','4,1','5,0','5,1','4,-4','3,5']), HOLE = new Set(['1,2','3,2','8,0','5,-4']);
for (const s in ROWS) for (let d=ROWS[s][0]; d<=ROWS[s][1]; d+=2) FLOOR.add(K((+s+d)/2,(+s-d)/2));
['-6,1','-5,0','-4,-1','0,-5','5,8','7,6','8,5','9,4','10,3','11,2','12,1','8,6','9,5','11,3','12,2','9,6','12,3'].forEach(c=>FLOOR.add(c));
const ALL = [...FLOOR].map(c=>c.split(',').map(Number));
WALL.forEach(c=>FLOOR.delete(c)); HOLE.forEach(c=>FLOOR.delete(c));
const DIRS = [[1,0],[-1,0],[0,1],[0,-1]];
const dist = (a,b) => Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
const same = (a,b) => a[0]===b[0]&&a[1]===b[1];
const ID=(c)=>(c[0]+12)*40+c[1]+16, CELL=[], NB=[];
ALL.forEach(c=>{ if(FLOOR.has(K(...c))) CELL[ID(c)]=c; });
CELL.forEach((c,i)=>{ NB[i]=DIRS.map(d=>ID([c[0]+d[0],c[1]+d[1]])).filter(j=>CELL[j]); });
// renvoie une Map id -> {c,d,prev}
const REACH=new Map();
function reach(from, pm, blocked){ // résultat gardé en mémoire : ne pas le modifier
  if(pm>7) return reach0(from,pm,blocked); const k=(ID(from)*2048+ID(blocked))*8+pm; let m=REACH.get(k);
  if(!m){ if(REACH.size>40000) REACH.clear(); REACH.set(k,m=reach0(from,pm,blocked)); } return m;
}
function reach0(from, pm, blocked){
  const f=ID(from), bk=ID(blocked), m=new Map([[f,{c:from,d:0,prev:null}]]), q=[f];
  for(let i=0;i<q.length;i++){ const cur=m.get(q[i]); if(cur.d>=pm) break;
    for(const n of NB[q[i]]||[]) if(n!==bk&&!m.has(n)){ m.set(n,{c:CELL[n],d:cur.d+1,prev:cur.c}); q.push(n);} }
  return m;
}
const HERBE = new Set(['4,-4','3,5']); // abri non prouvé en combat : ne compte pas comme protection
const losCache = {};
const losD = (a,b) => los(a,b,true); // ce que Dark Vlad pourrait voir, dans le doute
function los(a,b,sansHerbe){ // vrai si aucun bloc (autel, herbe) ne coupe la ligne
  const key=(ID(a)*2048+ID(b))*2+(sansHerbe?1:0); const hit=losCache[key]; if(hit!==undefined) return hit;
  let ok=true; const dx=b[0]-a[0], dy=b[1]-a[1];
  for(const w of WALL){ if(sansHerbe&&HERBE.has(w)) continue; const [x,y]=w.split(',').map(Number); let t0=0,t1=1;
    for(const [p,d,c] of [[a[0],dx,x],[a[1],dy,y]]){ const lo=c-0.499-p, hi=c+0.499-p;
      if(d===0){ if(lo>0||hi<0){t0=2;} } else { let u=lo/d,v=hi/d; if(u>v)[u,v]=[v,u]; t0=Math.max(t0,u); t1=Math.min(t1,v);} }
    if(t0<t1){ok=false;break;} }
  return losCache[key]=ok;
}
// Danger d'une case : hard = nombre de cases d'où il peut toucher
const DANGER=new Map();
function danger(f, vl, pm, flam, epee, range, vr){
  if(!flam&&!epee) return {hard:0,soft:0};
  const k=((ID(f)*2048+ID(vl))*16+(pm>3?8:0)+(flam?4:0)+(epee?2:0)+(vr?1:0))*4+range; let g=DANGER.get(k);
  if(!g){ if(DANGER.size>1e6) DANGER.clear(); DANGER.set(k,g=danger0(f,vl,pm,flam,epee,range,vr)); } return g;
}
function danger0(f, vl, pm, flam, epee, range, vr){
  let hard=0, soft=0;
  vr = vr||reach(vl,pm,f); const fk=ID(f);
  for(const {c} of vr.values()){ if(ID(c)===fk) continue; const ax=Math.abs(c[0]-f[0]), ay=Math.abs(c[1]-f[1]);
    if(epee&&ax+ay<=range&&losD(c,f)){hard++;continue;}
    if(flam&&ax===ay){ if(losD(c,f)) hard++; } }
  return {hard,soft};
}
const FAR={}; // distances à pied depuis chaque case
function far(f){ const k=ID(f); if(!FAR[k]){ const m=FAR[k]=[]; for(const [i,o] of reach(f,99,[-12,-16])) m[i]=o.d; } return FAR[k]; }
// Où il finit en te poursuivant : distance à pied minimale, puis une case d'où il te voit, puis la plus proche à vol d'oiseau.
// Relevé sur le combat gagné : 24 tours sur 24 à la distance minimale, 12 choix sur 12 expliqués. top = cases prévues, all = toutes les ex aequo.
const ARRIVEE=new Map();
function arrivees(vl, f, pm){
  const k=(ID(vl)*2048+ID(f))*2+(pm>3?1:0); let r=ARRIVEE.get(k); if(r) return r;
  const back=far(f); let bd=1e9, L=[];
  for(const [i,{c,d}] of reach(vl,pm,f)){ if(same(c,f)) continue; const e=back[i]===undefined?99:back[i]; if(e>bd) continue;
    if(e<bd){ bd=e; L=[]; } L.push({c,k:(los(c,f)?0:1e6)+((c[0]-f[0])**2+(c[1]-f[1])**2)*100+d}); }
  if(!L.length) L=[{c:vl,k:0}]; const m=Math.min(...L.map(o=>o.k));
  r={top:L.filter(o=>o.k===m).map(o=>o.c), all:L.map(o=>o.c)}; if(ARRIVEE.size>2e5) ARRIVEE.clear(); ARRIVEE.set(k,r); return r;
}
const approach=(vl,f,pm)=>arrivees(vl,f,pm).top[0];
// Cycle de 3 tours (DofusDB) : décalage de Diagonale, Courte portée, Vitesse pour chaque tirage, et son poids sur 6
const CYC=[{d:0,c:1,v:3,w:1},{d:0,c:2,v:2,w:1},{d:1,c:2,v:1,w:2},{d:1,c:0,v:3,w:1},{d:2,c:0,v:2,w:1}];
const annOf=(g,o)=>({d:CYC[g].d===o,c:CYC[g].c===o,v:CYC[g].v===o});
const newCyc=()=>({o:-1,gs:[],due:false}); // o = position dans le cycle, gs = tirages possibles, due = Vitesse en attente
function outlook(cy){ // annonces possibles à son prochain tour : [{p,d,c,v,cy}]
  const o=(cy.o+1)%3, base=o===0?[0,1,2,3,4]:cy.gs, due=o===0?[[...cy.gs.filter(g=>CYC[g].v===3)].length?1:0]:[0], m={};
  let tot=0; for(const g of base){ const a=annOf(g,o), v=o===0?!!due[0]:a.v, k=''+a.d+a.c+v; tot+=CYC[g].w; (m[k]=m[k]||{p:0,d:a.d,c:a.c,v,cy:{o,gs:[]}}).p+=CYC[g].w; m[k].cy.gs.push(g); }
  return Object.values(m).map(x=>({...x,p:x.p/tot})); }
function observe(cy,a){ const L=outlook(cy); return L.find(x=>x.d===!!a.d&&x.c===!!a.c&&x.v===!!a.v)||null; }
function ready(r,a){ return a.d?{flam:true,epee:false}:a.c?{flam:false,epee:true}:a.v?{flam:false,epee:false}:{flam:r.flam,epee:r.epee}; }
const SAFE={}; // cases sûres face à lui ; ep = portée de l'épée (0 = pas prête)
function safeSet(vl,pm,fl,ep){ const k=ID(vl)+'/'+pm+fl+ep; if(!SAFE[k]){ const m=SAFE[k]=[], vr=reach(vl,pm,[-12,-16]);
  CELL.forEach((c,i)=>{ const g=danger(c,vl,pm,fl,ep>0,ep,vr); m[i]=!g.hard&&!g.soft; }); } return SAFE[k]; }
// Valeur attendue du tour suivant si je finis en f et lui près de moi
const FUTURE=new Map();
function future(f, vl, S, cd, clair, W){
  if(W!==WEIGHTS) return future0(f,vl,S,cd,clair,W);
  const y=S.cy, o=(y.o+1)%3, gs=o?y.gs.reduce((a,g)=>a|1<<g,0):y.gs.some(g=>CYC[g].v===3)?1:0;
  const k=((ID(f)*2048+ID(vl))*32+(cd.ard<=1)+2*(cd.fer<=1)+4*(cd.viv<=1)+8*(cd.cou<=1)+16*!!clair)*1024+(S.vit?1:0)+(S.flam?2:0)+(S.epee?4:0)+8*o+32*gs;
  let v=FUTURE.get(k); if(v===undefined){ v=future0(f,vl,S,cd,clair,W); if(FUTURE.size>1e6) FUTURE.clear(); FUTURE.set(k,v); } return v;
}
function future0(f, vl, S, cd, clair, W){
  const v2=approach(vl,f,S.vit?6:3), near=reach(f,4,v2), run=cd.viv<=1?reach(f,7,v2):null, shots=[]; let val=0;
  if(cd.ard<=1||cd.fer<=1) for(const {c,d} of near.values()){ const dd=dist(c,v2);
    if(((cd.fer<=1&&dd<=3)||(cd.ard<=1&&dd<=10&&(c[0]===v2[0]||c[1]===v2[1])))&&los(c,v2)) shots.push([...reach(c,4-d,v2).keys()]); }
  const can=cd.cou<=1&&dist(f,v2)<=8;
  for(const n of outlook(S.cy)){ const p=n.p, pm=n.v?6:3, r=ready(S,n), fl=r.flam, ep=r.epee?2:0;
    let best=-W.lost; const ok=(fl||ep)?safeSet(v2,pm,fl,ep):null;
    if(!ok) best=shots.length?W.fatk:0;
    else { let walk=false; for(const i of near.keys()) if(ok[i]){walk=true;break;}
      if(walk){ best=0; for(const z of shots) if(z.some(i=>ok[i])){best=W.fatk;break;} }
      else { if(run) for(const i of run.keys()) if(ok[i]){best=-W.fviv;break;}
        if(can) best=Math.max(best,-W.fcou); if(clair) best=Math.max(best,-W.fclair); } }
    val+=p*best; }
  return val;
}
const WEIGHTS={attack:100,heal:51,viv:-30,cou:-41,clair:-80,soft:66,hard:700,lost:400,fatk:86,fviv:40,fcou:60,fclair:89,kill:5000};
const NAMES={ard:'Ardeur',fer:'Férocité',viv:'Vivacité',vig:"Vigueur d'antan",cou:'Courage',none:'Aucun sort'};
// Estimation rapide : tous les coups possibles, le tour suivant seulement évalué
function rapide(S, W=WEIGHTS){
  const pm=S.vit?6:3, out=[], seen=new Map();
  const add=(o)=>{ const k=o.spell+(o.clair?'C':'')+K(...o.end)+(o.spell==='cou'?K(...o.pre):''); const old=seen.get(k); if(old&&old.steps<=o.steps) return; seen.set(k,o); };
  const start=reach(S.me,4,S.vl), kill=S.vpv<=1800;
  for(const sp of ['ard','fer','vig','none','viv','cou']){
    let clair=false; if(sp!=='none'&&S.cd[sp]>0){ if(!S.clair) continue; clair=true; }
    if(sp==='none'||sp==='vig'){ for(const {c,d} of start.values()) add({spell:sp,clair,pre:S.me,end:c,steps:d,vl:S.vl}); continue; }
    if(sp==='viv'){ for(const {c,d} of reach(S.me,7,S.vl).values()) add({spell:sp,clair,pre:S.me,end:c,steps:d,vl:S.vl}); continue; }
    for(const {c:p,d} of start.values()){ const dd=dist(p,S.vl); if(!los(p,S.vl)) continue;
      if(sp==='ard'&&!((p[0]===S.vl[0]||p[1]===S.vl[1])&&dd<=10)) continue;
      if(sp==='fer'&&dd>3) continue; if(sp==='cou'&&dd>4) continue;
      const from=sp==='cou'?S.vl:p, v=sp==='cou'?p:S.vl;
      for(const {c,d:d2} of reach(from,4-d,v).values()) add({spell:sp,clair,pre:p,end:c,steps:d+d2,vl:v}); }
  }
  for(const o of seen.values()){
    const atk=o.spell==='ard'||o.spell==='fer'; let s=0; o.kill=atk&&kill;
    const vr=null, g=o.spell==='cou'||o.kill?{hard:0,soft:0}:danger(o.end,o.vl,pm,S.flam,S.epee,2,vr);
    o.risk=g.hard?2:g.soft?1:0; o.hits=g.hard;
    if(o.kill) s+=W.kill; if(atk) s+=W.attack+(o.spell==='fer'?6:0);
    if(o.spell==='vig'){ const miss=S.max-S.pv; s+=miss>=1200?W.heal+(S.pv<4000?50:0):-20; }
    if(o.spell==='viv') s+=W.viv; if(o.spell==='cou') s+=W.cou; if(o.clair) s+=W.clair-(atk||o.spell==='vig'?90:0);
    if(o.risk===2) s-=W.hard+g.hard*4; else if(o.risk===1) s-=W.soft;
    s-=o.steps*0.3; o.score=s; out.push(o);
  }
  out.sort((a,b)=>b.score-a.score);
  const lim=out.length?out[0].score-W.lost-W.fatk:0; const memo=new Map();
  for(const o of out){ o.imm=o.score; if(o.score<lim-1){o.score-=1e4;continue;}
    const cd={}; for(const k in S.cd) cd[k]=o.clair?0:S.cd[k]; if(o.spell!=='none') cd[o.spell]=5;
    const mk=K(...o.end)+K(...o.vl)+(S.flam&&'F')+(cd.ard<=1)+(cd.fer<=1)+(cd.viv<=1)+(cd.cou<=1)+(S.clair&&!o.clair); if(!memo.has(mk)) memo.set(mk,future(o.end,o.vl,S,cd,S.clair&&!o.clair,W)); o.score+=memo.get(mk); }
  out.sort((a,b)=>b.score-a.score); return out;
}
function applyMove(S,o){ // après mon tour
  if(o.clair){ S.clair=false; for(const k in S.cd) S.cd[k]=0; }
  if(o.spell!=='none') S.cd[o.spell]=5;
  if(o.spell==='ard'||o.spell==='fer') S.vpv-=1800; if(o.spell==='vig') S.pv=Math.min(S.max,S.pv+1200);
  S.me=o.end; S.vl=o.vl; for(const k in S.cd) S.cd[k]=Math.max(0,S.cd[k]-1);
}
// ---------- Calcul complet : pour les meilleurs coups, joue vraiment son tour puis ma meilleure réponse ----------
const PLAN={g:.9, coups:16, parSort:5, coup:700, mort:3000, doute:.5}; // doute : part de ses déplacements non prévue par arrivees()
function peutToucher(S, pm){ if(S.imm||!(S.flam||S.epee)) return null;
  for(const {c} of reach(S.vl,pm,S.me).values()){ const ax=Math.abs(c[0]-S.me[0]), ay=Math.abs(c[1]-S.me[1]); if(ax+ay===0||!losD(c,S.me)) continue;
    if(S.epee&&ax+ay<=2) return 'epee'; if(S.flam&&ax===ay) return 'flam'; } return null; }
function sonTour(S, a, arrivee){ // prudent : Vitesse est supposée couper ses gros sorts trop tard. Renvoie vrai s'il touche
  const h=peutToucher(S,S.vit?6:3), mal=S.mal||0, d=(h?1800:300)*(1+.5*mal); if(a.v) S.flam=S.epee=false;
  S.pv-=d; S.max-=d*.1; if(h){ S[h]=false; S.vpv=Math.min(15000,S.vpv+d/2); S.mal=mal+1; }
  S.vl=arrivee; S.imm=false; return !!h; }
const copie=S=>({...S,cd:{...S.cd}});
function valeur(S, o){
  if(o.kill) return WEIGHTS.kill; let v=o.imm+(o.risk===2?WEIGHTS.hard+o.hits*4:0); // le vrai coup est compté plus bas
  const A=copie(S); applyMove(A,o); A.imm=o.spell==='cou';
  const T=arrivees(A.vl,A.me,S.vit?6:3), n=T.all.length, e=n>T.top.length?PLAN.doute:0;
  const D=T.all.map(c=>({c,p:e/n+(T.top.includes(c)?(1-e)/T.top.length:0)}));
  for(const a of outlook(S.cy)) for(const {c,p} of D){ const N=copie(A); let x=sonTour(N,a,c)?-PLAN.coup:0;
    if(N.pv<=0) x-=PLAN.mort; else { N.cy=a.cy; Object.assign(N,ready(N,a)); N.vit=a.v; x+=PLAN.g*rapide(N)[0].score; }
    v+=a.p*p*x; }
  return v;
}
function solve(S){
  const L=rapide(S); if(!L.length||L[0].kill) return L;
  const pris=new Set(), par={}; for(const o of L){ const k=o.spell+o.clair; if((par[k]=(par[k]||0)+1)<=PLAN.parSort) pris.add(o); if(pris.size>=PLAN.coups) break; }
  for(const o of pris) o.score=valeur(S,o);
  const tri=(a,b)=>b.score-a.score; return [...[...pris].sort(tri),...L.filter(o=>!pris.has(o))];
}
