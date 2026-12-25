'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const asset = file => 'assets/' + file;
const src = name => asset(name + '.webp');
const images = {
  crew:'Roofing crew preparing the deck along a glass facade.',
  structure:'Steel framing and exterior sheathing at an elevated stairway.',
  'standing-seam':'A roofer checks the alignment of metal roof panels.',
  steel:'Steel columns being set around a concrete slab.',
  site:'Exterior construction at a large commercial site.',
  facade:'A boom lift gives the crew access to the upper metal facade.',
  warehouse:'Metal cladding above the wide openings of a commercial building.',
  roofline:'Metal roofing around rooftop mechanical equipment.',
  deck:'Insulation and cover board being installed over a metal roof deck.',
  ridge:'Metal ridge cap above two slopes of red roofing.',
  partitions:'Dark metal partition walls inside a work bay.',
  framing:'Steel studs define the new interior walls.',
  panels:'A crew member prepares long metal panels on site.',
  building:'Crew members working along the roof of a metal building.',
  silver:'A silver metal roof meets a raised wall section.',
  lighting:'Geometric light fixtures above black metal wall panels.',
  interior:'A lift and tools in a work bay during interior installation.',
  brick:'A red metal roof and entry canopy above brick walls.',
  canopy:'A new metal canopy being assembled beside an existing structure.',
  cladding:'Horizontal supports on the exterior wall of a metal building.',
  wall:'Vertical metal panels on an exterior wall.',
  loading:'Steel posts support a covered loading area.',
  peak:'A view down the ridge of a long metal roof.'
};
const slides = [['crew','Commercial Roofing'],['structure','Commercial Construction'],['standing-seam','Metal Roof Systems']];
const categories = ['All Work','Commercial','Industrial','Roofing','Interiors'];
const nav = $('#nav'), burger = $('#burger'), menu = $('#menu'), menuButton = $('#menuButton');
function toggleMenu(value) {
  menu.hidden = !value;
  menuButton.setAttribute('aria-expanded',String(value));
}
function toggleNav(value) {
  nav.classList.toggle('open',value);
  burger.setAttribute('aria-expanded',String(value));
  if(!value) toggleMenu(false);
}
burger.onclick = () => toggleNav(!nav.classList.contains('open'));
menuButton.onclick = () => toggleMenu(menu.hidden);
document.addEventListener('click', e => {
  if(!e.target.closest('.service-nav')) toggleMenu(false);
  if(!e.target.closest('header') || e.target.closest('a')) toggleNav(false);
});
document.addEventListener('focusin', e => {
  if(!e.target.closest('header')) toggleNav(false);
  if(!e.target.closest('.service-nav')) toggleMenu(false);
});
document.addEventListener('keydown',e => {
  if(e.key !== 'Escape') return;
  if(!menu.hidden){toggleMenu(false);menuButton.focus()}
  else if(nav.classList.contains('open')){toggleNav(false);burger.focus()}
});
let slide = 0;
function featured(step) {
  slide = (slide + step + slides.length) % slides.length;
  const [id,label] = slides[slide];
  const img = $('#cover img');
  $('#cover source').srcset = src(id+'-sm');
  img.src = src(id);img.alt = images[id];img.dataset.slide = slide;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) img.animate([{opacity:.65},{opacity:1}],{duration:420});
  $('#slide-num').textContent='0'+(slide+1);
  $('.track i').style.transform='translateX('+slide*100+'%)';
  $('#slide-name').textContent=label;
}
$('.hero .next').onclick=()=>featured(1);
$('.hero .prev').onclick=()=>featured(-1);
const serviceSelect=$('select[name="service"]');
const services=$$('.service');
services.forEach((row,i)=>{
  const title=row.querySelector('.service-title').textContent;
  serviceSelect.add(new Option(title,title));
  const link = document.createElement('a');
  link.href='#services';link.textContent=title;
  link.onclick=()=>expandService(i);
  menu.append(link);
  row.querySelector('button').onclick=()=>expandService(i,true);
  row.querySelector('a').onclick=()=>serviceSelect.value=title;
});
serviceSelect.add(new Option('Other / Not sure yet','Other / Not sure yet'));
function expandService(i,toggle=false) {
  const current=$('#detail-'+i), collapse=toggle && !current.hidden;
  $$('.service').forEach((el,j)=>{
    const expanded = i===j && !collapse;
    el.querySelector('button').setAttribute('aria-expanded',String(expanded));
    el.querySelector('i').textContent=expanded?'−':'+';
    el.querySelector('.details').hidden=!expanded;
  });
  const id=services[i].dataset.image;
  $('#service-photo').src=src(id);$('#service-photo').alt=images[id];
}
expandService(0);
const viewer=$('#viewer'),screenEl=$('#screen');
let activeImages=[],index=0;
function setPhoto(delta) {
  index=(index+delta+activeImages.length)%activeImages.length;
  const key=activeImages[index], image=new Image();
  image.alt=images[key];image.src=src(key);
  screenEl.replaceChildren(image);
  $('#description').textContent=images[key];
  $('#count').textContent=(index+1)+' / '+activeImages.length;
}
function viewWork(title,photos) {
  activeImages=photos;index=0;
  $('#viewtitle').textContent=title;
  $('#viewfoot').hidden=false;setPhoto(0);viewer.showModal();
}
function filter(category) {
  $$('#filters button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===category)));
  $$('#gallery > [data-type]').forEach(card=>{card.hidden=Boolean(category && category!==Number(card.dataset.type))});
}
$$('#gallery .card').forEach(card=>{
  card.onclick=event=>{
    event.preventDefault();
    viewWork(card.querySelector('strong').textContent,card.dataset.photos.split(' '));
  };
});
categories.forEach((label,i)=>{
  const button=document.createElement('button');
  button.textContent=label;button.onclick=()=>filter(i);
  $('#filters').append(button);
});
filter(0);
$('#viewer .prev').onclick=()=>setPhoto(-1);
$('#viewer .next').onclick=()=>setPhoto(1);
viewer.onkeydown=e=>{
  if(!activeImages.length) return;
  if(e.key==='ArrowRight') setPhoto(1);
  if(e.key==='ArrowLeft') setPhoto(-1);
};
function swipe(el,fn){
  let start;
  el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
  el.addEventListener('touchend',e=>{
    const end=e.changedTouches[0];if(!start||!end)return;
    const dx=end.clientX-start.clientX;
    if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))fn(dx<0?1:-1);
  },{passive:true});
}
swipe(screenEl,d=>{if(activeImages.length)setPhoto(d)});
swipe($('.hero'),featured);
$$('[data-watch]').forEach(el=>el.onclick=event=>{
  event.preventDefault();
  activeImages=[];
  const story=el.dataset.watch==='story';
  viewer.classList.toggle('story-player',story);
  $('#viewtitle').textContent=story?'United Facility Works':'Metal roof installation';
  $('#story-estimate').hidden=!story;
  $('#viewfoot').hidden=true;
  const video=document.createElement('video');
  video.controls=true;
  video.playsInline=true;
  video.poster=src(story?'united-story':'field');
  video.src=el.href;
  video.setAttribute('aria-label',story?'Our story in 30 seconds, narrated in English with on-screen captions.':'A roofer guides a powered tool along a metal roof seam. Metal taps and the tool motor are audible. No dialogue.');
  if(story) video.setAttribute('aria-describedby','story-transcript');
  screenEl.replaceChildren(video);
  viewer.showModal();
  video.play().catch(()=>{
    if(video.isConnected && viewer.open) video.focus();
  });
});
$('#story-estimate').onclick=()=>viewer.close();
viewer.onclose=()=>{
  screenEl.querySelector('video')?.pause();
  screenEl.replaceChildren();
  viewer.classList.remove('story-player');
  $('#story-estimate').hidden=true;
};
$$('dialog').forEach(d=>{
  d.querySelector('.exit').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    const r=d.getBoundingClientRect();
    if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
  });
});
const form=$('#estimate'), review=$('#review');
form.onsubmit=e=>{
  e.preventDefault();
  for (const field of form.querySelectorAll('input,textarea')){
    field.value=field.value.trim();
  }
  if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form));
  const body=['Hello United Facility Works,','','I’d like to request an estimate for '+data.service+'.','Location: '+data.city,'',data.details,'',data.name,data.email,data.phone].filter(v=>v!==undefined).join('\n').trim();
  $('#review pre').textContent=body;
  $('#compose').href='mailto:kyle@unitedfacilityworks.com?subject='+encodeURIComponent('Estimate request — '+data.service)+'&body='+encodeURIComponent(body);
  $('#copy').textContent='Copy Request';review.showModal();review.scrollTop=0;
};
$('#copy').onclick=async()=>{
  const pre=$('#review pre');
  try{await navigator.clipboard.writeText(pre.textContent);$('#copy').textContent='Copied!'}
  catch{
    const r=document.createRange();r.selectNodeContents(pre);
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    $('#copy').textContent=document.execCommand('copy')?'Copied!':'Text selected — copy manually';
  }
};

// Use the actual published certificate files as a fallback when JavaScript is unavailable.
const certificate=$('#certificate');
const documents=Array.from($$('.document-card'));
const paper=$('.paper-view'),scan=$('.paper-view img'),zoom=$('#certificate .zoom');
let currentDocument=0;
function magnify(on,point){
  const r=scan.getBoundingClientRect();
  const scale=Math.min(r.width/scan.naturalWidth,r.height/scan.naturalHeight);
  const ratio=(v,mid,extent)=>Math.max(0,Math.min(1,.5+(v-mid)/extent));
  const x=point?ratio(point.clientX,r.left+r.width/2,scan.naturalWidth*scale):.5;
  const y=point?ratio(point.clientY,r.top+r.height/2,scan.naturalHeight*scale):.5;
  paper.classList.toggle('enlarged',on);
  zoom.textContent=on?'Fit to screen':'Zoom in +';
  zoom.setAttribute('aria-pressed',String(on));
  paper.scrollLeft=on?scan.offsetWidth*x-paper.clientWidth/2:0;
  paper.scrollTop=on?scan.offsetHeight*y-paper.clientHeight/2:0;
}
function showDocument(number){
  currentDocument=(number+documents.length)%documents.length;
  const card=documents[currentDocument];
  const title=card.querySelector('strong').textContent;
  $('#document-title').textContent=title;
  $('#document-note').textContent=card.dataset.description;
  $('#certificate .position').textContent=(currentDocument+1)+' / '+documents.length;
  scan.alt=title+' — '+card.dataset.description;
  scan.src=card.href;
  magnify(false);
}
documents.forEach((card,i)=>card.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();showDocument(i);certificate.showModal();
}));
$('#certificate .prev').onclick=()=>showDocument(currentDocument-1);
$('#certificate .next').onclick=()=>showDocument(currentDocument+1);
zoom.onclick=()=>magnify(!paper.classList.contains('enlarged'));
paper.onclick=e=>magnify(!paper.classList.contains('enlarged'),e);
certificate.onkeydown=e=>{
  if(paper.classList.contains('enlarged'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();showDocument(currentDocument+(e.key==='ArrowLeft'?-1:1));
  }
};
