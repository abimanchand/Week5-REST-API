// Read-only MongoDB viewer, separate from the Express routes.
const mongoose = require('mongoose');
const http = require('node:http');
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
mongoose.connect('mongodb://127.0.0.1:27017/AbhimanWeek5DB').then(()=>{
 const db = mongoose.connection.db;
 http.createServer(async (req,res)=>{
  const rows = await db.collection('personCollection').find().sort({name:1}).toArray();
  const keys = ['_id','name','age','gender','salary'];
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end(`<style>body{margin:0;font:18px system-ui;color:#132f45}main{padding:18px;background:#eef6f4}table{margin-top:10px;width:100%;font:17px monospace;text-align:left}th,td{background:white;padding:8px}</style><main><b>MongoDB · ${db.databaseName}.personCollection</b> &nbsp; / &nbsp; ${rows.length} documents<table><tr>${keys.map(k=>'<th>'+k+'</th>').join('')}</tr>${rows.map(row=>'<tr>'+keys.map(k=>'<td>'+escape(row[k])+'</td>').join('')+'</tr>').join('')}</table></main>`);
 }).listen(5051,'127.0.0.1',()=>console.log('http://127.0.0.1:5051'));
});
