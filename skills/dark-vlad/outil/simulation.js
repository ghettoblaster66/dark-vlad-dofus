// Combats simulés. Usage : node simulation.js [nombre] [monde] [premier combat] [part d'erreurs]
//   reel : Dark Vlad arrive 15 fois sur 100 sur une autre case aussi proche que celle prévue
//   pire : en plus, Vitesse coupe ses gros sorts trop tard et les blocs d'herbe ne cachent pas
//   sansclair : reel, sans Clairvoyance ; immobile : Dark Vlad ne bouge jamais
//   erreurs : reel, avec des tours ratés ; hasard : reel, avec des coups au hasard (part 0.05 = 1 sur 20, par défaut)
const fs=require('fs'),os=require('os'),{Worker,isMainThread,workerData,parentPort}=require('worker_threads');
const E=new Function(fs.readFileSync(__dirname+'/engine.js','utf8')+';return {solve,reach,arrivees,applyMove,los,losD,CYC,newCyc,observe,ready}')();
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
function fight(seed,monde,part){
  const r=rng(seed*7919+1),q=rng(seed*104729+7);for(let i=0;i<5;i++){r();q();}
  const S={me:[0,0],vl:[9,1],pv:10000,max:10000,vpv:15000,mal:0,cd:{ard:0,fer:0,viv:0,vig:0,cou:0},clair:monde!=='sansclair',flam:false,epee:false,vit:false,cy:E.newCyc()};
  const pire=monde==='pire',voit=pire?E.losD:E.los;let imm=false,hits=0,ms=0,faux=0,g=0,risk=2;
  for(let t=1;t<=60;t++){
    const o=(t-1)%3;let due=false;if(o===0){due=t>1&&E.CYC[g].v===3;g=[0,1,2,2,3,4][Math.floor(r()*6)];}
    const a={d:E.CYC[g].d===o,c:E.CYC[g].c===o,v:due||E.CYC[g].v===o},pm=monde==='immobile'?0:S.vit?6:3;
    if(a.v&&!pire)S.flam=S.epee=false;
    let sort=null;if(!imm&&(S.flam||S.epee))for(const {c} of E.reach(S.vl,pm,S.me).values()){const x=Math.abs(c[0]-S.me[0]),y=Math.abs(c[1]-S.me[1]);if(x+y===0||!voit(c,S.me))continue;if(S.epee&&x+y<=2){sort='epee';break;}if(S.flam&&x===y){sort='flam';break;}}
    if(sort||t>1){const d=(sort?1800:300)*(1+.5*S.mal);S.pv-=d;S.max-=d*.1;if(sort){S[sort]=false;S.vpv=Math.min(15000,S.vpv+d/2);S.mal++;hits++;if(risk===0)faux++;}}
    if(a.v)S.flam=S.epee=false;
    const T=E.arrivees(S.vl,S.me,pm),L=q()<.15?T.all:T.top;S.vl=L[Math.floor(q()*L.length)];imm=false;
    if(S.pv<=0)return{win:0,t,hits,ms,faux};
    S.cy=E.observe(S.cy,a).cy;Object.assign(S,E.ready(S,a));S.vit=a.v;
    if(monde==='erreurs'&&q()<part){for(const k in S.cd)S.cd[k]=Math.max(0,S.cd[k]-1);risk=2;continue;}
    const t0=performance.now(),L2=E.solve(S),m=monde==='hasard'&&q()<part?L2[Math.floor(q()*L2.length)]:L2[0];ms=Math.max(ms,performance.now()-t0);risk=m.risk;imm=m.spell==='cou';E.applyMove(S,m);
    if(S.vpv<=0)return{win:1,t,hits,ms,faux};}
  return{win:0,t:60,hits,ms,faux};}
if(!isMainThread)for(const i of workerData.ids)parentPort.postMessage(fight(i,workerData.monde,workerData.part));
else{
  const N=+process.argv[2]||100,monde=process.argv[3]||'reel',de=+process.argv[4]||0,part=+process.argv[5]||.05,nb=Math.min(N,Math.max(1,+process.env.W||os.cpus().length-2)),R=[];
  if(!['reel','pire','sansclair','immobile','erreurs','hasard'].includes(monde)){console.log('mondes : reel, pire, sansclair, immobile, erreurs, hasard');process.exit(1);}
  for(let w=0;w<nb;w++){const ids=[];for(let i=w;i<N;i+=nb)ids.push(de+i);
    new Worker(__filename,{workerData:{ids,monde,part}}).on('message',x=>{R.push(x);if(R.length===N){const m=k=>R.reduce((s,x)=>s+x[k],0)/N,p=m('win');
      console.log(`${monde}${['erreurs','hasard'].includes(monde)?' '+part:''} : ${N} combats, victoires ${(100*p).toFixed(1)} % (±${(196*Math.sqrt(p*(1-p)/N)).toFixed(1)}), fin au tour ${m('t').toFixed(1)}, gros coups reçus ${m('hits').toFixed(2)} par combat, dont ${R.reduce((s,x)=>s+x.faux,0)} alors que l'outil disait « sûr », calcul le plus long ${Math.max(...R.map(x=>x.ms)).toFixed(0)} ms`);
      for(const h of [...new Set(R.map(x=>x.hits))].sort()){const G=R.filter(x=>x.hits===h);console.log(`  ${h} gros coup(s) : ${(100*G.length/N).toFixed(1)} % des combats, ${(100*G.reduce((s,x)=>s+x.win,0)/G.length).toFixed(0)} % gagnés`);}}});}
}
