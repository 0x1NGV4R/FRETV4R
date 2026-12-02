const fs=require('node:fs'),vm=require('node:vm');
const bank=vm.runInNewContext(fs.readFileSync('recorded-bank.js','utf8')+'\nRECORDED_BANK');
for(const kind of ['guitar','bass']){const b=bank?.[kind];if(!b||Object.keys(b).length<5)throw Error('Missing recorded '+kind+' samples. Run node prepare-audio.js');for(const [n,arr] of Object.entries(b)){if(!Number.isInteger(+n)||+n<0||+n>127||!Array.isArray(arr)||!arr.length)throw Error('Invalid sample mapping');for(const a of arr){const w=Buffer.from(a,'base64');if(w.length<244||w.toString('ascii',0,4)!=='RIFF'||w.toString('ascii',8,12)!=='WAVE')throw Error('Invalid WAV');}}}
console.log('PASS recorded guitar and bass banks');
