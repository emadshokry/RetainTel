// Host the same application and model using standard Request/Response APIs.
function json(body,status=200){
  return Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
}
export default {
 async fetch(req){
  const path=new URL(req.url).pathname;
  if(req.method==='GET'||req.method==='HEAD'){
   if(path==='/api/health')return json({model:'Random Forest',trees:forest.trees.length,threshold:forest.threshold});
   if(path==='/api/fields')return json({fields,threshold:forest.threshold});
   const file=assets[path];
   if(!file)return new Response('Not found',{status:404});
   const [type,source]=file;
   const body=type==='font/woff2'?Uint8Array.from(atob(source),c=>c.charCodeAt(0)):source;
   return new Response(req.method==='HEAD'?null:body,{headers:{
    'Content-Type':type,'X-Content-Type-Options':'nosniff',
    'Cache-Control':'no-cache','Referrer-Policy':'no-referrer'
   }});
  }
  if(req.method!=='POST'||!['/api/predict','/api/score-list'].includes(path))return json({error:'Unknown endpoint.'},404);
  const single=path==='/api/predict';
  if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Expected JSON.'},400);
  if(Number(req.headers.get('Content-Length'))>1000000)return json({error:'Request exceeds 1 MB.'},413);
  let data;
  try{
   const bytes=await req.arrayBuffer();
   if(bytes.byteLength>1000000)return json({error:'Request exceeds 1 MB.'},413);
   data=JSON.parse(new TextDecoder().decode(bytes));
  }catch{return json({error:'Invalid JSON.'},400)}
  const rows=single?[data]:data;
  if(!Array.isArray(rows)||!rows.length||rows.length>1000)return json({error:'Submit between 1 and 1,000 customers.'},400);
  const results=[];
  for(const row of rows){
   try{results.push(predict(forest,fields,row,single))}
   catch(e){return json({error:'Record '+(results.length+1)+': '+e.message},400)}
  }
  return json(single?results[0]:results);
 }
};
