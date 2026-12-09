const{Engine,Bodies,Body,Composite,Events}=Matter;
const W=960,H=540,GY=480,SX=150,SY=390;
const cv=document.getElementById('cv'),c=cv.getContext('2d'),ui=document.getElementById('ui'),wr=document.getElementById('w'),hud=document.getElementById('hud');
const WD=[['Green Hills',['#7ec8ff','#d8f1ff'],'#5cb85c',['w']],['Desert Kingdom',['#ffcf7a','#fff1c9'],'#e0b25a',['w','s']],['Frozen Mountain',['#9fd4ff','#eaf7ff'],'#e8f6ff',['i','w']],['Jungle Adventure',['#6cc58a','#c8f0c0'],'#2f8f4e',['w','s']],['Volcano Island',['#d9694a','#ffb978'],'#5a3b36',['s','m']],['Sky Kingdom',['#5aa9ff','#e2f2ff'],'#bfe4ff',['w','g']],['Dark Forest',['#2a2f4a','#4a5578'],'#2b3d2b',['s','m','w']],['Crystal World',['#8f6bd6','#e0c8ff'],'#7a56b8',['g','s']],['Benteng Glub',['#555a66','#8a8f9c'],'#3d3d46',['m','s']],['Final Kingdom',['#38122e','#a43a5f'],'#2a1a26',['m','s','g']]];
const BOSS=['Komandan Mini Glub','Kepala Glub Gurun','Glub Baju Es','Glub Raksasa Rimba','Raja Glub Lava','Jenderal Glub Langit','Glub Bayangan','Glub Baju Kristal','Glub Benteng Raksasa','RAJA GLUB'];
const MT={w:{hp:30,d:.002,c:'#c68642',pt:500},s:{hp:70,d:.004,c:'#8d8d95',pt:800},i:{hp:20,d:.0012,c:'#a8e1ff',pt:600,f:.02},g:{hp:12,d:.001,c:'#cdeeff',pt:400},m:{hp:150,d:.006,c:'#6b7a8f',pt:1000},t:{hp:10,d:.002,c:'#d32f2f',pt:300}};
const BC={r:'#e53935',b:'#2a7de1',k:'#2b2b2b',y:'#f5c518',w:'#f2f2f2',o:'#ff8f1f',i:'#7fd8ff',f:'#ff4d2d'};
const BS={r:{n:'Bobo',u:1,p:0,d:'Burung biasa, tanpa kekuatan'},b:{n:'Blitz',u:3,p:40,d:'Tap: petir menyambar dari langit'},y:{n:'Cika',u:11,p:60,d:'Tap: hantam lurus ke bawah'},k:{n:'Dentum',u:21,p:80,d:'Tap: bom beruntun 3x'},w:{n:'Mila',u:31,p:120,d:'Tap: hujan 4 biji peledak'},o:{n:'Titan',u:41,p:150,d:'Tap: hantam gempa'},i:{n:'Frost',u:51,p:200,d:'Tap: bekukan area'},f:{n:'Phoenix',u:61,p:300,d:'Tap: terbang menyala, jejak api'}};
const BN=Object.fromEntries(Object.entries(BS).map(([k,v])=>[k,v.n+' ('+v.d+')']));
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const ACH=[['first','Glub Pertama','Kalahkan 1 glub'],['p50','Pembasmi','Kalahkan 50 glub'],['s3','Sempurna','Raih 3 bintang'],['b1','Raja Pertama','Kalahkan bos level 10'],['tnt','Ledakan!','Ledakkan blok TNT'],['rich','Juragan','Punya 500 koin'],['all','Penyelamat Birdland','Tamatkan level 100']];
