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
// auta: wjazd zdjęcia przy przewinięciu, kliknięcie powtarza wyjazd i wjazd
(function(){
 var ka=$$('.karta .kar');if(!ka.length||!('IntersectionObserver' in window))return;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 ka.forEach(function(k,n){k.classList.add('wjazd');k.style.setProperty('--opozn',(n%3)*0.2+'s')});
 var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('jedzie');io.unobserve(e.target)}})},{threshold:.4});
 ka.forEach(function(k){io.observe(k)});
 ka.forEach(function(k){
  var tor=$('.kar-tor',k),s0=0;
  tor.addEventListener('pointerdown',function(){s0=tor.scrollLeft});
  tor.addEventListener('click',function(){
   if(Math.abs(tor.scrollLeft-s0)>5||tor.scrollLeft>5)return;
   k.classList.toggle('jedzie',false);k.classList.toggle('znowu',false);void k.offsetWidth;k.style.setProperty('--opozn','0s');k.classList.add('znowu');
  });
 });
})();
// formularze: sprawdzenie pól, wysyłka na adres z atrybutu data-formularz (WordPress); w podglądzie bez wysyłki
$$('[data-form]').forEach(function(f){
 var t0=Date.now(),info=$('.info-form',f),btn=$('button[type=submit]',f),EP=document.body.getAttribute('data-formularz');
 function pole(n){return f.elements[n]}
 function wart(n){var p=pole(n);return p?String(p.value||'').trim():''}
 function komunikat(t,kl){info.textContent=t;info.className='info-form'+(kl?' '+kl:'')}
 $$('input,textarea,select',f).forEach(function(el){el.addEventListener('input',function(){el.removeAttribute('aria-invalid')});el.addEventListener('change',function(){el.removeAttribute('aria-invalid')})});
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var typ=wart('typ')||'kontakt',zle=[],bl=[];
  function wymagaj(n,opis){var p=pole(n);if(p&&!wart(n)){zle.push(p);bl.push(opis)}}
  if(typ==='rezerwacja'){wymagaj('skad','skąd');wymagaj('dokad','dokąd');wymagaj('data','data')}else{wymagaj('wiadomosc','wiadomość')}
  var mail=wart('email'),tel=wart('telefon');
  if(!mail&&!tel){zle.push(pole('telefon'));bl.push('telefon lub e-mail')}
  else if(mail&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)){zle.push(pole('email'));bl.push('poprawny e-mail')}
  if(tel&&tel.replace(/\D/g,'').length<7){zle.push(pole('telefon'));bl.push('poprawny numer telefonu')}
  var zg=pole('zgoda');if(zg&&!zg.checked){zle.push(zg);bl.push('zgoda na przetwarzanie danych')}
  $$('[aria-invalid]',f).forEach(function(el){el.removeAttribute('aria-invalid')});
  if(zle.length){zle.forEach(function(el){if(el)el.setAttribute('aria-invalid','true')});if(zle[0])zle[0].focus();komunikat('Uzupełnij: '+bl.join(', ')+'.','blad');return}
  if(!EP){komunikat('To podgląd strony. Po wdrożeniu formularz wyśle wiadomość na adres e-mail Taxi Londyn.');return}
  var fd=new FormData(f);fd.append('czas',String(Date.now()-t0));fd.append('strona',location.pathname);
  btn.disabled=true;komunikat('Wysyłanie...');
  fetch(EP,{method:'POST',body:fd,credentials:'same-origin'}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){return {ok:r.ok&&j.ok,j:j}})}).then(function(w){
   btn.disabled=false;
   if(w.ok){f.reset();komunikat(w.j.komunikat||'Dziękujemy, wiadomość dotarła. Odpowiemy najszybciej, jak to możliwe.','ok');info.setAttribute('tabindex','-1');info.focus()}
   else komunikat((w.j&&w.j.komunikat)||'Nie udało się wysłać. Zadzwoń albo napisz na WhatsApp: +44 7866 366 366.','blad');
  }).catch(function(){btn.disabled=false;komunikat('Nie udało się wysłać. Zadzwoń albo napisz na WhatsApp: +44 7866 366 366.','blad')});
 });
});

// pogoda w Londynie: pobierana po załadowaniu strony, zapamiętana na 20 minut, bez cookies
(function(){
 var el=$('#pogoda');if(!el||!window.fetch)return;
 var K='tl-pogoda',D=20*60*1000;
 var S='stroke="#111214" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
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
  deszcz:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><path d="M11 23.5l-1.5 4M16.5 23.5l-1.5 4M22 23.5l-1.5 4" stroke="#2F6FDB" stroke-width="1.8" stroke-linecap="round"/>',
  snieg:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><circle cx="11" cy="25" r="1.4" fill="#111214"/><circle cx="16.5" cy="27" r="1.4" fill="#111214"/><circle cx="22" cy="25" r="1.4" fill="#111214"/>',
  burza:'<path d="M9.5 20h14a5 5 0 0 0 .6-10 7 7 0 0 0-13.4 1.6A4.2 4.2 0 0 0 9.5 20z" fill="'+C+'" '+S+'/><path d="M17 21l-3 5h4l-2 4.5" fill="none" stroke="#111214" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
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
