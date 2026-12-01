(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var b=$('#burger'),m=$('#menu');
function zamknij(){m.classList.remove('otw');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Otwórz menu');document.body.style.overflow=''}
b.addEventListener('click',function(){var o=!m.classList.contains('otw');m.classList.toggle('otw',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu');document.body.style.overflow=o?'hidden':''});
$$('a',m).forEach(function(a){a.addEventListener('click',zamknij)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')zamknij()});
var mob=$('#mob'),cel=$('.hero-in')||$('.glowa-in');
if(mob&&cel&&'IntersectionObserver' in window){
 new IntersectionObserver(function(en){mob.classList.toggle('widac',!en[0].isIntersecting)},{threshold:0}).observe(cel);
}else if(mob){mob.classList.add('widac')}
$$('.rok').forEach(function(r){r.textContent=new Date().getFullYear()});
$$('[data-kar]').forEach(function(k){
 var tor=$('.kar-tor',k),fig=$$('figure',tor),lic=$('.licznik',k),i=0;
 function pokaz(){var w=tor.clientWidth||1;i=Math.round(tor.scrollLeft/w);lic.textContent=(i+1)+' / '+fig.length}
 function idz(n){i=(n+fig.length)%fig.length;tor.scrollTo({left:i*tor.clientWidth,behavior:'smooth'})}
 $$('.kar-btn',k).forEach(function(bt){bt.addEventListener('click',function(){idz(i+(+bt.dataset.p))})});
 var t;tor.addEventListener('scroll',function(){cancelAnimationFrame(t);t=requestAnimationFrame(pokaz)},{passive:true});
 tor.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();idz(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();idz(i-1)}});
 if(fig.length<2)return;
 var x0=0,s0=0,ciag=false;
 tor.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ciag=true;x0=e.clientX;s0=tor.scrollLeft;tor.classList.add('ciag');tor.setPointerCapture(e.pointerId)});
 tor.addEventListener('pointermove',function(e){if(ciag)tor.scrollLeft=s0-(e.clientX-x0)});
 function stop(e){if(!ciag)return;ciag=false;tor.classList.remove('ciag');var w=tor.clientWidth,dx=e.clientX-x0,n=Math.round(s0/w)+(dx<-40?1:dx>40?-1:0);idz(Math.max(0,Math.min(fig.length-1,n)))}
 tor.addEventListener('pointerup',stop);tor.addEventListener('pointercancel',stop);
});
$$('[data-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();$('.info-form',f).textContent='To podgląd strony. Po wdrożeniu formularz wyśle wiadomość na adres e-mail Taxi Londyn.'})});

// pogoda w Londynie: pobierana po załadowaniu strony, zapamiętana na 20 minut, bez cookies
(function(){
 var el=$('#pogoda');if(!el||!window.fetch)return;
 var K='tl-pogoda',D=20*60*1000;
 var S='stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
 var Z='#FFB000',C='#DDE1E6';
 var SL='<circle cx="16" cy="16" r="6" fill="'+Z+'" '+S+'/><path d="M16 3.5v3M16 25.5v3M3.5 16h3M25.5 16h3M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M7.2 24.8l2.1-2.1M22.7 9.3l2.1-2.1" '+S+'/>';
 var KS='<path d="M20.5 6.5a10 10 0 1 0 5 15.5 8 8 0 0 1-5-15.5z" fill="#FFE08A" '+S+'/>';
 var CH='<path d="M9.5 25h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 25z" fill="'+C+'" '+S+'/>';
 var MS='<circle cx="11.5" cy="11" r="5" fill="'+Z+'" '+S+'/><path d="M11.5 2.5v2M3 11h2M5.5 5l1.4 1.4M17.5 5l-1.4 1.4" '+S+'/>';
 var IK={
  slonce:SL, ksiezyc:KS,
  przejasnienia:MS+'<path d="M11.5 27h13a4.6 4.6 0 0 0 .5-9.2 6.4 6.4 0 0 0-12.3 1.5A3.9 3.9 0 0 0 11.5 27z" fill="'+C+'" '+S+'/>',
  chmury:CH,
  mgla:'<path d="M5 12h22M7 17h18M5 22h22M9 27h14" '+S+'/>',
  deszcz:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><path d="M11 23.5l-1.5 4M16.5 23.5l-1.5 4M22 23.5l-1.5 4" stroke="#8EC5FF" stroke-width="1.8" stroke-linecap="round"/>',
  snieg:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><circle cx="11" cy="25" r="1.4" fill="currentColor"/><circle cx="16.5" cy="27" r="1.4" fill="currentColor"/><circle cx="22" cy="25" r="1.4" fill="currentColor"/>',
  burza:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><path d="M17 21l-3 5h4l-2 4.5" fill="none" stroke="#FFB000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
 };
 var OP={slonce:'słonecznie',ksiezyc:'bezchmurnie',przejasnienia:'przejaśnienia',chmury:'pochmurno',mgla:'mgła',deszcz:'deszcz',snieg:'śnieg',burza:'burza'};
 function zKodu(k,dzien){ // kody pogody WMO
  if(k===0||k===1)return dzien?'slonce':'ksiezyc';
  if(k===2)return dzien?'przejasnienia':'chmury';
  if(k===3)return 'chmury';
  if(k===45||k===48)return 'mgla';
  if((k>=71&&k<=77)||k===85||k===86)return 'snieg';
  if(k>=95)return 'burza';
  if(k>=51)return 'deszcz';
  return 'chmury';
 }
 function pokaz(d){
  if(!d||typeof d.t!=='number'||!IK[d.i])return;
  var t=Math.round(d.t);if(t===0)t=0;
  $('.pg-ik',el).innerHTML='<svg viewBox="0 0 32 32">'+IK[d.i]+'</svg>';
  $('.pg-t b',el).textContent=t+'°C';
  el.title='Pogoda w Londynie teraz: '+t+'°C, '+OP[d.i];
  el.setAttribute('aria-label',el.title);el.setAttribute('role','img');
  el.classList.add('jest');
 }
 var z=null;try{z=JSON.parse(localStorage.getItem(K))}catch(e){}
 if(z&&Date.now()-z.ts<D){pokaz(z);return}
 function pobierz(){
  var ac=window.AbortController?new AbortController():null;if(ac)setTimeout(function(){ac.abort()},6000);
  fetch(el.getAttribute('data-src'),{signal:ac?ac.signal:undefined,credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
   var d=j&&j.current?{t:j.current.temperature_2m,i:zKodu(j.current.weather_code,j.current.is_day===1)}:j;
   if(!d||typeof d.t!=='number')return;
   d={t:d.t,i:d.i,ts:Date.now()};pokaz(d);try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}
  }).catch(function(){if(z)pokaz(z)});
 }
 if(document.readyState==='complete')setTimeout(pobierz,300);else window.addEventListener('load',function(){setTimeout(pobierz,300)});
})();
})();
