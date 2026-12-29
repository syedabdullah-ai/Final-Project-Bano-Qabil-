document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.mobile-menu-btn'), nav=document.querySelector('.main-nav');
  if(menu&&nav)menu.addEventListener('click',()=>{let active=nav.classList.toggle('active');menu.setAttribute('aria-expanded',String(active));});
  if(window.JazminDemo)JazminDemo.refreshCount();
});
