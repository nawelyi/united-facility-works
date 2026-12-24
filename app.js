'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const asset = file => 'assets/' + file;
const src = name => asset(name + '.webp');
const services = [
  ['Commercial Construction','facade','We coordinate construction and renovations for offices, retail spaces and public facilities. Work ranges from preparing a space for a new tenant to upgrading the exterior of an occupied building.'],
  ['Industrial & Metal Buildings','steel','We erect steel frames and pre-engineered metal buildings for warehouses, workshops and industrial facilities. Our scope includes insulated wall panels, siding, canopies and building repairs.'],
  ['Commercial Roofing','roofline','We repair leaks, replace aging roofs and install metal, TPO and modified bitumen systems. Coatings and flashing repairs can also be part of the scope.'],
  ['Residential Roofing','ridge','We inspect roofs, repair storm damage and replace shingles or metal panels. We can walk you through the options for your home and the warranty that applies to your installation.'],
  ['Interior Renovations','framing','We reconfigure offices and shared spaces with new partitions, doors, drywall, ceilings and flooring. Our team coordinates painting, trim and finishes through the last walkthrough.'],
  ['Architectural Sheet Metal','cladding','We install metal wall panels, coping, flashing, soffits and fascia. Gutters and downspouts complete the path that carries water away from the building.'],
  ['Facility Maintenance','canopy','We help property managers plan preventive maintenance, handle building repairs and coordinate specialty trades for improvements to existing facilities.']
];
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
const projects = [
  ['Structural Steel',2,['steel','structure','warehouse']],
  ['Metal Roof Systems',3,['silver','standing-seam','peak','roofline']],
  ['Commercial Exteriors',1,['facade','site','cladding']],
  ['Metal Buildings & Canopies',2,['building','panels','wall','loading','canopy']],
  ['Interior Build-Outs',4,['interior','lighting','partitions','framing']],
  ['Roofing Details',3,['deck','crew','ridge','brick']]
];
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
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>';
services.forEach(([title,photo,detail],i)=>{
  serviceSelect.add(new Option(title,title));
  const link = document.createElement('a');
  link.href='#services';link.textContent=title;
  link.onclick=()=>expandService(i);
  menu.append(link);
  const row=document.createElement('div');row.className='service';
  row.innerHTML='<button aria-controls="detail-'+i+'"><span>0'+(i+1)+'</span>'+title+'<i aria-hidden="true"></i></button>'+
    '<div class="details" id="detail-'+i+'"><p>'+detail+'</p><a class="text-link" href="#contact">Request an estimate '+arrow+'</a></div>';
  row.querySelector('button').onclick=()=>expandService(i,true);
  row.querySelector('a').onclick=()=>serviceSelect.value=title;
  $('#services-list').append(row);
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
  const id=services[i][1];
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
  $('#gallery').replaceChildren();
  projects.forEach(([title,type,photos])=>{
    if(category && category!==type) return;
    const btn=document.createElement('button');
    btn.className='card';
    btn.innerHTML='<span class="photo"><img loading="lazy" alt="" src="'+src(photos[0])+'"></span><span class="category">'+categories[type]+' &nbsp; / &nbsp; '+photos.length+' Photos</span><strong>'+title+'<svg aria-hidden="true"><use href="#up"/></svg></strong>';
    btn.onclick=()=>viewWork(title,photos);
    $('#gallery').append(btn);
  });
}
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
$$('[data-watch]').forEach(el=>el.onclick=()=>{
  activeImages=[];
  $('#viewtitle').textContent='Metal roof installation';
  $('#viewfoot').hidden=true;
  const video=document.createElement('video');
  video.controls=true;video.playsInline=true;video.poster=src('field');video.src=asset('field.mp4');
  video.setAttribute('aria-label','A roofer guides a powered tool along a metal roof seam. No dialogue.');
  screenEl.replaceChildren(video);viewer.showModal();video.play().catch(()=>{});
});
viewer.onclose=()=>{screenEl.querySelector('video')?.pause();screenEl.replaceChildren()};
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
