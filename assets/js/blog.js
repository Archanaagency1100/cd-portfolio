'use strict';

(function(){
const POSTS_ENDPOINT='./data/posts.json';
const postList=document.getElementById('posts');
const indexView=document.getElementById('blog-index');
const detailView=document.getElementById('blog-detail');
const detailMount=document.getElementById('blog-detail-mount');
const filterButtons=Array.from(document.querySelectorAll('[data-blog-filter]'));
const resultLabel=document.getElementById('blog-result');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let posts=[];

function isPost(value){
 if(!value||typeof value!=='object')return false;
 return ['slug','title','date','category','excerpt','image','imageAlt','sourceUrl']
  .every(key=>typeof value[key]==='string'&&value[key].trim())&&
  Array.isArray(value.sections)&&value.sections.every(section=>
   section&&typeof section.heading==='string'&&section.heading.trim()&&
   Array.isArray(section.paragraphs)&&section.paragraphs.every(paragraph=>typeof paragraph==='string'&&paragraph.trim())
  );
}

function postUrl(post){
 if(post.sourceUrl)return new URL(new URL(post.sourceUrl).pathname.slice(1),document.baseURI).href;
 const url=new URL('blog.html',document.baseURI);
 url.searchParams.set('post',post.slug);
 return url.href;
}

function formattedDate(value){
 const date=new Date(value+'T00:00:00Z');
 if(Number.isNaN(date.getTime()))throw Error('Article date is invalid.');
 return new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);
}

function makeElement(tag,className,text){
 const element=document.createElement(tag);
 if(className)element.className=className;
 if(text)element.textContent=text;
 return element;
}

function makeShareIcon(){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('fill','none');
 svg.setAttribute('stroke','currentColor');
 svg.setAttribute('stroke-width','1.7');
 svg.setAttribute('stroke-linecap','round');
 svg.setAttribute('stroke-linejoin','round');
 svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d','M12 16V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7h14v-7');
 svg.append(path);
 return svg;
}

async function copyArticleUrl(url){
 if(navigator.clipboard?.writeText){
  await navigator.clipboard.writeText(url);
  return;
 }
 const input=makeElement('textarea');
 input.value=url;
 input.setAttribute('readonly','');
 input.style.position='fixed';
 input.style.opacity='0';
 document.body.append(input);
 input.select();
 const copied=document.execCommand('copy');
 input.remove();
 if(!copied)throw Error('Clipboard access is unavailable.');
}

async function sharePostLink(post,status){
 const url=postUrl(post);
 try{
  if(navigator.share){
   await navigator.share({title:post.title,text:post.excerpt,url});
   status.textContent='Shared.';
  }else{
   await copyArticleUrl(url);
   status.textContent='Link copied.';
  }
 }catch(error){
  if(error.name==='AbortError')return;
  try{
   await copyArticleUrl(url);
   status.textContent='Link copied.';
  }catch(copyError){
   console.error('Unable to share or copy this article link.',copyError);
   status.textContent='Could not copy the link. Open the article to share its address.';
  }
 }
}

function shareArticle(post,button){
 sharePostLink(post,button.closest('.blog-card').querySelector('.share-status'));
}

function makeCard(post,index){
 const article=makeElement('article','blog-card');
 article.dataset.category=post.category;
 article.style.setProperty('--card-order',String(index));
 const url=postUrl(post);
 const imageLink=makeElement('a','blog-card-image');
 imageLink.href=url;
 imageLink.setAttribute('aria-label','Read '+post.title);
 const image=makeElement('img');
 image.src=post.image;
 image.alt=post.imageAlt;
 image.loading=index===0?'eager':'lazy';
 if(index===0)image.fetchPriority='high';
 imageLink.append(image);

 const body=makeElement('div','blog-card-body');
 const meta=makeElement('div','blog-card-meta');
 meta.append(makeElement('span','blog-category',post.category));
 const date=makeElement('time','',formattedDate(post.date));
 date.dateTime=post.date;
 meta.append(date);
 const heading=makeElement('h2','blog-card-title');
 const titleLink=makeElement('a','',post.title);
 titleLink.href=url;
 heading.append(titleLink);
 const excerpt=makeElement('p','blog-card-excerpt',post.excerpt);
 body.append(meta,heading,excerpt);

 const actions=makeElement('div','blog-card-actions');
 const read=makeElement('a','blog-read','Read story');
 read.href=url;
 const arrow=makeElement('span','','→');
 arrow.setAttribute('aria-hidden','true');
 read.append(arrow);
 const share=makeElement('button','blog-share','Share');
 share.type='button';
 share.setAttribute('aria-label','Share '+post.title);
 share.append(makeShareIcon());
 share.addEventListener('click',()=>shareArticle(post,share));
 const status=makeElement('span','share-status');
 status.setAttribute('role','status');
 status.setAttribute('aria-live','polite');
 actions.append(read,share,status);
 article.append(imageLink,body,actions);
 return article;
}

function makeDetailShareButton(post){
 const button=makeElement('button','blog-share blog-detail-share','Share article');
 button.type='button';
 button.setAttribute('aria-label','Share '+post.title);
 button.append(makeShareIcon());
 const status=makeElement('span','share-status');
 status.setAttribute('role','status');
 status.setAttribute('aria-live','polite');
 const wrapper=makeElement('div','blog-detail-share-wrap');
 button.addEventListener('click',()=>sharePostLink(post,status));
 wrapper.append(button,status);
 return wrapper;
}

function renderDetail(post){
 indexView.hidden=true;
 detailView.hidden=false;
 document.body.classList.add('page-blog-detail');
 const header=makeElement('header','blog-detail-header');
 const back=makeElement('a','blog-back','← Journal');
 back.href='blog.html';
 const meta=makeElement('div','blog-card-meta');
 meta.append(makeElement('span','blog-category',post.category));
 const date=makeElement('time','',formattedDate(post.date));
 date.dateTime=post.date;
 meta.append(date);
 const title=makeElement('h1','blog-detail-title',post.title);
 title.id='blog-detail-title';
 const excerpt=makeElement('p','blog-detail-deck',post.excerpt);
 header.append(back,meta,title,excerpt,makeDetailShareButton(post));

 const figure=makeElement('figure','blog-detail-image');
 const image=makeElement('img');
 image.src=post.image;
 image.alt=post.imageAlt;
 image.fetchPriority='high';
 figure.append(image);

 const content=makeElement('div','blog-story-content');
 post.sections.forEach(section=>{
  const block=makeElement('section','blog-story-section');
  block.append(makeElement('h2','',section.heading));
  section.paragraphs.forEach(text=>block.append(makeElement('p','',text)));
  content.append(block);
 });
 const end=makeElement('footer','blog-detail-end');
 end.append(makeElement('span','','End of story'));
 const journalLink=makeElement('a','blog-back','Back to all stories');
 journalLink.href='blog.html#stories';
 end.append(journalLink);
 detailMount.replaceChildren(header,figure,content,end);
 document.title=post.title+' | Blog | Charanjeet Dhiman';
 const description=document.querySelector('meta[name="description"]');
 if(description)description.content=post.excerpt;
 const ogTitle=document.querySelector('meta[property="og:title"]');
 if(ogTitle)ogTitle.content=post.title+' | Blog | Charanjeet Dhiman';
 const ogDescription=document.querySelector('meta[property="og:description"]');
 if(ogDescription)ogDescription.content=post.excerpt;
 const ogImage=document.querySelector('meta[property="og:image"]');
 if(ogImage)ogImage.content=new URL(post.image,document.baseURI).href;
 if(!reducedMotion){
  [header,figure,...content.children,end].forEach((element,index)=>{
   element.animate([
    {opacity:0,transform:'translateY(24px)',filter:'blur(4px)'},
    {opacity:1,transform:'translateY(0)',filter:'blur(0)'}
   ],{duration:720,delay:Math.min(index,4)*90,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
  });
 }
}

function animateCards(cards){
 if(reducedMotion||!('IntersectionObserver' in window)){
  cards.forEach(card=>card.classList.add('is-entered'));
  return;
 }
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(!entry.isIntersecting)return;
   const card=entry.target;
   observer.unobserve(card);
   card.classList.add('is-entered');
   card.animate([
    {opacity:0,transform:'translateY(28px) scale(.975)',filter:'blur(5px)'},
    {opacity:1,transform:'translateY(0) scale(1)',filter:'blur(0)'}
   ],{duration:760,delay:(Number(card.style.getPropertyValue('--card-order'))%3)*85,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
  });
 },{rootMargin:'0px 0px -5% 0px',threshold:.08});
 cards.forEach(card=>observer.observe(card));
}

function filterPosts(category){
 let shown=0;
 const visibleCards=[];
 Array.from(postList.children).forEach(card=>{
  const visible=category==='all'||card.dataset.category===category;
  card.hidden=!visible;
  if(visible){shown++;visibleCards.push(card)}
 });
 filterButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.blogFilter===category)));
 resultLabel.textContent=shown+' '+(shown===1?'story':'stories');
 animateCards(visibleCards.filter(card=>!card.classList.contains('is-entered')));
}

function showError(error){
 console.error('Unable to load blog posts.',error);
 const message=makeElement('p','blog-state','The journal could not load right now.');
 const retry=makeElement('button','blog-retry','Try again');
 retry.type='button';
 retry.addEventListener('click',loadPosts,{once:true});
 message.append(' ',retry);
 postList.replaceChildren(message);
 postList.setAttribute('aria-busy','false');
 resultLabel.textContent='';
}

async function loadPosts(){
 postList.setAttribute('aria-busy','true');
 try{
  const response=await fetch(POSTS_ENDPOINT,{headers:{Accept:'application/json'}});
  if(!response.ok)throw Error('Blog feed returned HTTP '+response.status+'.');
  const data=await response.json();
  if(!Array.isArray(data)||!data.every(isPost))throw Error('Blog feed does not match the expected post schema.');
  posts=data;
  const requestedSlug=new URLSearchParams(location.search).get('post');
  if(requestedSlug){
   const post=posts.find(item=>item.slug===requestedSlug);
   if(!post)throw Error('The requested article does not exist in the blog feed.');
   renderDetail(post);
   postList.setAttribute('aria-busy','false');
   return;
  }
  const fragment=document.createDocumentFragment();
  posts.forEach((post,index)=>fragment.append(makeCard(post,index)));
  if(!posts.length)throw Error('Blog feed contains no published posts.');
  postList.replaceChildren(fragment);
  postList.setAttribute('aria-busy','false');
  filterPosts('all');
 }catch(error){
  showError(error);
 }
}

filterButtons.forEach(button=>button.addEventListener('click',()=>{
 filterPosts(button.dataset.blogFilter);
}));

if(document.body.dataset.article){
 const article=JSON.parse(document.querySelector('#article-schema').textContent);
 document.querySelector('.blog-detail-header').append(makeDetailShareButton({
  title:article.headline,excerpt:article.description,sourceUrl:article.url
 }));
}else{
 loadPosts();
}
})();
