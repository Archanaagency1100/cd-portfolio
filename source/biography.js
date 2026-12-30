'use strict';
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'biography.md'),'utf8').replace(/\r/g,'').trim();
const chapters=source.split(/\n---\n/).map(text=>text.trim().split(/\n\n+/));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=s=>esc(s.replace(/^#+ /,''));
const inline=s=>esc(s)
 .replace(/\[\*\*([^*]+)\*\*\]\((https:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener"><strong>$1</strong></a>')
 .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
 .replace(/\*([^*]+)\*/g,'<i>$1</i>')
 .replace('<i>SOCH</i>','<button class="story-film" data-project="7"><i>SOCH</i></button>')
 .replace("Indian Navy's 2026 calendar",`<button class="story-film" data-image="calendar">Indian Navy's 2026 calendar</button>`);
const prose=blocks=>blocks.map(p=>'<p>'+inline(p)+'</p>').join('');
function lead(n) {
 const [h,k]=chapters[n].map(plain);
 const main=h.replace(/^(\d{4}) — /,'<span class="story-year">$1</span> <span class="story-dash">—</span> ');
 return `<div class="chapter-title reveal"><h2>${main}</h2><h3>${k}</h3></div>`;
}
function verse(n,className='',illustration=''){
 const blocks=chapters[n].slice(2);
 return `<section class="chapter spread ${className}">${illustration}${lead(n)}<div class="words reveal">${prose(blocks)}</div></section>`;
}
const arches=`<svg viewBox="0 0 680 410" class="orbits" aria-hidden="true" fill="none">${[-18,-8,6,18].map(angle=>`<ellipse cx="340" cy="205" rx="322" ry="90" transform="rotate(${angle} 340 205)" stroke="currentColor" stroke-width=".7"/>`).join('')}</svg>`;
module.exports=function biography({home,img}){
 const [label,name,roles,...intro]=chapters[0];
 const [first,last]=plain(name).split(' ');
 const founder=home.match(/<div class="subject">([\s\S]*?)<\/div>/)[1];
 const president=fs.readFileSync(path.join(__dirname,'portrait.svg'),'utf8');
 const agency=chapters[2], figures=agency[8].split('\n').map(row=>row.split('|').slice(1,-1).map(s=>esc(s.trim())));
 const charity=chapters[7],end=chapters[9];
 const dust=Array.from({length:65},(_,i)=>`<i style="--x:${i*73%101}%;--y:${(i*i*13+2*i)%97}%;--d:${i%5+1}px;--wait:-${(i*11%21)}s"></i>`).join('');
 return `<article class="memoir">
 <header class="story-stage">
  <div class="story-light" aria-hidden="true"></div>
  <div class="motes" aria-hidden="true">${dust}</div>
  <div class="story-label">${plain(label)}</div>
  <div class="title-scene">
   <h1 aria-label="${plain(name)}"><svg viewBox="0 0 1200 202" role="presentation" aria-hidden="true"><defs><linearGradient id="lacquer" x2=".14" y2="1"><stop stop-color="#ff9582"/><stop offset=".36" stop-color="#ff423c"/><stop offset=".7" stop-color="#d71720"/><stop offset="1" stop-color="#8b0911"/></linearGradient></defs><text x="0" y="185" textLength="512" lengthAdjust="spacingAndGlyphs">${first}</text> <text x="799" y="185" textLength="395" lengthAdjust="spacingAndGlyphs">${last}</text></svg></h1>
   <div class="story-face">${founder}</div>
  </div>
  <div class="roles">${inline(roles).replace(/Creative Director|Social Activist/g,'<span>$&</span>')}</div>
 </header>
 <div class="foreword">${prose(intro)}</div>
 <div class="chapters">
 ${verse(1,'opening','<div class="iris" aria-hidden="true"></div>')}
 <section class="chapter agency">
 ${lead(2)}
 <div class="double-words"><div class="words reveal">${prose(agency.slice(2,5))}</div><div class="words reveal">${prose(agency.slice(5,7))}</div></div>
 <div class="legacy reveal"><h3>${plain(agency[7])}</h3>
 <dl>${figures[0].map((f,i)=>`<div><dt data-figure="${f}">${f}</dt><dd>${figures[2][i]}</dd></div>`).join('')}</dl></div>
 </section>
 ${verse(3,'lens illustrated','<div class="story-image">'+img('field','A photographer working at ground level')+'</div>')}
 ${verse(4,'cinema')}
 <div class="double-words chapter perspectives">
 ${[5,6].map(n=>`<section>${lead(n)}<div class="words reveal">${prose(chapters[n].slice(2))}</div></section>`).join('')}
 </div>
 <section class="chapter humanity illustrated">
 <div class="story-image">${img('relief','A volunteer helping families during a relief effort')}</div>
 ${lead(7)}<div class="words reveal">${prose(charity.slice(2,-1))}</div>
 <blockquote class="reveal">${inline(charity.at(-1).slice(2))}</blockquote>
 </section>
 ${verse(8,'education')}
 <section class="chapter afterword">
 ${lead(9)}
 <div class="closing-scene">
  <div class="closing-portrait">${arches}${president}</div>
  <div class="words reveal">${prose(end.slice(2,4))}</div>
  <div class="words reveal">${prose(end.slice(4,6))}</div>
 </div><p class="sign">${inline(end.at(-1))}</p>
 </section>
 </div></article>`
}
