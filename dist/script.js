const menuButton=document.querySelector('.menu-toggle');const navigation=document.querySelector('.primary-nav');
if(menuButton&&navigation){menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Abrir menu':'Fechar menu');navigation.classList.toggle('is-open',!open)});navigation.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');navigation.classList.remove('is-open')}})}
function trackMarketingEvent(name,parameters={}){if(typeof window.fbq==='function')window.fbq(name==='Lead'?'track':'trackCustom',name,parameters);window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:name,...parameters})}
document.querySelectorAll('[data-wa-cta]').forEach(link=>link.addEventListener('click',()=>{const source=link.dataset.waCta||'unknown';trackMarketingEvent('OpenContact',{channel:'whatsapp',source});trackMarketingEvent('Lead',{channel:'whatsapp',source})}));
const year=document.querySelector('#year');if(year)year.textContent=String(new Date().getFullYear());

/* Inicia o vídeo sem som e oferece uma ação quando o navegador bloqueia autoplay. */
const heroVideo=document.querySelector('.hero-video');
if(heroVideo){
  heroVideo.muted=true;
  heroVideo.defaultMuted=true;
  heroVideo.playsInline=true;
  heroVideo.setAttribute('webkit-playsinline','');
  const playButton=document.createElement('button');
  playButton.type='button';
  playButton.textContent='▶ Reproduzir animação';
  playButton.setAttribute('aria-label','Reproduzir animação do polvo');
  playButton.hidden=true;
  playButton.style.cssText='position:absolute;bottom:16px;left:50%;transform:translateX(-50%);z-index:5;pointer-events:auto;cursor:pointer;padding:12px 18px;border:1px solid #74c7ff;border-radius:24px;background:#071326;color:#fff;font:600 13px system-ui;white-space:nowrap';
  heroVideo.parentElement.appendChild(playButton);
  const startHeroVideo=()=>{
    if(!heroVideo.paused)return;
    heroVideo.muted=true;
    const result=heroVideo.play();
    if(result&&typeof result.catch==='function'){
      result.catch(error=>{
        if(error.name==='NotAllowedError')playButton.hidden=false;
        else if(error.name==='NotSupportedError')heroVideo.controls=true;
      });
    }
  };
  heroVideo.addEventListener('playing',()=>{playButton.hidden=true});
  heroVideo.addEventListener('loadeddata',startHeroVideo);
  heroVideo.addEventListener('canplay',startHeroVideo);
  playButton.addEventListener('click',startHeroVideo);
  window.addEventListener('pageshow',startHeroVideo);
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible')startHeroVideo();
  });
  document.addEventListener('touchstart',startHeroVideo,{once:true,passive:true});
  document.addEventListener('pointerdown',startHeroVideo,{once:true,passive:true});
  startHeroVideo();
}
