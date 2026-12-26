// Local-only preview: Node built-ins, no outbound requests, no dependencies.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2'};
http.createServer((request,response)=>{
  let name;
  try { name=decodeURIComponent(new URL(request.url,'http://127.0.0.1').pathname); }
  catch { response.writeHead(400).end(); return; }
  const file=path.resolve(root,'.'+(name==='/'?'/mosby-study.html':name));
  if(!file.startsWith(root+path.sep)){response.writeHead(403).end();return;}
  fs.readFile(file,(error,data)=>{
    if(error){response.writeHead(404).end('Not found');return;}
    response.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
    response.end(data);
  });
}).listen(4192,'127.0.0.1',()=>process.stdout.write('Preview: http://127.0.0.1:4192/mosby-study.html\n'));
