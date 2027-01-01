const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(__dirname);
require('./build-seo.cjs');
const root='https://charanjeet.com/';
const local=url=>decodeURIComponent(url.pathname.slice(1))+(url.pathname.endsWith('/')?'index.html':'');
const paths=['.htaccess','404.html','robots.txt','sitemap.xml','data/posts.json'];
for(const folder of ['assets','photo-archive/web']){
 for(const item of fs.readdirSync(folder,{recursive:true})){
  const f=folder+'/'+item.replaceAll('\\','/');
  if(fs.statSync(f).isFile()&&(folder==='assets'?!f.endsWith('.png'):f.endsWith('.webp')))paths.push(f);
 }
}
const read=f=>fs.readFileSync(f,'utf8');
for(const [,address] of read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)){
 const file=local(new URL(address));
 assert(read(file).includes('rel="canonical" href="'+address+'"'),file);
 paths.push(file);
}
for(const file of paths.filter(f=>f.endsWith('.html'))){
 const html=read(file);
 for(const [,ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=new URL(ref,root);
  if(url.origin!==new URL(root).origin)continue;
  assert(paths.includes(local(url)),file+' missing '+ref);
 }
 for(const [,schema] of html.matchAll(/type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(schema);
}
const zip='charanjeet-com-upload.zip';
const tar=process.platform==='win32'?'tar.exe':'bsdtar';
cp.execFileSync(tar,['-a','-cf',zip,...paths]);
const entries=cp.execFileSync(tar,['-tf',zip],{encoding:'utf8'}).trim().split(/\r?\n/);
assert.deepEqual(entries.sort(),paths.sort());
console.log(zip,entries.length,'files checked');
