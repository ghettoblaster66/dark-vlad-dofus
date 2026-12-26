const f=require('fs'),d=__dirname+'/';f.writeFileSync(d+'index.html',f.readFileSync(d+'page.src.html','utf8').replace('/*ENGINE*/',()=>f.readFileSync(d+'engine.js','utf8')));
