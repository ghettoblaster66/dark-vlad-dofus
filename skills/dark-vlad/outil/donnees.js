// Dossier des données du combat, commun à tour.js et serveur.js (hors du dépôt).
const os=require('os'),path=require('path'),fs=require('fs');
const D=process.env.DARK_VLAD_DATA||path.join(os.homedir(),'.dark-vlad');
fs.mkdirSync(D,{recursive:true});
module.exports={D,etat:path.join(D,'etat.json'),journal:path.join(D,'journal.txt'),ecran:path.join(D,'ecran.json')};
