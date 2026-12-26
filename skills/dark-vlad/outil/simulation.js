const fs=require('fs');const src=fs.readFileSync(__dirname+'/engine.js','utf8');
const E=new Function(src+';return {solve,reach,approach,applyMove,los,WEIGHTS,CYC,newCyc,observe,ready,outlook,FLOOR}')();
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function fight(seed,W){const r=rng(seed*7919+1);for(let i=0;i<5;i++)r();
 const S={me:[0,0],vl:[9,1],pv:10000,max:10000,vpv:15000,cd:{ard:0,fer:0,viv:0,vig:0,cou:0},clair:true,flam:false,epee:false,vit:false,cy:newCy()};
 let mal=0,hits=0,ms=0,bad=0,g=0,due=false,risk=2;
 for(let t=1;t<=60;t++){const o=(t-1)%3;let v=false;if(o===0){due=t>1&&E.CYC[g].v===3;g=[0,1,2,2,3,4][Math.floor(r()*6)];v=due;}
  const a={d:E.CYC[g].d===o,c:E.CYC[g].c===o,v:v||E.CYC[g].v===o}, pm=S.vit?6:3; if(a.v){S.flam=S.epee=false;}
  let cast=null; if(!S.imm&&(S.flam||S.epee))for(const {c} of E.reach(S.vl,pm,S.me).values()){const ax=Math.abs(c[0]-S.me[0]),ay=Math.abs(c[1]-S.me[1]);if(!E.los(c,S.me)||ax+ay===0)continue;
   if(S.epee&&ax+ay<=2||S.flam&&ax===ay){cast=S.epee?'epee':'flam';S.vl=c;break;}}
  if(cast){S[cast]=false;hits++;if(risk===0)bad++;const d=1800*(1+.5*mal);S.pv-=d;S.max-=d*.1;S.vpv=Math.min(15000,S.vpv+d/2);mal++;}
  else{S.vl=E.approach(S.vl,S.me,pm);if(t>1){const d=300*(1+.5*mal);S.pv-=d;S.max-=d*.1;}}
  S.imm=false;if(S.pv<=0)return{win:0,t,hits,ms,bad};
  const ob=E.observe(S.cy,a);if(!ob)throw Error('cycle');S.cy=ob.cy;Object.assign(S,E.ready(S,a));S.vit=a.v;
  const t0=performance.now(),q=E.solve(S,W)[0];ms=Math.max(ms,performance.now()-t0);risk=q.risk;E.applyMove(S,q);S.imm=q.spell==='cou';if(S.vpv<=0)return{win:1,t,hits,ms,bad,pv:S.pv};}
 return{win:0,t:60,hits,ms,bad};}
const newCy=E.newCyc;
const N=+process.argv[2],off=+process.argv[3]||0;const R=[];for(let i=0;i<N;i++)R.push(fight(i+off,E.WEIGHTS));const a=k=>(R.reduce((s,x)=>s+(x[k]||0),0)/N).toFixed(2);
console.log('victoires',a('win'),'tours',a('t'),'coups',a('hits'),'faux surs',a('bad'),'msMax',Math.max(...R.map(x=>x.ms)).toFixed(0));