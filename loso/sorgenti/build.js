// uso: node loso/sorgenti/build.js  -> ricrea loso/index.html
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
fs.writeFileSync(__dirname+'/../index.html',r('src.html').replace('/*QR*/',()=>r('qrcode.js')).replace('/*BANCA*/',()=>r('domande.js')));
