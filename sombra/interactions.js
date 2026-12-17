let sombraObserver;
function initSombra(root){
  sombraObserver?.disconnect();
  if(!root)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('sombra-ready');
  if(!reduced&&'IntersectionObserver' in window){
    sombraObserver=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('sombra-entered');sombraObserver.unobserve(entry.target);}
    },{threshold:.08});
    root.querySelectorAll('[data-sombra-reveal]').forEach(el=>{
      if(el.getBoundingClientRect().top>innerHeight)sombraObserver.observe(el);
    });
  }
  root.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#sombra-"]');
    if(!link)return;
    const target=root.querySelector(link.getAttribute('href'))||root;
    event.preventDefault();
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    if(target.hasAttribute('tabindex'))target.focus({preventScroll:true});
  });
  root.querySelector('[data-sombra-form]').addEventListener('submit',event=>{
    event.preventDefault();
    event.currentTarget.querySelector('.sombra-feedback').textContent='Demo: nothing was sent. Your inquiry has not been submitted or saved.';
  });
}

initSombra(document.querySelector('.sombra'));
