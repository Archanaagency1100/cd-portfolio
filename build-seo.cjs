const fs=require('node:fs');
const root='https://charanjeet.com/';
const posts=require('./data/posts.json');
const read=f=>fs.readFileSync(f,'utf8');
const write=(f,s)=>fs.writeFileSync(f,s);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pages={'index.html':'director','know-me/index.html':'president','work.html':'steel','achievements.html':'president','impact.html':'teaching','blog.html':'filmmaker','contact.html':'studio'};
const urls=[];
function metadata(html,url,img,post){
 const title=post?esc(post.title)+' | Charanjeet Dhiman':html.match(/<title>(.*?)<\/title>/)[1];
 const desc=post?esc(post.excerpt):html.match(/<meta name="description"\s+content="([^"]*)"/)[1];
 const tags=[
 '<link rel="canonical" href="'+url+'">',
 '<meta property="og:url" content="'+url+'">',
 '<meta property="og:type" content="'+(post?'article':'website')+'">',
 '<meta property="og:site_name" content="Charanjeet Dhiman">',
 '<meta property="og:title" content="'+title+'">',
 '<meta property="og:description" content="'+desc+'">',
 '<meta property="og:image" content="'+root+img+'">',
 '<meta name="twitter:card" content="summary_large_image">'
 ];
 if(post){
 const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,url,mainEntityOfPage:url,description:post.excerpt,datePublished:post.date,image:root+img,author:{'@type':'Person',name:'Charanjeet Dhiman',url:root+'know-me/'}};
 tags.push('<script id="article-schema" type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>');
 }
 return html.replace(/<title>.*?<\/title>/,()=>'<title>'+title+'</title>')
 .replace(/<meta name="description"[^>]*>/,()=>'<meta name="description" content="'+desc+'">')
 .replace(/<link rel="canonical"[^>]*>\s*|<meta (?:property="og:|name="twitter:)[^>]*>\s*/g,'')
 .replace('</head>',()=>tags.join('\n')+'\n</head>');
}
for(const [file,img] of Object.entries(pages)){
 const url=root+file.replace(/index\.html$/,'');
 urls.push(url);
 let html=read(file).replaceAll('href="know-me/index.html','href="know-me/').replaceAll('href="index.html"','href="./"');
 if(file==='blog.html'){
 const list=posts.map(p=>'<a href="'+p.slug+'/">'+esc(p.title)+'</a>').join(' · ');
 html=html.replace(/(<div class="blog-list" id="posts"[^>]*>).*?<\/div>/s,(_,start)=>start+'<p class="blog-loading">'+list+'</p></div>');
 }
 write(file,metadata(html,url,'assets/images/'+img+'.webp'));
}
write('about.html',metadata(read('about.html'),root+'know-me/','assets/images/president.webp'));
for(const p of posts){
 if(!/^[a-z0-9-]+$/.test(p.slug)||p.sourceUrl!==root+p.slug+'/')throw Error(p.slug);
 urls.push(p.sourceUrl);
 const sections=p.sections.map(s=>'<section class="blog-story-section"><h2>'+esc(s.heading)+'</h2>'+s.paragraphs.map(t=>'<p>'+esc(t)+'</p>').join('')+'</section>').join('\n');
 const main=[
 '<article class="blog-detail" id="blog-detail" aria-labelledby="blog-detail-title">',
 '<div class="wrap blog-detail-mount" id="blog-detail-mount">',
 '<header class="blog-detail-header"><a class="blog-back" href="blog.html">← Journal</a>',
 '<div class="blog-card-meta"><span class="blog-category">'+esc(p.category)+'</span><time datetime="'+p.date+'">'+p.date+'</time></div>',
 '<h1 class="blog-detail-title" id="blog-detail-title">'+esc(p.title)+'</h1><p class="blog-detail-deck">'+esc(p.excerpt)+'</p></header>',
 '<figure class="blog-detail-image"><img fetchpriority="high" src="'+p.image+'" alt="'+esc(p.imageAlt)+'"></figure>',
 '<div class="blog-story-content">'+sections+'</div>',
 '<footer class="blog-detail-end"><a class="blog-back" href="blog.html#stories">Back to all stories</a></footer>',
 '</div></article><script defer src="assets/js/blog.js"></script>'
 ].join('\n');
 const html=read('blog.html').replace('<head>','<head><base href="../">')
 .replace('class="page-blog"','class="page-blog page-blog-detail" data-article="true"')
 .replace(/href="#(main|top)"/g,'href="'+p.slug+'/#$1"')
 .replace(/<main id="main">[\s\S]*?<\/main>/,()=>'<main id="main">'+main+'</main>');
 fs.mkdirSync(p.slug,{recursive:true});
 write(p.slug+'/index.html',metadata(html,p.sourceUrl,p.image,p));
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
