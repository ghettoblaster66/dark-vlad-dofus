// Sert la page d'aide en local et lui transmet l'état écrit par tour.js. Port : variable PORT, sinon 8347.
const http=require('http'),fs=require('fs'),path=require('path'),{etat}=require('./donnees.js'),P=+process.env.PORT||8347;
http.createServer((q,r)=>{const u=q.url.split('?')[0];
  if(u==='/live.json'){r.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});return fs.readFile(etat,(e,b)=>r.end(e?'null':b));}
  if(u!=='/'){r.writeHead(404);return r.end();}
  r.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});fs.createReadStream(path.join(__dirname,'index.html')).pipe(r);
}).on('error',e=>{console.error(e.code==='EADDRINUSE'?`Le port ${P} est déjà pris : le serveur tourne peut-être déjà. Sinon, relance avec une autre valeur de PORT.`:e.message);process.exit(1);})
.listen(P,'127.0.0.1',()=>console.log('http://localhost:'+P));
