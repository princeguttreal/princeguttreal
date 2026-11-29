const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  const setMenu=(open)=>{
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  };
  toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('click',event=>{
    if(!nav.contains(event.target)&&!toggle.contains(event.target))setMenu(false);
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false);});
  window.addEventListener('resize',()=>{if(window.innerWidth>1050)setMenu(false);});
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

// Interactive 3D particle field: canvas-based, no external library or network dependency.
(()=>{
  const canvas=document.querySelector('.hero-3d-canvas');
  const host=document.querySelector('.hero-art');
  if(!canvas||!host)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse=window.matchMedia('(pointer: coarse)').matches;
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  let width=0,height=0,dpr=1,raf=0,active=true,pointer={x:.5,y:.5};
  const nodes=Array.from({length:coarse?34:76},(_,i)=>({
    angle:Math.random()*Math.PI*2,
    radius:.16+Math.random()*.34,
    depth:Math.random(),
    speed:(.00012+Math.random()*.00022)*(i%2?1:-1),
    size:.6+Math.random()*1.5
  }));
  const resize=()=>{
    const rect=host.getBoundingClientRect();
    dpr=Math.min(window.devicePixelRatio||1,1.7);
    width=rect.width;height=rect.height;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const draw=(time)=>{
    if(!active)return;
    ctx.clearRect(0,0,width,height);
    const cx=width*.52+(pointer.x-.5)*width*.035;
    const cy=height*.48+(pointer.y-.5)*height*.035;
    const points=nodes.map((node,i)=>{
      const angle=node.angle+(reduced?0:time*node.speed);
      const perspective=.7+node.depth*.55;
      return {x:cx+Math.cos(angle)*width*node.radius*perspective,
        y:cy+Math.sin(angle)*height*node.radius*.7*perspective,
        z:node.depth,size:node.size};
    });
    for(let i=0;i<points.length;i++){
      for(let j=i+1;j<points.length;j++){
        const a=points[i],b=points[j],dx=a.x-b.x,dy=a.y-b.y,dist=Math.hypot(dx,dy);
        if(dist<92){
          ctx.strokeStyle='rgba(224,179,79,'+((1-dist/92)*.16)+')';
          ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
    }
    points.forEach(p=>{
      ctx.beginPath();ctx.arc(p.x,p.y,p.size*(.6+p.z*.7),0,Math.PI*2);
      ctx.fillStyle=p.z>.65?'rgba(243,216,135,.78)':'rgba(201,107,61,.55)';ctx.fill();
    });
    if(!reduced)raf=requestAnimationFrame(draw);
  };
  const observer=new IntersectionObserver(entries=>{
    active=entries[0].isIntersecting;
    if(active){cancelAnimationFrame(raf);draw(performance.now());}
    else cancelAnimationFrame(raf);
  },{threshold:0});
  observer.observe(host);
  resize();
  if(!reduced)raf=requestAnimationFrame(draw);else draw(0);
  window.addEventListener('resize',resize,{passive:true});
  if(!coarse&&!reduced){
    const organic=host.querySelectorAll('.organic-form');
    host.addEventListener('pointermove',event=>{
      const rect=host.getBoundingClientRect();
      const nx=(event.clientX-rect.left)/rect.width-.5;
      const ny=(event.clientY-rect.top)/rect.height-.5;
      host.style.setProperty('--organic-x',(nx*22).toFixed(1)+'px');
      host.style.setProperty('--organic-y',(ny*18).toFixed(1)+'px');
      organic.forEach((shape,index)=>{
        shape.style.opacity=String(.46+Math.min(1,Math.hypot(nx,ny))*((index===0)?.18:.1));
      });
    },{passive:true});
    host.addEventListener('pointerleave',()=>{
      host.style.setProperty('--organic-x','0px');
      host.style.setProperty('--organic-y','0px');
      organic.forEach((shape,index)=>shape.style.opacity=['.62','.48','.36'][index]);
    },{passive:true});
  }
  if(!coarse&&!reduced){
    host.addEventListener('pointermove',event=>{
      const rect=host.getBoundingClientRect();
      pointer={x:(event.clientX-rect.left)/rect.width,y:(event.clientY-rect.top)/rect.height};
    },{passive:true});
    host.addEventListener('pointerleave',()=>pointer={x:.5,y:.5},{passive:true});
  }
})();


// 3D pointer interaction: cards gain real tilt, depth and a moving metallic highlight.
(()=>{
  const finePointer=window.matchMedia('(pointer:fine)').matches;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!finePointer||reduced)return;
  const cards=document.querySelectorAll('.audience-card,.case-card,.dev-project-card,.music-track-card,.music-price-card,.equipment-grid>div,.service-list article');
  cards.forEach(card=>{
    let frame=0;
    const reset=()=>{
      cancelAnimationFrame(frame);
      card.classList.remove('tilt-ready');
      card.style.transform='';
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    };
    card.addEventListener('pointermove',event=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        const rect=card.getBoundingClientRect();
        const px=(event.clientX-rect.left)/rect.width;
        const py=(event.clientY-rect.top)/rect.height;
        const strength=card.matches('.service-list article')?5:9;
        const ry=(px-.5)*strength;
        const rx=(.5-py)*(strength*.88);
        card.style.transform='perspective(1000px) translateY(-3px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) translateZ(5px)';
        card.style.setProperty('--tilt-x',(px*100)+'%');
        card.style.setProperty('--tilt-y',(py*100)+'%');
        card.classList.add('tilt-ready');
        frame=0;
      });
    },{passive:true});
    card.addEventListener('pointerleave',reset,{passive:true});
    card.addEventListener('pointercancel',reset,{passive:true});
  });
})();
