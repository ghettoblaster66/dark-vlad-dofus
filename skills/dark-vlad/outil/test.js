// Redonne à l'outil les lectures d'écran du combat gagné et compare chaque consigne à celles de test/consignes.txt.
// Le combat a été gagné avec un calcul plus ancien : les consignes diffèrent donc de journal-victoire.txt.
// Usage : node test.js ; après un changement voulu du calcul : node test.js maj, puis relire les différences.
const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');
const lines=f=>fs.readFileSync(path.join(__dirname,f),'utf8').split(/\r?\n/).filter(l=>/^(t=|T\d)/.test(l));
const IN=lines('test/victoire-entrees.txt'),MAJ=process.argv[2]==='maj',REF=path.join(__dirname,'test/consignes.txt'),OUT=fs.existsSync(REF)?lines('test/consignes.txt'):[],coup=l=>l.split(' -> ')[1].split(' | ')[0];
let bad=MAJ||IN.length===OUT.length&&IN.length?0:1;
function run(nom,calib,f,noClair){
  const D=fs.mkdtempSync(path.join(os.tmpdir(),'dark-vlad-')),go=(...a)=>spawnSync(process.execPath,[path.join(__dirname,'tour.js'),...a],{env:{...process.env,DARK_VLAD_DATA:D},encoding:'utf8'});
  let ko=0;if(calib){const r=go('calib',...calib);if(r.status)ko++,console.log(r.stdout,r.stderr);}
  go('new');
  IN.forEach((l,i)=>{const a=l.split(' ').filter(x=>!(noClair&&x.startsWith('clair='))).map(x=>/^(moi|vlad)=/.test(x)?x.replace(/=(.*)/,(_,p)=>'='+f(p.split(',').map(Number)).join(',')):x),r=go(...a);
    if(MAJ&&!r.status){if(!noClair)OUT[i]=r.stdout.trim();}
    if(r.status||!OUT[i]||!r.stdout.includes(' -> ')||coup(r.stdout)!==coup(OUT[i])){ko++;console.log(`${nom}, ligne ${i+1}\n  attendu ${OUT[i]&&coup(OUT[i])}\n  obtenu  ${r.stdout.trim()} ${r.stderr}`);}});
  fs.rmSync(D,{recursive:true,force:true});console.log(`${nom} : ${IN.length-ko}/${IN.length} consignes identiques`);bad+=ko;
}
run('Repère par défaut',null,p=>p,false);
const z=([x,y])=>[Math.round(x*1.28+60),Math.round(y*1.28-25)]; // autre taille de fenêtre
run('Écran calibré, Clairvoyance retenue par l’outil',[[697,340],[969,511.5]].map((p,i)=>z(p).join(',')+'@'+['0,0','9,1'][i]),z,true);
if(MAJ&&!bad)fs.writeFileSync(REF,OUT.join('\n')+'\n');
process.exit(bad?1:0);
