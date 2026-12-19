const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  const menuLinks=[...nav.querySelectorAll('a')];
  const setMenu=(open)=>{
    nav.classList.toggle('open',open);
    toggle.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    document.body.classList.toggle('menu-open',open);
    if(window.innerWidth<=800){
      if(open) requestAnimationFrame(()=>menuLinks[0]?.focus({preventScroll:true}));
      else if(nav.contains(document.activeElement)) toggle.focus({preventScroll:true});
    }
  };
  toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
  menuLinks.forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')setMenu(false);
  });
  window.addEventListener('resize',()=>{if(window.innerWidth>800&&toggle.getAttribute('aria-expanded')==='true')setMenu(false);});
}const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
// Hide missing portfolio assets gracefully; cards retain their designed visual fallback.
document.querySelectorAll('.case-visual img').forEach((img)=>{img.addEventListener('error',()=>{img.hidden=true;},{once:true});});


// Fluid scroll reveals: one observer, staggered entrances and reduced-motion support.
const motionTargets=document.querySelectorAll('.section-kicker,.intro-grid>*,.audience-head>*,.audience-card,.services-head>*,.service-list article,.equipment-head>*,.equipment-grid>div,.portfolio-head>*,.case-card,.contact-layout>*');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -45px 0px'});
  motionTargets.forEach((element,index)=>{
    element.classList.add('reveal');
    const group=element.parentElement;
    const siblings=[...group.children].filter(item=>item.matches('.reveal'));
    element.style.setProperty('--reveal-delay',(Math.min(siblings.length-1,4)*85)+'ms');
    revealObserver.observe(element);
  });
}else{
  motionTargets.forEach(element=>element.classList.add('is-visible'));
}


// Premium interaction layer: scroll progress, pointer lighting and subtle hero response.
(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header=document.querySelector('.site-header');
  const progress=document.createElement('div');
  progress.className='scroll-progress';
  progress.setAttribute('aria-hidden','true');
  progress.innerHTML='<span></span>';
  document.body.append(progress);
  const progressBar=progress.firstElementChild;
  let ticking=false;
  const updateScroll=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const amount=max>0?window.scrollY/max:0;
    progressBar.style.transform='scaleX('+amount+')';
    if(header)header.classList.toggle('is-scrolled',window.scrollY>24);
    topButton.classList.toggle('is-visible',window.scrollY>560);
    ticking=false;
  };
  const requestScrollUpdate=()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}};
  const topButton=document.createElement('button');
  topButton.className='back-to-top';
  topButton.type='button';
  topButton.setAttribute('aria-label','Voltar ao topo');
  topButton.textContent='↑';
  document.body.append(topButton);
  topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
  window.addEventListener('scroll',requestScrollUpdate,{passive:true});
  window.addEventListener('resize',requestScrollUpdate,{passive:true});
  updateScroll();

  if(!reduced){
    const glowCards=document.querySelectorAll('.case-card,.equipment-grid>div,.audience-card,.music-price-card,.music-track-card,.dev-project-card');
    glowCards.forEach(card=>{
      card.addEventListener('pointermove',event=>{
        const rect=card.getBoundingClientRect();
        card.style.setProperty('--pointer-x',(event.clientX-rect.left)+'px');
        card.style.setProperty('--pointer-y',(event.clientY-rect.top)+'px');
      },{passive:true});
      card.addEventListener('pointerleave',()=>{
        card.style.removeProperty('--pointer-x');
        card.style.removeProperty('--pointer-y');
      },{passive:true});
    });
    const hero=document.querySelector('.hero');
    const art=document.querySelector('.hero-art');
    if(hero&&art&&window.matchMedia('(pointer:fine)').matches){
      let frame=0;
      hero.addEventListener('pointermove',event=>{
        if(frame)return;
        frame=requestAnimationFrame(()=>{
          const rect=hero.getBoundingClientRect();
          const x=(event.clientX-rect.left)/rect.width-.5;
          const y=(event.clientY-rect.top)/rect.height-.5;
          art.style.marginLeft=(x*12)+'px';
          art.style.marginTop=(y*10)+'px';
          frame=0;
        });
      },{passive:true});
      hero.addEventListener('pointerleave',()=>{
        art.style.marginLeft='0';
        art.style.marginTop='0';
      },{passive:true});
    }
  }
})();


// Lead helper: updates a WhatsApp brief locally; nothing is sent before user confirmation.
(()=>{
  const service=document.querySelector('#lead-service');
  const context=document.querySelector('#lead-context');
  const link=document.querySelector('#lead-whatsapp');
  if(!service||!context||!link)return;
  const update=()=>{
    const extra=context.value.trim();
    const message=[
      "Olá, Prince' Gutt! Vim pelo site e gostaria de conversar sobre:",
      service.value+".",
      extra?"Contexto do projeto: "+extra:"",
      "Podemos conversar sobre escopo, prazo e orçamento?"
    ].filter(Boolean).join("\n");
    link.href="https://wa.me/5521975542783?text="+encodeURIComponent(message);
  };
  service.addEventListener('change',update);
  context.addEventListener('input',update);
  update();
})();


// Mobile conversion dock: WhatsApp action after the visitor passes the hero.
(()=>{
  if(!window.matchMedia('(max-width:800px)').matches)return;
  const dock=document.createElement('a');
  dock.className='mobile-quick-cta';
  dock.href='https://wa.me/5521975542783?text='+encodeURIComponent("Olá, Prince' Gutt! Vim pelo site e gostaria de conversar sobre um projeto.");
  dock.target='_blank';dock.rel='noopener noreferrer';
  dock.setAttribute('aria-label','Solicitar orçamento pelo WhatsApp');
  dock.innerHTML='<span>Solicitar orçamento</span><span aria-hidden="true">↗</span>';
  document.body.append(dock);
  const contact=document.querySelector('#contato');
  let contactVisible=false;
  if(contact&&'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{contactVisible=entries.some(entry=>entry.isIntersecting);update();},{threshold:.08});
    observer.observe(contact);
  }
  const update=()=>{
    const show=window.scrollY>420&&!contactVisible&&!document.body.classList.contains('menu-open');
    dock.classList.toggle('is-visible',show);
    dock.setAttribute('aria-hidden',String(!show));dock.tabIndex=show?0:-1;
  };
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});
  document.addEventListener('click',event=>{if(event.target.closest('.menu-toggle,.nav a'))requestAnimationFrame(update);});
  update();
})();


// YouTube facade: no player request and no playback until an explicit click/tap.
(()=>{
  const frames=[...document.querySelectorAll('iframe[data-src]')];
  const extractId=src=>{try{return new URL(src,window.location.href).pathname.split('/').filter(Boolean).pop()||'';}catch(_error){return '';}};
  frames.forEach(frame=>{
    const source=frame.dataset.src||'', videoId=extractId(source);
    if(!videoId)return;
    const button=document.createElement('button');
    button.type='button';button.className='video-facade';
    button.setAttribute('aria-label','Reproduzir vídeo: '+(frame.title||'vídeo'));
    button.style.setProperty('--video-thumb','url("https://i.ytimg.com/vi/'+videoId+'/hqdefault.jpg")');
    const play=document.createElement('span');play.className='video-facade-play';play.setAttribute('aria-hidden','true');play.textContent='▶';
    const hint=document.createElement('span');hint.className='video-facade-hint';hint.textContent='REPRODUZIR VÍDEO';
    button.append(play,hint);
    button.addEventListener('click',()=>{
      const player=document.createElement('iframe'), url=new URL(source,window.location.href);
      url.searchParams.delete('autoplay');url.searchParams.delete('mute');url.searchParams.set('playsinline','1');
      player.src=url.toString();player.title=frame.title||'Vídeo';player.loading='lazy';
      player.referrerPolicy='strict-origin-when-cross-origin';
      player.allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      player.allowFullscreen=true;player.className=frame.className;button.replaceWith(player);
    },{once:true});
    frame.replaceWith(button);
  });
})();


// 2027 INTERACTION — restrained pointer-driven 3D tilt for desktop cards.
// Disabled for touch-first devices and users who request reduced motion.
(()=>{
  const finePointer=window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!finePointer.matches || reducedMotion.matches) return;
  const cards=document.querySelectorAll('.case-card, .music-track-card, .music-price-card, .dev-project-card, .instagram-card');
  cards.forEach(card=>{
    let frame=0;
    card.addEventListener('pointermove',event=>{
      if(frame) cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const rect=card.getBoundingClientRect();
        if(!rect.width || !rect.height) return;
        const x=(event.clientX-rect.left)/rect.width;
        const y=(event.clientY-rect.top)/rect.height;
        card.style.setProperty('--tilt-x',((.5-y)*4).toFixed(2)+'deg');
        card.style.setProperty('--tilt-y',((x-.5)*5).toFixed(2)+'deg');
      });
    },{passive:true});
    card.addEventListener('pointerleave',()=>{
      if(frame) cancelAnimationFrame(frame);
      frame=0;
      card.style.setProperty('--tilt-x','0deg');
      card.style.setProperty('--tilt-y','0deg');
    },{passive:true});
  });
})();


// Navigation anchors: align the actual section heading below the fixed header.
(()=>{
  const headingTargets={
    inicio:"#inicio .hero h1",
    servicos:"#servicos .services-head h2",
    autoral:"#autoral .music-portfolio-head h2",
    "portfolio-dev":"#portfolio-dev .dev-portfolio-head h2",
    portfolio:"#portfolio .portfolio-head h2",
    atuacao:"#atuacao .intro-grid h2",
    contato:"#contato .contact-layout h2"
  };
  const header=document.querySelector(".site-header");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click",event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link)return;
    const id=decodeURIComponent(link.getAttribute("href").slice(1));
    const section=document.getElementById(id);
    if(!section)return;
    const selector=headingTargets[id];
    const heading=selector?document.querySelector(selector):section.querySelector(".section-kicker,h2,h1")||section;
    event.preventDefault();
    if(location.hash!=="#"+id)history.pushState(null,"","#"+id);
    const headerHeight=header?header.getBoundingClientRect().height:0;
    const top=heading.getBoundingClientRect().top+window.scrollY-headerHeight-22;
    window.scrollTo({top:Math.max(0,top),behavior:reduced?"auto":"smooth"});
  },{capture:true});
})();
