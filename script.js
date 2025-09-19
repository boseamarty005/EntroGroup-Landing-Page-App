// script.js - handles reveal animations on all pages, mobile nav, small UX touches
document.addEventListener('DOMContentLoaded', ()=>{

  // set year in footer(s)
  document.querySelectorAll('#year').forEach(el => el && (el.textContent = new Date().getFullYear()));

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if(toggle && navList){
    toggle.addEventListener('click', ()=> {
      if(navList.style.display === 'flex'){
        navList.style.display = 'none';
      } else {
        navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
        navList.style.position = 'absolute';
        navList.style.right = '1rem';
        navList.style.top = '64px';
        navList.style.padding = '0.8rem';
        navList.style.borderRadius = '8px';
        navList.style.boxShadow = '0 8px 30px rgba(2,6,23,0.6)';
        navList.style.background = 'linear-gradient(180deg, rgba(10,25,47,0.98), rgba(10,25,47,0.9))';
      }
    });
  }

  // IntersectionObserver for reveal animations
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        // stagger child cards
        const cards = entry.target.querySelectorAll('.reveal-card');
        cards.forEach((c, i)=> setTimeout(()=> c.classList.add('is-visible'), i*100));
        const items = entry.target.querySelectorAll('.reveal-item');
        items.forEach((it, i)=> setTimeout(()=> it.classList.add('is-visible'), i*80));
        // about image zoom
        const aboutImg = entry.target.querySelector('.about-image');
        if(aboutImg) setTimeout(()=> aboutImg.classList.add('is-visible'), 220);
        obs.unobserve(entry.target);
      }
    });
  }, {root:null, rootMargin:'0px 0px -10% 0px', threshold:0.07});

  document.querySelectorAll('.reveal-section, .reveal-left, .reveal-right').forEach(s => io.observe(s));

  // Accessibility: prefer-reduced-motion
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if(mq && mq.matches){
    document.querySelectorAll('.reveal-section, .reveal-item, .reveal-card, .reveal-left, .reveal-right').forEach(el=>{
      el.classList.add('is-visible');
    });
  }

});
