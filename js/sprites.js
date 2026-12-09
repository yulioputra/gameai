/* Sprite karakter dari assets/characters. Bila gambar gagal dimuat, game otomatis memakai gambar vektor bawaan. */
const IMG={};
const BSP={r:'orig_bobo',b:'orig_blitz',y:'orig_cika',k:'orig_dentum',w:'orig_mila',o:'orig_titan',i:'orig_frost',f:'orig_phoenix'};
const PGS=[['01_blob','02_cyclops','01_blob','03_horned','02_cyclops'],['03_horned','04_spiky','05_helmet','02_cyclops','04_spiky'],['05_helmet','04_spiky','06_masked','05_helmet','03_horned'],['06_masked','05_helmet','07_armor','06_masked','07_armor']];
const BT=Object.fromEntries(Object.entries(BC).map(([k,v])=>[v,k]));
function ld(k,p){const i=new Image();i.src='assets/characters/'+p+'.png';IMG[k]=i}
for(const t in BSP)ld('b'+t,'birds/birds_'+BSP[t]);
new Set([...PGS.flat(),'07_armor','08_tnt','09_strong','10_boss','11_king']).forEach(n=>ld('p'+n,'monsters/monster_'+n));
function pigKey(b){if(mode!='game')return '11_king';const w=((lv-1)/10|0)%10;if(b.r>20)return w<5?'09_strong':w<9?'10_boss':'11_king';return PGS[[0,0,1,1,2,2,2,3,3,3][w]][(b.id||0)%5]}
const ok=im=>im&&im.complete&&im.naturalWidth;
