// Run from the repository root, after python app/export.py.
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {join} from "node:path";
const target=process.argv[2]||'models/portable';
mkdirSync(target,{recursive:true});
const read=path=>readFileSync(path,'utf8').replace(/^\uFEFF/,'');
const types={'index.html':'text/html; charset=utf-8','dashboard.js':'application/javascript; charset=utf-8','style.css':'text/css; charset=utf-8','logo.svg':'image/svg+xml','inter.woff2':'font/woff2','demo.json':'application/json','sample.csv':'text/csv; charset=utf-8','OFL.txt':'text/plain; charset=utf-8'};
const files={};
for(const [name,type] of Object.entries(types)){
 const path='app/static/'+name;
 files[name==='index.html'?'/':'/static/'+name]=[type,name==='inter.woff2'?readFileSync(path).toString('base64'):read(path)];
}
const source=[
 'const assets='+JSON.stringify(files)+';',
 'const fields='+read('app/fields.json')+';',
 'const forest=JSON.parse('+JSON.stringify(read('models/portable/forest.json'))+');',
 read('app/inference.mjs').replace('export function','function'),read('app/worker.mjs')
].join('\n');
writeFileSync(join(target,'index.js'),source);
console.log('Built server module:',source.length,'characters');
