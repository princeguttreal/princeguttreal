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
    const eventFields=document.querySelector('#event-brief-fields');
    if(eventFields)eventFields.hidden=!service.value.toLowerCase().includes('áudio');
    const message=[
      "Olá, Prince' Gutt! Vim pelo site e gostaria de conversar sobre:",
      service.value+".",
      extra?"Contexto do projeto: "+extra:"",
      service.value.includes("áudio")?("Data: "+(document.querySelector('#event-date')?.value||"a combinar")):"",
      service.value.includes("áudio")?("Local: "+(document.querySelector('#event-location')?.value||"a combinar")):"",
      service.value.includes("áudio")?("Tipo: "+(document.querySelector('#event-type')?.value||"a definir")):"",
      service.value.includes("áudio")?("Estrutura: "+(document.querySelector('#event-structure')?.value||"a informar")):"",
      "Podemos conversar sobre escopo, prazo e orçamento?"
    ].filter(Boolean).join("\n");
    link.href="https://wa.me/5521975542783?text="+encodeURIComponent(message);
  };
  service.addEventListener('change',update);
  context.addEventListener('input',update);
  ['#event-date','#event-location','#event-type','#event-structure'].forEach(selector=>document.querySelector(selector)?.addEventListener('input',update));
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


// Facade YouTube: nenhum player é carregado antes do clique/toque.
(()=>{
 const frames=[...document.querySelectorAll('#autoral .original-video-frame iframe[data-src]')];
 frames.forEach(frame=>{
  const source=frame.dataset.src||'',id=(source.match(/youtube\.com\/embed\/([^?&]+)/)||[])[1];if(!id)return;
  const button=document.createElement('button');button.type='button';button.className='video-facade';button.dataset.videoId=id;button.dataset.embedUrl=source;
  button.setAttribute('aria-label','Reproduzir: '+(frame.title||'vídeo'));button.innerHTML='<span class="video-facade-play" aria-hidden="true">▶</span><span class="video-facade-label">REPRODUZIR PRÉVIA</span>';
  frame.replaceWith(button);
 });
 const buttons=[...document.querySelectorAll('.video-facade')];
 const thumb=button=>{if(button.dataset.thumbLoaded)return;button.dataset.thumbLoaded='1';button.style.backgroundImage='linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.62)),url("https://i.ytimg.com/vi/'+button.dataset.videoId+'/hqdefault.jpg")';};
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){thumb(entry.target);observer.unobserve(entry.target);}}),{rootMargin:'180px'});buttons.forEach(button=>observer.observe(button));}
 else buttons.slice(0,4).forEach(thumb);
 buttons.forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe'),url=new URL(button.dataset.embedUrl);url.searchParams.delete('mute');url.searchParams.set('autoplay','1');url.searchParams.set('playsinline','1');frame.src=url.toString();frame.title=button.getAttribute('aria-label');frame.loading='lazy';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;button.replaceWith(frame);}));
})();

// PARTY + catálogo central: site-data.json contém os 22 cards atuais sem perda de links.
(async()=>{
 try{
  const response=await fetch('site-data.json',{cache:'no-cache'});if(!response.ok)throw new Error('site-data.json indisponível');
  const data=await response.json(),release=data.release||{},countdown=document.querySelector('[data-release-countdown]'),pending=document.querySelector('.party-presave-pending');
  if(release.presaveUrl&&pending){const link=document.createElement('a');link.className='music-release-cta';link.href=release.presaveUrl;link.target='_blank';link.rel='noopener noreferrer';link.textContent='FAZER PRÉ-SAVE ↗';pending.replaceWith(link);}
  if(countdown&&release.releaseDate){const target=new Date(release.releaseDate).getTime();if(Number.isFinite(target)){const render=()=>{const left=target-Date.now();if(left<=0){countdown.innerHTML='<span class="party-countdown-label">LANÇAMENTO</span><strong>JÁ DISPONÍVEL</strong>';return;}const units=[['DIAS',Math.floor(left/86400000)],['HORAS',Math.floor(left/3600000)%24],['MIN',Math.floor(left/60000)%60],['SEG',Math.floor(left/1000)%60]];countdown.innerHTML='<span class="party-countdown-label">CONTAGEM PARA O LANÇAMENTO</span><div class="party-countdown-units">'+units.map(([label,value])=>'<span><b>'+String(value).padStart(2,'0')+'</b><small>'+label+'</small></span>').join('')+'</div>';};render();window.setInterval(render,1000);}}
  // Eventos e cases: renderizados a partir do mesmo JSON, mantendo os 15 registros atuais.
  const eventGrid=document.querySelector('.case-grid');
  if(eventGrid&&Array.isArray(data.events)&&data.events.length){
   const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
   eventGrid.innerHTML=data.events.map((event,index)=>'<article class="case-card '+(event.featured?'case-featured':'')+'"><div class="case-visual '+esc(event.visualClass)+'"><span>'+esc(event.role)+'</span><b>'+esc(event.number)+'</b></div><div class="case-info"><div class="case-meta">'+esc(event.date)+'</div><h3>'+esc(event.title)+'</h3><p>'+esc(event.description)+'</p><div class="case-tags">'+(event.tags||[]).map(tag=>'<span>'+esc(tag)+'</span>').join('')+'</div></div></article>').join('');
  }
  // Preços: alterar os valores neste arquivo atualiza os cartões sem editar o HTML.
  const pricing=data.pricing||{};
  const assignPrice=(selector,key)=>{const element=document.querySelector(selector);if(element&&pricing[key])element.textContent=pricing[key];};
  ['siteCreation','maintenanceMonthly','annualPlan'].forEach((key,index)=>{const element=document.querySelectorAll('.dev-offer strong')[index];if(element&&pricing[key])element.textContent=pricing[key];});
  ['rightsMentoringMonthly','marketingMonthly'].forEach((key,index)=>{const element=document.querySelectorAll('.monthly-service-price strong')[index];if(element&&pricing[key])element.textContent=pricing[key];});
  const liveAudioPrice=document.querySelector('[data-price-key="liveAudio"]');if(liveAudioPrice&&pricing.liveAudio)liveAudioPrice.textContent=pricing.liveAudio;
  ['beat','recording','mixMaster','fullProduction'].forEach((key,index)=>{const element=document.querySelectorAll('.music-price-card .music-price')[index];if(element&&pricing[key])element.textContent=pricing[key];});
  // Streaming individual: só cria links quando uma URL real for informada no JSON.
  const trackCards=[...document.querySelectorAll('.original-track-card')];
  (data.tracks||[]).forEach((track,index)=>{const url=track.spotifyUrl;if(!url||!trackCards[index])return;const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='SPOTIFY ↗';trackCards[index].querySelector('.music-track-copy')?.append(link);});
  const grid=document.querySelector('.original-track-grid');
  if(grid&&Array.isArray(data.tracks)&&data.tracks.length){
   const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
   grid.innerHTML=data.tracks.map(track=>{const id=esc(track.youtubeId),title=esc(track.title),index=esc(track.index),artists=esc(track.artists||"PRINCE' GUTT"),media=id?'<button type="button" class="video-facade" data-video-id="'+id+'" data-embed-url="'+esc(track.embedUrl||('https://www.youtube.com/embed/'+id))+'" aria-label="Reproduzir: '+title+'"><span class="video-facade-play" aria-hidden="true">▶</span><span class="video-facade-label">REPRODUZIR PRÉVIA</span></button>':'<a class="music-track-thumb music-track-thumb-fallback" href="'+esc(track.youtubeUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="Ouvir '+title+' no YouTube">↗</a>';return '<article class="music-track-card original-track-card"><div class="music-track-thumb original-video-frame">'+media+'<span class="music-track-index">'+index+'</span></div><div class="music-track-copy"><span>'+artists+'</span><h3>'+title+'</h3><a href="'+esc(track.youtubeUrl)+'" target="_blank" rel="noopener noreferrer">OUVIR FAIXA <b>↗</b></a></div></article>';}).join('');
   const buttons=[...grid.querySelectorAll('.video-facade')],thumb=button=>{if(button.dataset.thumbLoaded)return;button.dataset.thumbLoaded='1';button.style.backgroundImage='linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.62)),url("https://i.ytimg.com/vi/'+button.dataset.videoId+'/hqdefault.jpg")';};
   if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){thumb(entry.target);observer.unobserve(entry.target);}}),{rootMargin:'180px'});buttons.forEach(button=>observer.observe(button));}else buttons.slice(0,4).forEach(thumb);
   buttons.forEach(button=>button.addEventListener('click',()=>{const frame=document.createElement('iframe'),url=new URL(button.dataset.embedUrl);url.searchParams.set('autoplay','1');url.searchParams.set('playsinline','1');frame.src=url.toString();frame.title=button.getAttribute('aria-label');frame.loading='lazy';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;button.replaceWith(frame);}));
  }
 }catch(error){console.warn('Configuração do catálogo não carregada; HTML de fallback preservado.',error);}
})();

// WhatsApp contextual: atualiza o texto de acordo com a seção visível.
(()=>{
 const dock=document.querySelector('.mobile-quick-cta');if(!dock||!('IntersectionObserver'in window))return;
 const labels={inicio:'um projeto',autoral:'música autoral',atuacao:'minha trajetória',solucoes:'uma solução para artista ou negócio',servicos:'serviços profissionais','portfolio-dev':'um projeto digital',producao:'produção musical','portfolio-musical':'um projeto musical',equipamentos:'operação de áudio',portfolio:'produção de evento',contato:'um orçamento'};
 const observer=new IntersectionObserver(entries=>{const entry=entries.filter(item=>item.isIntersecting).sort((x,y)=>y.intersectionRatio-x.intersectionRatio)[0];if(!entry)return;const context=labels[entry.target.id]||'um projeto';dock.href='https://wa.me/5521975542783?text='+encodeURIComponent("Olá, Prince' Gutt! Vim pelo site e gostaria de conversar sobre "+context+".");},{threshold:[.15,.35,.55],rootMargin:'-15% 0px -45% 0px'});
 document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
})();

// Cena 3D Three.js sob demanda, com fallback CSS e respeito a dispositivos modestos/reduced-motion.
(()=>{
 const canvas=document.querySelector('#hero-three-canvas'),hero=document.querySelector('.hero'),art=document.querySelector('.hero-art');if(!canvas||!hero||!art)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,weak=(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
 if(weak||!('WebGLRenderingContext'in window)){canvas.hidden=true;return;}
 const boot=async()=>{try{
  const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=6.2;const group=new THREE.Group();scene.add(group);
  const points=[];for(let i=0;i<280;i++){const a=i/280*Math.PI*2,r=1.55+Math.sin(a*7)*.12;points.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r*.64,Math.sin(a*5)*.08));}
  const geometry=new THREE.BufferGeometry().setFromPoints(points),wave=new THREE.LineLoop(geometry,new THREE.LineBasicMaterial({color:0xff8752,transparent:true,opacity:.9}));group.add(wave);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.12,.012,6,120),new THREE.MeshBasicMaterial({color:0xd8a17b,transparent:true,opacity:.55}));ring.scale.y=.68;group.add(ring);
  const positions=new Float32Array(300*3);for(let i=0;i<300;i++){const a=Math.random()*Math.PI*2,r=1.5+Math.random()*1.2;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.sin(a)*r*.65;positions[i*3+2]=(Math.random()-.5)*1.2;}
  const particleGeometry=new THREE.BufferGeometry();particleGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));group.add(new THREE.Points(particleGeometry,new THREE.PointsMaterial({color:0xffa477,size:.018,transparent:true,opacity:.7})));
  let px=0,py=0,scrollMix=0,frame=0,active=true;
  const resize=()=>{const w=Math.max(1,art.clientWidth),h=Math.max(1,art.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
  hero.addEventListener('pointermove',event=>{const rect=hero.getBoundingClientRect();px=(event.clientX-rect.left)/rect.width-.5;py=(event.clientY-rect.top)/rect.height-.5;},{passive:true});
  window.addEventListener('scroll',()=>{scrollMix=Math.min(1,Math.max(0,window.scrollY/Math.max(1,hero.offsetHeight)));},{passive:true});
  const animate=()=>{if(!active)return;group.rotation.y+=(px*.32+scrollMix*.18-group.rotation.y)*.035;group.rotation.x+=(-py*.2-group.rotation.x)*.035;if(!reduced){wave.rotation.z+=.0018;ring.rotation.z-=.0012;}renderer.render(scene,camera);frame=requestAnimationFrame(animate);};
  const visibility=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active&&!frame)animate();else if(!active&&frame){cancelAnimationFrame(frame);frame=0;}});visibility.observe(hero);
  window.addEventListener('resize',resize,{passive:true});resize();animate();
  window.addEventListener('pagehide',()=>{active=false;cancelAnimationFrame(frame);renderer.dispose();geometry.dispose();particleGeometry.dispose();},{once:true});
 }catch(error){canvas.hidden=true;console.info('Cena 3D indisponível; fallback ativado.',error);}};
 if('IntersectionObserver'in window){const loader=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){loader.disconnect();boot();}},{rootMargin:'100px'});loader.observe(hero);}else boot();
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
