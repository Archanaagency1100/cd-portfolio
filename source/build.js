// Generate the HTML and portfolio data directly in the website root.
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const output = file => path.join(root, file)
const fs = require('node:fs')
const nav = {about:'Know Me',work:'Work',achievements:'Achievements',impact:'Social Work',blog:'Blog',contact:'Contact'}
const socials=[
 ['Instagram','https://www.instagram.com/charanjeet_dhiman/','<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/></g><circle cx="17.6" cy="6.5" r="1.2"/>'],
 ['Facebook','https://www.facebook.com/cj24x7','<path d="M14.3 22v-9h3.1l.5-3.6h-3.6V7c0-1.1.3-1.8 1.9-1.8h1.9V2.1A24 24 0 0 0 15.3 2c-3.1 0-5.2 1.9-5.2 5.4v2H7V13h3.1v9Z"/>'],
 ['LinkedIn','https://www.linkedin.com/in/cj24x7/','<path d="M3 8h4v13H3zm2-6a2.3 2.3 0 1 1-.01 4.6A2.3 2.3 0 0 1 5 2zm5 6h3.9v1.8h.1a4.3 4.3 0 0 1 4-2.1c4.2 0 4.8 2.8 4.8 6.4V21h-4.1v-6.2c0-1.5 0-3.5-2.1-3.5s-2.5 1.6-2.5 3.4V21H10z"/>'],
 ['Vimeo','https://vimeo.com/charanjeet','<path d="M22.8 7q-.2 3.3-4.6 9Q13.5 22 10.4 22q-2 0-3.4-3.8L5.1 11Q4 7.2 3 7.2q-.2 0-1.8 1L0 6.7l3.5-3Q6 1.6 7.3 1.6q3-.3 3.6 4.2.7 4.8 1 5.9.8 3.1 1.7 3.1.7 0 2-2 1.4-2 1.5-3.1.2-2-1.5-2-.8 0-1.8.4 1.8-6 6.5-5.7Q23.1 2.6 22.8 7"/>']
]
const icons='<div class="socials">'+socials.map(([name,url,path])=>`<a href="${url}" target="_blank" rel="noopener" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg></a>`).join('')+'</div>'
const play='<span class="play"><svg viewBox="0 0 24 24" width="20" aria-hidden="true"><path d="M7 4L20 12 7 20Z" fill="currentColor"/></svg></span>'
const pair=(name)=>['Previous','Next'].map((d,i)=>`<button class="circ" aria-label="${d} ${name}" data-step="${i?1:-1}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}"/></svg></button>`).join('')
const img=(f,alt='',lazy=true)=>`<img src="assets/images/${f}.webp" alt="${alt}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`
const action=(url,label,kind='line-link')=>`<a class="${kind}" href="${url}" ${url.startsWith('http')?'target="_blank" rel="noopener"':''}>${label}</a>`
const tag=x=>`<span class="eyebrow">${x}</span>`
const intro=(s,t)=>`<section class="wrap intro">${tag(s)}<h1>${t}</h1></section>`
const work=[
 ['lamp','Photography','Light from a Diya','Portrait','The flame of a single diya lights the face behind it.','Cm0BbrodqQQ'],
 ['khori','Films','Khori Village Demolition','Documentary · 5 min','A short documentary about families displaced by the demolition of homes at the Delhi–Haryana border.','82608966'],
 ['cred','Advertising','Great for the Good','Acting · CRED','Charanjeet appears on screen in this CRED campaign featuring Kapil Dev.','YO45xBbS79w'],
 ['windows','Photography','Three Windows','Architecture','Three figures hold a pose in matching openings along a blue-grey façade.','otxoeY9dS8c'],
 ['haidakhandi','Music','Haidakhandi Baba','Music video','A devotional music video from Charanjeet’s work in direction and production.','4WlVlyN3HYw'],
 ['farmers','Films','Farmers’ Movement 2020','Reporting · 39 min','Charanjeet reports from the farmers’ movement, bringing the voices of those at the demonstrations to the foreground.','497203413'],
 ['photo-15','Photography','In the Forest','Portrait','A seated figure in saffron against the muted greens of the forest.','BiQnaVkm8_w'],
 ['soch','Films','Soch','Direction · 6 min','Charanjeet directed this short film starring Imtiyaaz, a child rescued from bonded labour in a zari workshop.','137472168'],
 ['rise','Advertising','Rise to Kashmir','Voice-over · 1 min','Charanjeet provided the voice-over for this film about Jammu and Kashmir.','348557329'],
 ['photo-13','Photography','Eyes Closed','Portrait','A pair of hands catches the light against a black background.','WzCrwQld_uI'],
 ['tribute','Music','Tere Naam Ke Sahare','Music production','Charanjeet produced this tribute to Baba Haidakhan, written and sung by Abhideep Singh.','sAPhg-numaQ'],
 ['steel','Photography','On the Workshop Floor','Industrial photography','A worker bends over a cutting wheel as sparks fall across the workshop floor.','noyTsHinmGw'],
 ['photo-8','Photography','Stillness','Portrait','A moment of meditation framed by a doorway and a shaft of red light.','UZPz5wgK8sU'],
 ['photo-19','Photography','Autumn Canopy','Landscape','Yellow leaves hang over the water, tracing the shape of a tree.','_iWJRJaIKf0'],
 ['local-call','Films','A Local Call','Writer & director · 2017','An artist looks for a way to get noticed. Charanjeet wrote, directed and filmed this short, based on a story by Shaurya Dhiman. Armaan Khera plays the painter.','FkxdhL4mrv0'],
 ['choomantar','Films','Choomantar','Director, producer & cinematographer · 2020','A husband’s insecurities drive this comedy about marriage, starring Kamal Pruthi and Kamini Mishra. Charanjeet also served as director of photography.','g3zPBNcnxXA'],
 ['bestlife','Advertising','Bestlife','Brand film · 1 min 51 sec','Charanjeet directed Take Care of You for Bestlife. The film features Arman Khera and was produced by Agencyeleven100.','383021739']
].map(([image,category,title,role,desc,id])=>({image,category,title,role,desc,id}))
fs.writeFileSync(output('assets/js/projects.js'),'const projects = '+JSON.stringify(work,null,2)+';')
const recognition=[
 {
  type:'Nomination',title:'Best Ghazal Song',icon:'music',photo:'field',
  copy:'“Wohi Aable” was nominated for Best Ghazal Song at the Hungama Indian Independent Music Awards in 2022.',
  url:'https://www.linkedin.com/posts/cj24x7_indian-independent-music-awards-iima1stedition-activity-6898180404348870656-GF3Y',link:'View original announcement'
 },
 {
  type:'Press',title:'Ek Chadar Meri Bhi',icon:'people',photo:'president',
  copy:'In August 2020, Hindustan Times featured Charanjeet’s initiative to help tailors earn an income by sewing donated bedsheets into shopping bags.',
  url:'https://www.hindustantimes.com/india-news/changing-lives-one-stitch-at-a-time/story-amFg12TehZUIZGkl5uZiMN.html',link:'Read Hindustan Times'
 },
 {
  type:'Press',title:'COVID Warriors',icon:'book',photo:'relief',
  copy:'In April 2020, Maps of India profiled Charanjeet’s lockdown relief effort, which had reached over 634 families with dry rations.',
  url:'https://www.mapsofindia.com/my-india/india/covid-warriors-how-this-delhi-man-is-now-feeding-634-families-during-lockdown',link:'Read Maps of India'
 }
]
const brand='<a class="brand" href="index.html" aria-label="Charanjeet Dhiman home"><b>Charanjeet</b><span>Dhiman</span></a>'
const symbols={
 film:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="m3 9-1-4 18-4 1 4zM7 4l3 3m3-4 3 3M6 9l3 4m3-4 3 4m-12 0h18"/>',
 camera:'<path d="M3.5 6.5H7l2-3h6l2 3h3.5A1.5 1.5 0 0 1 22 8v11a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 19V8a1.5 1.5 0 0 1 1.5-1.5Z"/><circle cx="12" cy="13" r="4.4"/><path d="M18.4 9h.6"/>',
 aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 10M9.69 8h11.48M7.38 12l5.74-10M9.69 16 3.95 6M14.31 16H2.83M16.62 12l-5.74 10"/>',
 people:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 21v-2a7 6 0 0 1 14 0v2H5ZM2 19H1v-1a5 5 0 0 1 5-5M5 4a3.5 3.5 0 0 0 0 7m17 8h1v-1a5 5 0 0 0-5-5M19 4a3.5 3.5 0 0 1 0 7"/>',
 award:'<circle cx="12" cy="8.5" r="6.5"/><path d="m7 13-2 9 7-4 7 4-2-9"/>',
 book:'<path d="M12 6C9 3 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15"/>',
 music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="5.5" cy="18" rx="3.5" ry="3"/><ellipse cx="17.5" cy="15" rx="3.5" ry="3"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 5 9 8 9-8"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>'
}
const symbol=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">${symbols[name]}</svg>`
const heading=(title,href,label)=>`<div class="pick-heading"><h2>${title}</h2>${href?action(href,label):''}</div>`
const symbolFor={Films:'film',Photography:'camera',Advertising:'aperture',Music:'music'}
const categories=Object.keys(symbolFor)
const featured=[14,0,2,1]
const sequence=[...featured,...work.map((p,i)=>i).filter(i=>!featured.includes(i))]
const shortlist={Featured:featured,Films:[14,7,15,5],Photography:[0,6,3,11],Advertising:[2,8,16],Music:[4,10]}
const programs=(front=false)=>{
 const choices=front?Object.keys(shortlist):['All',...categories]
 const order=front?[...new Set(Object.values(shortlist).flat())]:sequence
 const filters=choices.map((f,n)=>`<button type="button" data-filter="${f}" aria-pressed="${!n}">${f}</button>`).join('')
 const items=order.map(i=>{
  const p=work[i]
  const groups=front?choices.filter(k=>shortlist[k].includes(i)):[p.category]
  const description={14:'Short film · Writer & director',0:'Photography · Portrait',2:'CRED · On screen',1:'Documentary · 5 min',15:'Director & producer · 2020'}[i]||p.role
  return `<div class="piece" data-type="${groups.join(' ')}" ${front&&!featured.includes(i)?'hidden':''}><button type="button" class="pick ${p.image}" data-project="${i}" aria-label="${p.title}, ${description}">
  ${img(p.image,'',!featured.includes(i))}<span class="pick-top" aria-hidden="true"><span class="index-no"></span>${symbol(symbolFor[p.category])}</span>
  <span class="pick-text"><strong>${p.title}</strong><small>${description}</small></span>
  </button></div>`
 }).join('')
 return `<section class="wrap programs ${front?'front-programs':'work-programs'}" id="selected" aria-label="Project collection">
   <div class="pick-heading">${front?'<h2>Selected projects</h2>':''}<div class="switcher" role="group" aria-label="Filter projects">${filters}</div>${front?action('work.html','View all work'):'<span class="result-total" aria-live="polite"></span>'}</div>
   <div class="pick-grid" id="gallery" data-gallery>${items}</div>
 </section>`
}
function timeline(all=false){
 return `<div class="${all?'journey':'history'}">${recognition.map(({type,title,copy,link,url,icon,photo},n)=>{
  const target=`href="${url}" target="_blank" rel="noopener"`
  if(all)return `<a ${target} class="event">
    <span aria-hidden="true" class="exposure">${img(photo)}</span>
    <svg class="trace" aria-hidden="true" fill="none"><path pathLength="100"/></svg>
    <span class="medallion" aria-hidden="true"><span>${symbol(icon)}<i>${String(n+1).padStart(2,'0')}</i></span></span>
    <span class="event-info"><span class="event-text">
      <span class="recognition-kind">${type==='Award'?'Journalism award':type==='Nomination'?'Music award nomination':'Press recognition'}</span>
      <strong>${title}</strong><span class="recognition-copy">${copy}</span>
      <span class="event-action">${link}<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M2 14 14 2M3 2h11v11"/></svg></span>
    </span></span>
  </a>`
  return `<a ${target} class="record panel reveal">
    <span class="record-top"><span class="year">${type}</span>${symbol(icon)}</span>
    <strong>${title}</strong><span class="blurb">${copy}</span>
    <span class="record-bottom"><span class="line-link">${link} ↗</span></span>
  </a>`
 }).join('')}</div>`
}
const portfolioNotes=`<section class="wrap band portfolio-notes">
  <h2>Beyond the gallery</h2>
  <button class="line-link" data-image="calendar">Indian Navy calendar · Cover photograph</button>
  <button class="line-link" data-image="jury">Punjab Animation Awards · Jury member</button>
  <button class="line-link" data-image="editorial">When a Nation Serves, It Heals · Editorial</button>
</section>`
function feature(pic,alt,kicker,title,copy,cta){
 return `<article class="feature panel reveal"><div class="still ${pic}">${img(pic,alt)}</div><div class="info">${tag(kicker)}<h2>${title}</h2><p>${copy}</p>${cta}</div></article>`
}
const focus=`<section class="wrap band gallery-section">${heading('Photography','work.html#photography','All photographs')}
 <div class="negatives reveal" data-gallery>${[3,6,11,13,12].map(i=>`<button class="negative" data-project="${i}" aria-label="View ${work[i].title}">
  ${img(work[i].image)}<span>${work[i].title}</span></button>`).join('')}</div>
</section>`
const showcase=programs(true)
const stats=[['30+','Years in<br>production','know-me/index.html'],['256+','Brands at<br>Agencyeleven100','https://1100.in/'],['54','Education centres<br>opened by AWDORG','impact.html']]
const home=`<section class="cover" aria-label="Introduction">
<div class="wrap poster">
 <div class="masthead" aria-hidden="true"><svg viewBox="0 0 1000 226" preserveAspectRatio="none"><defs><linearGradient id="red-ink" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ed2926"/><stop offset=".5" stop-color="#c91718"/><stop offset="1" stop-color="#67090d"/></linearGradient></defs><g font-size="245" fill="url(#red-ink)"><text x="0" y="218" textLength="443" lengthAdjust="spacingAndGlyphs">PORT</text><text x="540" y="218" textLength="460" lengthAdjust="spacingAndGlyphs">FOLIO</text></g><text class="mobile-word" x="0" y="218" font-size="245" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#red-ink)">PORTFOLIO</text></svg></div>
<div class="subject">
<svg viewBox="288 108 576 800" role="img" aria-label="Charanjeet Dhiman, founder of Agencyeleven100" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="founder-outline"><path clip-rule="evenodd" d="
    M 388 268 Q 375 243 372 220 L 368 193 Q 366 183 378 167 L 397 146 Q 412 136 431 123 Q 457 111 487 119 L 506 114 Q 514 113 525 129
    C 550 148 568 163 571 200 L 568 242 Q 584 235 579 282 L 581 302 Q 583 315 567 311 L 566 324
    C 615 335 683 343 737 377 C 763 392 795 488 809 533 L 845 619 Q 847 624 837 643 Q 857 659 840 694 L 851 714 L 844 750 Q 842 763 821 758 L 808 804 Q 832 846 802 857 L 820 911 L 350 911 L 367 889 Q 352 886 348 879
    C 323 840 304 730 305 686 C 304 650 292 630 298 582 Q 292 540 308 485 Q 318 449 361 400 Q 369 394 381 390 L 417 354 L 408 337 Q 396 340 397 329 Q 398 322 387 299 Q 380 274 388 268 Z
    M 712 618 Q 710 643 716 652 L 730 635 Q 722 621 712 618 Z
    M 722 667 L 731 700 L 742 690 L 733 671 Z
    M 743 775 Q 756 775 752 796 L 742 808 L 739 835 L 734 833 Z"/>
    </clipPath>
  </defs>
  <image href="assets/images/agency-founder.png" width="1024" height="1024" clip-path="url(#founder-outline)"/>
</svg></div>
 <div class="identity"><span class="hello">Hello, I’m</span>
 <h1>Charanjeet<br>Dhiman</h1>
 <p class="profession">Filmmaker &amp; Creative Director</p>
 <p class="byline">Photographer, founder of Agencyeleven100 and co-founder of AWDORG Foundation.</p>
 <div class="location"><svg viewBox="0 0 24 24" width="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>New Delhi, India</div>
 </div>
 <div class="cover-aside">
 <button class="screening" data-reel>${play}<span>Watch showreel</span></button>
 <div class="stats">${stats.map(([n,title,link])=>`<a href="${link}" ${link.startsWith('https')?'target="_blank" rel="noopener"':''}><b>${n}</b><span>${title}</span></a>`).join('')}</div>
 </div>
 <a class="down" href="#selected"><span class="mouse"></span>Scroll to explore</a>
</div></section>${showcase}
<section class="wrap band">${heading('Awards &amp; recognition','achievements.html','All achievements')}${timeline()}</section>
${focus}
<section class="wrap band dual profiles" aria-label="Biography and foundation">
 ${feature('president','Portrait of Charanjeet Dhiman','Biography','Behind the lens','At thirteen, Charanjeet used a whole roll of film on one family outing. In 1996, he founded Agencyeleven100 in New Delhi.',action('know-me/index.html','Know Me'))}
 ${feature('class','Students in a film studio','Social Work','After the camera stops','Filming families who had lost their homes changed the way I thought about my own responsibilities. Those questions stayed with me long after the shoot.',action('impact.html','Read my story'))}
</section>`
const footer=`<footer><div class="wrap"><div class="footgrid"><div>${brand}${icons}</div><div><h3>Explore</h3>${action('know-me/index.html','Know Me')}${action('work.html','Work')}${action('achievements.html','Achievements')}</div><div><h3>Initiatives</h3>${action('https://1100.in/','Agencyeleven100')}${action('impact.html','Social Work')}${action('blog.html','Blog')}</div><div><h3>Get in touch</h3><a href="mailto:write@charanjeet.com">write@charanjeet.com</a><a href="tel:+919811301100">+91 98113 01100</a>${action('contact.html','Contact')}</div></div><div class="footnote"><span>© ${new Date().getFullYear()} Charanjeet Dhiman</span><span>New Delhi, India &nbsp; <time id="delhi"></time></span><a href="#top">Back to top</a></div></div></footer>`
const pages={
 index:home,
 about:require('./biography')({home,img,action,tag,work}),
 work:`${intro('Portfolio','Selected <em>work</em>')}${programs()}${portfolioNotes}`,
 achievements:`<div class="wrap intro journey-head">${tag('Awards &amp; recognition')}<h1>Achievements<em>.</em></h1></div><section class="journey-frame" aria-label="Music award nomination and press recognition">${timeline(true)}</section>`,
 impact:fs.readFileSync(path.join(__dirname, 'foundation.html'),'utf8'),
 blog:`${intro('Writing by Charanjeet','Blog')}<div class="wrap blog-list" id="posts" aria-live="polite"><p>New articles will appear here.</p></div><script defer src="assets/js/blog.js"></script>`,
 contact:`<section class="wrap intro"><div>${tag('Contact')}<h1>Get in <em>touch</em></h1><p>For film and photography assignments, speaking engagements or collaborations with the foundation.</p></div></section>
 <section class="wrap contacts"><div class="contact-methods">
 <a class="panel method reveal" href="mailto:write@charanjeet.com">${tag('Email')}<b>write@charanjeet.com</b></a>
 <a class="panel method reveal" href="tel:+919811301100">${tag('Phone')}<b>+91 98113 01100</b></a>
 <div class="panel method reveal">${tag('Social profiles')}${icons}</div></div>
 <article class="panel studio-card reveal"><div class="still">${img('studio','A session at the production studio',false)}</div><div class="info"><h2>Agencyeleven100</h2><address>9/25, Sub Floor, Nehru Enclave<br>New Delhi 110019, India</address>${action('https://www.google.com/maps/search/?api=1&query=Agencyeleven100+9%2F25+Nehru+Enclave+New+Delhi+110019','Get directions')}</div></article></section>`
}
const descriptions={
 index:'Discover the films, photography and social initiatives of Charanjeet Dhiman, New Delhi filmmaker, creative director and founder of Agencyeleven100.',
 work:'Browse films, photographs, advertising campaigns and music projects by Charanjeet Dhiman.',
 about:'Discover Charanjeet Dhiman’s journey as a filmmaker, creative director, photographer, founder of Agencyeleven100 and co-founder of AWDORG Foundation.',
 achievements:'A music award nomination and coverage of Charanjeet Dhiman’s social work in Hindustan Times and Maps of India.',
 impact:'Charanjeet Dhiman reflects on the families he filmed, his decision to co-found Anything Will Do and the chance to give children a place to learn.',
 blog:'Writing by Charanjeet Dhiman on film, photography and community work.',
 contact:'Contact Charanjeet Dhiman at Agencyeleven100 in Nehru Enclave, New Delhi.'
}
for(const [id,content] of Object.entries(pages)){
 const title=id==='about'?'Charanjeet Dhiman – Filmmaker, Photographer & Entrepreneur':id==='index'?'Charanjeet Dhiman | Filmmaker & Creative Director':nav[id]+' | Charanjeet Dhiman'
 const menu=Object.entries(nav).map(([key,label])=>`<a href="${key==="about"?"know-me/index.html":key+".html"}" ${id===key?'aria-current="page"':''} class="navitem">${key==='contact'?symbol('mail'):''}${label}</a>`).join('')
 const profile=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Charanjeet Dhiman',jobTitle:['Filmmaker','Creative Director','Photographer'],sameAs:[...socials.map(s=>s[1]),'https://unsplash.com/@charanjeet_dhiman','https://charanjeet.com/'],affiliation:{'@type':'Organization',name:'AWDORG Foundation',url:'https://anythingwilldo.org/'},email:'write@charanjeet.com',worksFor:{'@type':'Organization',name:'Agencyeleven100',url:'https://1100.in/'}})
 const canonical='https://charanjeet.com/know-me/'
 const schema=id==='about'?JSON.stringify({'@context':'https://schema.org','@type':'ProfilePage',name:title,url:canonical,description:descriptions[id],mainEntity:{...JSON.parse(profile),'@id':'https://charanjeet.com/#person',url:canonical,image:'https://charanjeet.com/assets/images/president.webp',jobTitle:['Filmmaker','Creative Director','Photographer','Entrepreneur','Social Activist']}}):profile
 const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${descriptions[id]}"><meta name="theme-color" content="#0b0709">
<script src="assets/js/theme.js"></script>
<meta property="og:title" content="${title}"><meta property="og:description" content="${descriptions[id]}"><meta property="og:image" content="assets/images/president.webp">
<link rel="preload" href="assets/fonts/anton.woff" as="font" type="font/woff" crossorigin>
<link rel="icon" href="assets/images/icon.svg"><link rel="preload" href="assets/fonts/i800.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="assets/vendor/bootstrap.css"><link rel="stylesheet" href="assets/css/style.css">${id==="achievements"?'<link rel="stylesheet" href="assets/css/journey.css"><script defer src="assets/js/journey.js"></script>':""}
${id==="about"?'<link rel="canonical" href="'+canonical+'"><link rel="stylesheet" href="assets/css/bio.css"><script defer src="assets/js/bio.js"></script>':""}<link rel="stylesheet" href="assets/css/theme.css"><script type="application/ld+json">${schema}</script>
<script defer src="assets/vendor/bootstrap.js"></script><script defer src="assets/js/projects.js"></script><script defer src="assets/vendor/lenis.js"></script><script defer src="assets/js/app.js"></script></head>
<body id="top" class="page-${id}"><a class="visually-hidden-focusable skip" href="#main">Skip to content</a>
<div class="progress-line"></div><header><nav class="wrap navbar navbar-expand-lg" aria-label="Main"><a href="index.html" class="monogram" aria-label="Charanjeet Dhiman home">CD<span>.</span></a><button class="menu-btn d-lg-none" data-bs-toggle="collapse" data-bs-target="#nav" aria-expanded="false" aria-label="Toggle navigation" aria-controls="nav"><i></i><i></i></button><div class="collapse navbar-collapse" id="nav">${menu}</div><button type="button" class="theme-toggle" aria-label="Light mode" aria-pressed="false" title="Switch to light mode">
<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
 <g class="sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 1.6v2.2M12 20.2v2.2M1.6 12h2.2M20.2 12h2.2M4.65 4.65l1.55 1.55M17.8 17.8l1.55 1.55M4.65 19.35l1.55-1.55M17.8 6.2l1.55-1.55"/></g>
 <path class="moon" d="M20.9 13.7A9.1 9.1 0 0 1 10.3 3.1 9.1 9.1 0 1 0 20.9 13.7Z"/>
</svg></button></nav></header>
<main id="main">${content}</main>
${footer}<div class="cursor" aria-hidden="true"></div>
<div class="modal fade" id="viewer" data-lenis-prevent tabindex="-1" aria-label="Portfolio viewer" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content"><button class="circ close-x" aria-label="Close" data-bs-dismiss="modal">×</button><div id="stage"></div><div class="viewer-steps">${pair('project')}</div></div></div></div>
</body></html>`
 fs.writeFileSync(output(id+".html"),html)
 if(id==="about"){
  fs.mkdirSync(output("know-me"),{recursive:true})
  fs.writeFileSync(output("know-me/index.html"),html.replace('<head>','<head><base href="../">').replaceAll('href="#','href="know-me/index.html#'))
 }
}
