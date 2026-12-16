// Generate a standalone demo with the same exported model and local assets.
import {readFileSync,writeFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8').replace(/^\uFEFF/,'');
const asset=p=>read('app/static/'+p);
const uri=(p,type)=>'data:'+type+';base64,'+readFileSync('app/static/'+p).toString('base64');
const local = [
 read('app/inference.mjs').replace('export function','function'),
 'const localForest='+read('models/portable/forest.json')+';',
 'const schemaFields='+read('app/fields.json')+';',
 'async function api(path,body){',
 "if(path==='/api/fields')return {fields:schemaFields,threshold:localForest.threshold};",
 "if(path==='/static/demo.json')return "+asset('demo.json').trim()+';',
 "if(path==='/api/predict')return predict(localForest,schemaFields,body,true);",
 "if(path==='/api/score-list')return body.map(x=>predict(localForest,schemaFields,x));",
 "throw Error('Unknown request');}",
].join('\n');
const js=asset('dashboard.js').replace(/async function api[\s\S]*?(?=function toast)/,()=>local+'\n');
const html=asset('index.html').replace(/<link rel="preload".*>/,'')
 .replace(/<link rel="stylesheet".*>/,()=>'<style>'+asset('style.css')+'</style>')
 .replace(/<script type="module".*?<\/script>/,()=>'<script type="module">'+js+'</script>')
 .replaceAll('/static/inter.woff2',uri('inter.woff2','font/woff2'))
 .replaceAll('/static/logo.svg',uri('logo.svg','image/svg+xml'))
 .replaceAll('/static/sample.csv',uri('sample.csv','text/csv'))
 .replaceAll('download>', 'download="sample.csv">').replaceAll('download href=', 'download="sample.csv" href=')
 .replace('</head>',()=> '<!-- '+asset('OFL.txt').replaceAll('--','- -')+' -->\n</head>');
writeFileSync(process.argv[2]||'models/portable/RetainTel.html',html);
