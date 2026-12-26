'use strict';
const nav = document.querySelector('#nav');
const burger = document.querySelector('#burger');
function menu(open) {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.onclick = () => menu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('header') || e.target.closest('a')) menu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape' && nav.classList.contains('open')) {
    menu(false);
    burger.focus();
  }
});

const gallery = document.querySelector('#photos');
const photo = gallery.querySelector('img');
let files = [], index = 0;
function move(step) {
  index = (index + step + files.length) % files.length;
  const frame = files[index];
  photo.alt = frame.textContent;
  photo.src = frame.href;
  gallery.querySelector('figcaption').textContent = frame.textContent;
  gallery.querySelector('.controls span').textContent = (index + 1) + ' / ' + files.length;
}
document.querySelectorAll('.case').forEach(project => {
  project.querySelector('.cover').onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    files = project.querySelectorAll('.case-files a');
    gallery.querySelector('h3').textContent = project.querySelector('h3').textContent;
    index = 0;
    move(0);
    gallery.showModal();
  };
});
gallery.querySelector('.prev').onclick = () => move(-1);
gallery.querySelector('.next').onclick = () => move(1);
gallery.querySelector('.exit').onclick = () => gallery.close();
gallery.onkeydown = e => {
  if (e.key==='ArrowRight') move(1);
  if (e.key==='ArrowLeft') move(-1);
};
gallery.onclick = e => {
  const rect = gallery.getBoundingClientRect();
  if (e.target===gallery && (e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)) gallery.close();
};
let start;
photo.ontouchstart = e => { start=e.touches[0]; };
photo.ontouchend = e => {
  if (!start || e.touches.length) return;
  const end=e.changedTouches[0], dx=end.clientX-start.clientX;
  if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)*2) move(dx<0?1:-1);
  start=null;
};
