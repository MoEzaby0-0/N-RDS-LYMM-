// script.js — controls and basic animations
(function(){
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsContainer = document.getElementById('dots');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  let idx = 0;

  function createDots(){
    slides.forEach((s,i)=>{
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', 'Slide '+(i+1));
      btn.addEventListener('click', ()=>goTo(i));
      dotsContainer.appendChild(btn);
    })
  }

  function update(){
    slides.forEach((s,i)=>{
      s.classList.remove('active','prev');
      if(i===idx) s.classList.add('active');
      if(i===idx-1) s.classList.add('prev');
    })
    Array.from(dotsContainer.children).forEach((d,i)=>{
      d.classList.toggle('active', i===idx);
    })
  }

  function goTo(i){
    if(i<0) i=0;
    if(i>slides.length-1) i=slides.length-1;
    idx=i; update();
  }

  prevBtn.addEventListener('click', ()=>goTo(idx-1));
  nextBtn.addEventListener('click', ()=>goTo(idx+1));

  window.addEventListener('keydown', (e)=>{
    if(e.key==='ArrowLeft' || e.key==='ArrowUp') goTo(idx-1);
    if(e.key==='ArrowRight' || e.key==='ArrowDown') goTo(idx+1);
  });

  // simple swipe
  let startX=null;
  const slidesEl = document.getElementById('slides');
  slidesEl.addEventListener('pointerdown', (e)=>{startX=e.clientX});
  slidesEl.addEventListener('pointerup', (e)=>{
    if(startX===null) return; const dx=e.clientX-startX; startX=null;
    if(dx>50) goTo(idx-1); if(dx<-50) goTo(idx+1);
  })

  // build
  createDots(); update();

  // initial load: show first slide
  document.addEventListener('DOMContentLoaded', ()=>{
    goTo(0);
  });
})();
