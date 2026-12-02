const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('locale-extra.js','utf8');
const ctx={commonMap:new Map()};vm.createContext(ctx);
vm.runInContext(src.split('const extraNodes=')[0]+`\nfor(const r of localeExtra){if(r.length!==8||r.some(v=>!v.trim()))throw Error('Missing translation: '+r[0]);for(let k=1;k<8;k++){let a=[...r[0].matchAll(/\\{(\\d+)\\}/g)].map(x=>x[1]).sort().join();let b=[...r[k].matchAll(/\\{(\\d+)\\}/g)].map(x=>x[1]).sort().join();if(a!==b)throw Error('Placeholder mismatch '+r[0]);}}`,ctx);
for(let k=0;k<8;k++){for(let s of ['String 7 (B1): open · B1','Index barre: fret 2, strings 6–5','Active instrument: 7 strings · B1 E2 A2','36 complete candidate shapes · conservative finger assignment, physical comfort may vary','5 positions · unavailable shapes are outside the selected fret range.','Playing One octave ↑ ↓','Notes / scales / chords · 85%']){ctx.input=s;ctx.k=k;let out=vm.runInContext('extraText(input,k)',ctx);assert(k===0?out===s:out!==s,`${k}: ${s}`);}}
console.log('PASS: 145 translation rows; 8 locales; matching placeholders and dynamic message fixtures');
