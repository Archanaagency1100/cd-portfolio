'use strict';
// Change this value to the public endpoint when the CMS feed is approved.
const BLOG_ENDPOINT = './data/posts.json';
(async function loadPosts(){
 const list=document.getElementById('posts');
 const plain=value=>{
  if(typeof value==='string')return value;
  if(!value?.rendered)return '';
  const template=document.createElement('template');
  template.innerHTML=value.rendered;
  return template.content.textContent.trim();
 };
 try{
  const result=await fetch(BLOG_ENDPOINT,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(10000)});
  if(!result.ok)throw Error('Posts unavailable');
  const data=await result.json(),posts=Array.isArray(data)?data:data.posts;
  if(!Array.isArray(posts))throw Error('Invalid format');
  const fragment=document.createDocumentFragment();
  for(const post of posts){
   if(!post||post.status&&!['publish','published'].includes(post.status))continue;
   const name=plain(post.title);
   if(!name||!(post.link||post.url))continue;
   let link;
   try{link=new URL(post.link||post.url,document.baseURI)}catch{continue}
   if(!['http:','https:'].includes(link.protocol))continue;
   const article=document.createElement('article');
   const date=new Date(post.date);
   if(post.date&&!isNaN(date)){
    const time=document.createElement('time');time.dateTime=date.toISOString();
    time.textContent=date.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
    article.append(time);
   }
   const h=document.createElement('h3'),a=document.createElement('a');
   a.href=link.href;a.textContent=name;h.append(a);article.append(h);
   if(post.excerpt){const p=document.createElement('p');p.textContent=plain(post.excerpt);article.append(p)}
   fragment.append(article);
  }
  if(fragment.childElementCount)list.replaceChildren(fragment);
 }catch{
  list.innerHTML='<p>Articles are temporarily unavailable.</p><button class="line-link">Try again</button>';
  list.querySelector('button').onclick=loadPosts;
 }
})();
