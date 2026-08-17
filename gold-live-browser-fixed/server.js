const http=require("http"),fs=require("fs"),path=require("path");
const PORT=process.env.PORT||3000, PUBLIC=path.join(__dirname,"public");
http.createServer((req,res)=>{
  const file=path.join(PUBLIC,req.url==="/"?"index.html":req.url.split("?")[0]);
  if(!file.startsWith(PUBLIC)) return res.writeHead(403).end("Forbidden");
  fs.readFile(file,(e,d)=>{
    if(e)return res.writeHead(404).end("Not found");
    const ext=path.extname(file), type={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript; charset=utf-8"}[ext]||"application/octet-stream";
    res.writeHead(200,{"Content-Type":type});res.end(d);
  });
}).listen(PORT,()=>console.log("Gold Live on "+PORT));
