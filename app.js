(function(){
var T='https://destinoclothes.mitiendanube.com',D=document,$=function(s,c){return(c||D).querySelector(s)},$$=function(s,c){return[].slice.call((c||D).querySelectorAll(s))};
var id=function(x){return D.getElementById(x)},ic=function(n){return'<svg class="i" aria-hidden="true"><use href="#'+n+'"/></svg>'};
var pesos=function(n){return'$'+Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.')};
var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
var by={};P.forEach(function(p){by[p.id]=p});
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
$$('[data-t]').forEach(function(a){a.href=T+a.dataset.t;a.target='_blank';a.rel='noopener'});

/* intro: una vez por visita, nunca frena */
var intro=id('intro'),dentro=false;
function entrar(){if(dentro)return;dentro=true;intro.classList.add('sale');D.body.classList.remove('fijo');try{sessionStorage.dcIntro=1}catch(e){}setTimeout(function(){intro.remove()},950)}
if(D.documentElement.classList.contains('vista')||calmo){dentro=true;intro.remove()}else{D.body.classList.add('fijo');setTimeout(entrar,2300);['click','wheel','touchmove','keydown'].forEach(function(e){intro.addEventListener(e,entrar,{passive:true})});addEventListener('keydown',entrar,{once:true});addEventListener('wheel',entrar,{once:true,passive:true})}

/* barra */
var br=['20 % de descuento por transferencia','Hasta 6 cuotas sin interés','Envío gratis superando $150.000','Diseño propio, hecho en Argentina'];
var bh=br.concat(br).map(function(t){return'<span>'+t+'</span>'}).join('');
id('cinta').innerHTML='<div>'+bh+'</div><div aria-hidden="true">'+bh+'</div>';

/* despacho según la hora de Buenos Aires */
var ba=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})),dia=ba.getDay(),hh=ba.getHours(),fer=ba.getDate()===1&&ba.getMonth()===0;
var hoy=(dia>0&&dia<6&&hh<18&&!fer)?'Sale hoy comprando antes de las 18 h':'Sale el próximo día hábil';

function tarjeta(p){
 var off=p.o>p.p?Math.round((1-p.p/p.o)*100):0;
 return'<article class="tj" data-id="'+p.id+'"><div class="fw">'+(off?'<span class="off">-'+off+' %</span>':'')+
 '<button class="ico fav'+(favs.indexOf(p.id)>-1?' on':'')+'" aria-label="Guardar '+p.n+' en favoritos">'+ic('cor')+'</button>'+
 '<div class="fot">'+p.f.map(function(f,i){return'<a href="'+p.u+'" target="_blank" rel="noopener"'+(i?' tabindex="-1"':'')+'><img loading="lazy" src="img/'+p.id+'-'+f+'.webp" width="640" height="800" alt="'+(i?'':p.n)+'"></a>'}).join('')+'</div>'+
 '<div class="pun">'+p.f.map(function(f,i){return'<i'+(i?'':' class="on"')+'></i>'}).join('')+'</div>'+
 '<div class="tal"><p>Elegí tu talle</p><div>'+p.t.map(function(t){return'<button data-ta="'+t+'">'+t+'</button>'}).join('')+'</div></div>'+
 '<button class="ico mas" aria-label="Elegir talle de '+p.n+'" aria-expanded="false">'+ic('mas')+'</button></div>'+
 '<div class="inf"><h3><a href="'+p.u+'" target="_blank" rel="noopener">'+p.n+'</a></h3><p class="pr">'+pesos(p.p)+(off?'<s>'+pesos(p.o)+'</s>':'')+'</p><p class="tr">'+pesos(p.p*.8)+' <small>con transferencia</small></p><p class="cuo">6 cuotas sin interés de '+pesos(p.p/6)+'</p><p class="hoy">'+hoy+'</p></div></article>'}
var favs=(ls('dcFav')||[]).filter(function(x){return by[x]}),car=(ls('dcCar')||[]).filter(function(x){return by[x.id]});
function pone(el,ids){el.innerHTML=ids.map(function(i){return tarjeta(by[i])}).join('');$$('.fot',el).forEach(function(f){f.addEventListener('scroll',function(){var n=Math.round(f.scrollLeft/f.clientWidth);$$('.pun i',f.parentNode).forEach(function(d,i){d.classList.toggle('on',i===n)})},{passive:true})})}

id('minis').innerHTML=['o6','e1','r0'].map(function(i){var p=by[i];return'<a class="mini" href="'+p.u+'" target="_blank" rel="noopener"><img src="img/'+i+'-'+p.f[0]+'.webp" alt=""><div><b>'+p.n+'</b><span>'+pesos(p.p*.8)+' con transferencia</span></div></a>'}).join('');

/* categorías */
var C=[['camperas','Camperas','/camperas/',['o4-0','o1-1'],['o6','o1','o4','e0'],'img/cat-camperas1.webp'],['pantalones','Pantalones','/pantalones/',['e6-1','e1-0'],['e1','e6','e5','e3'],'img/e2-1.webp'],['bermudas','Bermudas','/bermudas/',['b1-0','b2-0'],['b0','b1','b2','b3'],'img/cat-bermudas1.webp'],['remeras','Remeras','/remeras1/',['r1-0','r0-0'],['r0','r1','r2','r3'],'img/r0-1.webp'],['deportivo','Deportivo','/deportivo1/',['d1-0','d0-1'],['d1','d0','d2','d3'],'img/cat-deportivo1.webp']];
id('circ').innerHTML=C.map(function(c,i){return'<button role="tab" aria-selected="'+!i+'" data-i="'+i+'"><span class="cir"><img src="img/'+c[3][0]+'.webp" alt=""><img src="img/'+c[3][1]+'.webp" alt=""></span>'+c[1]+'</button>'}).join('');
function cat(i){var c=C[i];$$('#circ button').forEach(function(b,k){b.setAttribute('aria-selected',k===i)});pone(id('cprod'),c[4]);id('cprod').scrollLeft=0;var v=id('cver');v.textContent='Ver todo en '+c[1].toLowerCase();v.href=T+c[2];v.target='_blank';v.rel='noopener'}
cat(0);id('circ').addEventListener('click',function(e){var b=e.target.closest('button');if(b)cat(+b.dataset.i)});
if(!calmo)setInterval(function(){if(!D.hidden)id('circ').classList.toggle('alt')},2600);
pone(id('ofe'),['o2','e3','b3','e2','d2','r2','e6','o6'].filter(function(i){return by[i].o>by[i].p}));
pone(id('mos'),['e2','e5','e1','o4']);

id('pfo').innerHTML=C.map(function(c,i){return'<div class="fo'+(i?'':' on')+'"><img loading="lazy" src="'+c[5]+'" alt=""></div>'}).join('');
id('pul').innerHTML=C.map(function(c,i){return'<li'+(i?'':' class="on"')+'><a href="'+T+c[2]+'" target="_blank" rel="noopener">'+c[1]+ic('fl')+'</a></li>'}).join('');
var pn=-1;function fija(i){if(i===pn)return;pn=i;$$('.fo').forEach(function(f,k){f.classList.toggle('on',k===i)});$$('#pul li').forEach(function(f,k){f.classList.toggle('on',k===i)});var b=id('pbt');b.textContent='Ver '+C[i][1].toLowerCase();b.href=T+C[i][2];b.target='_blank';b.rel='noopener'}fija(0);
$$('#pul li').forEach(function(l,i){l.addEventListener('mouseenter',function(){fija(i)})});

/* reels */
var R=[['r1','camperas','Ver camperas','o1-1'],['r3','d1','',''],['r4','camperas','Ver camperas','o4-0'],['r2','pantalones','Ver pantalones','e1-0'],['r0','remeras','Ver remeras','r0-0'],['r5','camperas','Ver camperas','o6-0']];
id('ree').innerHTML=R.map(function(r,i){var p=by[r[1]],c=C.filter(function(c){return c[0]===r[1]})[0];return'<div class="rl"><img loading="lazy" src="img/'+r[0]+'.jpg" alt=""><video data-src="v/'+r[0]+'.mp4" muted loop playsinline preload="none"></video><button data-v="'+r[0]+'" aria-label="Ver video '+(i+1)+' en grande"><span>'+ic('pla')+'</span></button><a class="pas" href="'+(p?p.u:T+c[2])+'" target="_blank" rel="noopener"><img loading="lazy" src="img/'+(p?p.id+'-0':r[3])+'.webp" alt="">'+(p?p.n:r[2])+ic('fl')+'</a></div>'}).join('');
var mod=id('mod'),mv=id('mv');
function cierraM(){mod.classList.remove('on');mv.pause();mv.removeAttribute('src');mv.load();traba()}
id('ree').addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b)return;mv.src='v/'+b.dataset.v+'.mp4';mod.classList.add('on');traba();mv.play().catch(function(){});id('mx').focus()});
mod.addEventListener('click',function(e){if(e.target===mod||e.target.closest('#mx'))cierraM()});

/* flechas */
$$('.flechas[data-f]').forEach(function(f){var c=id(f.dataset.f);f.innerHTML='<button class="ico" aria-label="Anterior">'+ic('at')+'</button><button class="ico" aria-label="Siguiente">'+ic('fl')+'</button>';var b=$$('button',f);function v(){b[0].disabled=c.scrollLeft<4;b[1].disabled=c.scrollLeft+c.clientWidth>c.scrollWidth-4}
 b.forEach(function(x,i){x.onclick=function(){c.scrollBy({left:(i?1:-1)*c.clientWidth*.75,behavior:calmo?'auto':'smooth'})}});c.addEventListener('scroll',v,{passive:true});addEventListener('resize',v);v()});

/* reseñas, comunidad, locales, preguntas */
/* reseñas: las mismas que están hoy en la tienda */
var RS=[["Bruno N.","Jean Caps","¡Estoy muy satisfecho, se convirtió en mis pantalones favoritos!","rs-bruno"],["Cristina B.","Campera DSN Cross","1000/10. ¡Quedé re enamorada de la campera! Lo recomiendo sinceramente.","rs-cristina"],["Federico G.","Campera Leverk","Excelente servicio, muy buena calidad.","rs-federico"],["Julia C.","Jean Daga","Excelente producto, muy suave la tela y cómodo. Fiel al talle, tiro medio-alto ideal.","rs-julia"],["Martina P.","Campera Leverk","Hermosas las tres camperas que compré: buena calidad, son calentitas y los estampados una locura.","rs-martina1"],["Gimena B.","Zip negro","¡Excelente producto! Llegó a tiempo. ¡Todo bárbaro!","rs-gimena"],["Tobías O.","Campera Vulturie","Nada que criticar: muy buena calidad, buen talle, cómoda y muy linda.","rs-tobias"],["Joaquín B.","Campera Leverk","¡Excelente ropa! Muy buena calidad y silueta.","rs-joaquin"],["Nahuel B.","Remera Hater","Excelente calidad, lo recomiendo 100%.","rs-nahuel"],["Mónica V.","Jean Caos","Excelente producto y calidad, lo recomiendo.","rs-monica"],["Martina P.","Campera Firecamo","Hermosa, súper calentita y fuera de lo normal.","rs-martina2"],["Jason S.","Pantalón Wester","¡Muy buenos pantalones! Excelente calidad y calce perfecto, súper recomendados.",""],["Natalia A.","Campera","Excelentes productos. Muy linda la ropa y rapidez en el envío. Volveré a comprar.",""],["Graciela R.","Jean Sakura","Mi hijo eligió el modelo, le queda muy lindo. Muy buena calidad.",""],["Claudio B.","Campera Firecamo","Muy buena campera. Excelente, muy abrigada. La recomiendo.",""],["Rodrigo","pantalon real camoo","La calidad es excelente y el servicio súper rápido. Definitivamente volvería a comprar.",""],["Claudio","campera san destiny","Muy buena campera. Excelente y abrigada, la recomiendo.",""],["Ana Castiglia","campera fulham","Hermosa campera, me encantó. Recomiendo 100% ♥️",""],["Tiago","jean itachi","Muy buena compra, recomiendo 100%.",""],["Mateo Delissio","bermuda kai","Muy buena calidad, es igual a las fotos.",""],["Cristina","campera fashiosweek","100/10, enamorada de la campera.",""],["Santiago","bermuda sakura","Detalles y calidad 100%.",""],["Samu","campera destino","La mejor campera de la web 🔥",""],["Esteban","jean bershk","Siempre compro en el local, atención 10/10.",""],["Federico","campera destino","100% recomendable.",""],["Bruno","jean raw","Las mejores prendas, acá.",""],["Matías","campera dsncross","Las camperas son top de esta marca 🔥",""]];
id('res').innerHTML=RS.map(function(r){return'<figure class="rs"><figcaption><i aria-hidden="true">'+r[0].charAt(0)+'</i><span><b>'+r[0]+'</b><small>'+r[1]+'</small></span></figcaption><div class="est" role="img" aria-label="5 de 5 estrellas">★★★★★</div><blockquote>'+r[2]+'</blockquote>'+(r[3]?'<img loading="lazy" src="img/'+r[3]+'.webp" alt="Foto de '+r[0]+' con su compra">':'')+'</figure>'}).join('');

/* carrusel que avanza solo, de a uno y en bucle */
function desliza(c,o){
 var n=c.children.length,k=Math.min(n,o.copias),i,anda=false,quieto=0,seVe=false,dedo=false;
 for(i=0;i<k;i++){var x=c.children[i].cloneNode(true);x.setAttribute('aria-hidden','true');$$('a,button',x).forEach(function(e){e.tabIndex=-1});c.appendChild(x)}
 var h=c.children;
 function paso(){return h[1].offsetLeft-h[0].offsetLeft}
 function largo(){return h[n].offsetLeft-h[0].offsetLeft}
 function salta(a){var de=a>0?0:n,en=a>0?n:0;if(o.video)for(i=0;i<k;i++){var v=$('video',h[de+i]),w=$('video',h[en+i]);if(w.src&&v.readyState)w.currentTime=v.currentTime}c.scrollLeft+=a}
 function mueve(d){
  if(anda)return;var p=paso(),W=largo();c.style.scrollSnapType='none';
  if(d>0&&c.scrollLeft>=W-2)salta(-W);if(d<0&&c.scrollLeft<p-2)salta(W);
  var a=c.scrollLeft,b=(Math.round(a/p)+d)*p,t0=0;
  if(calmo){c.scrollLeft=b;c.style.scrollSnapType='';return}
  anda=true;requestAnimationFrame(function f(t){t0=t0||t;
   var u=Math.min(1,(t-t0)/o.dura),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,vel=Math.sin(Math.PI*u);vel*=vel;
   c.scrollLeft=a+(b-a)*e;if(o.swoosh){c.style.setProperty('--sk',(-3.2*d*vel).toFixed(2)+'deg');c.style.setProperty('--sz',(1-.035*vel).toFixed(4))}
   if(u<1)requestAnimationFrame(f);else{anda=false;c.style.scrollSnapType=''}})}
 function toca(ms){quieto=Math.max(quieto,Date.now()+ms)}
 c.addEventListener('touchstart',function(){dedo=true},{passive:true});['touchend','touchcancel'].forEach(function(e){c.addEventListener(e,function(){dedo=false;toca(5000)},{passive:true})});
 c.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY))toca(5000)},{passive:true});
 c.addEventListener('mousemove',function(){toca(1800)},{passive:true});
 new IntersectionObserver(function(es){seVe=es[0].isIntersecting;if(seVe)toca(1200)},{threshold:.4}).observe(c);
 if(!calmo)setInterval(function(){if(seVe&&!D.hidden&&!dedo&&!anda&&Date.now()>quieto&&!mod.classList.contains('on')&&!c.contains(D.querySelector(':focus-visible'))){mueve(1);toca(o.cada)}},200);
 var f=$('.flechas[data-g="'+c.id+'"]');if(f){f.innerHTML='<button class="ico" aria-label="Anterior">'+ic('at')+'</button><button class="ico" aria-label="Siguiente">'+ic('fl')+'</button>';$$('button',f).forEach(function(b,j){b.onclick=function(){toca(5000);mueve(j?1:-1)}})}
}
desliza(id('ree'),{copias:6,dura:900,cada:3400,swoosh:true,video:true});
desliza(id('res'),{copias:6,dura:800,cada:3000});
var IG='https://www.instagram.com/destinoclothes.ok/';
id('com').innerHTML=['c2','c6','c8','c4','c3'].map(function(c){return'<a href="'+IG+'" target="_blank" rel="noopener" aria-label="Ver Instagram de Destino"><img loading="lazy" src="img/'+c+'.webp" alt="Cliente con ropa de Destino"></a>'}).join('')+'<a class="ig" href="'+IG+'" target="_blank" rel="noopener">'+ic('ig')+'@destinoclothes.ok<small>242 mil seguidores</small></a>';
id('loc').innerHTML=[['Obelisco','Av. Corrientes 640','Galería Central, local 14'],['Caballito','Av. Rivadavia 4975','Galería París, local 67']].map(function(l){var q=encodeURIComponent(l[1]+', Buenos Aires');return'<div class="lo rv"><div class="mapa" data-m="https://maps.google.com/maps?q='+q+'&z=16&output=embed" data-n="'+l[0]+'"></div><div class="t"><div><h3>Destino '+l[0]+'</h3><p>'+l[1]+'<br>'+l[2]+'</p></div><a class="btn ne" href="https://www.google.com/maps/dir/?api=1&destination='+q+'" target="_blank" rel="noopener">Cómo llegar</a></div></div>'}).join('');
var FQ=[['¿Cómo sé mi talle?','Cada producto dice cuánto mide el modelo y qué talle usa, y tiene su guía. Si dudás, escribinos por WhatsApp y te ayudamos.'],['¿Cuándo me llega?','Comprando antes de las 18 h se despacha en el día, de lunes a viernes. Te pasamos el seguimiento para que veas por dónde viene.'],['¿Y si no me queda?','Tenés 15 días hábiles para cambios y devoluciones. Se coordina por WhatsApp.'],['¿Cuánto ahorro con transferencia?','20 % en toda la tienda. Si preferís tarjeta, tenés hasta 6 cuotas sin interés.'],['¿Puedo probarme la ropa?','Sí, en nuestros dos locales de CABA: Obelisco y Caballito.']];
id('faq').innerHTML=FQ.map(function(f,i){return'<dt><button aria-expanded="'+!i+'" aria-controls="fq'+i+'">'+f[0]+ic('mas')+'</button></dt><dd id="fq'+i+'"'+(i?'':' class="on"')+'><div><p>'+f[1]+'</p></div></dd>'}).join('');
id('faq').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var o=b.getAttribute('aria-expanded')!=='true';$$('#faq button').forEach(function(x){var y=o&&x===b;x.setAttribute('aria-expanded',y);id(x.getAttribute('aria-controls')).classList.toggle('on',y)})});
id('nav').innerHTML=C.map(function(c){return'<a href="'+T+c[2]+'" target="_blank" rel="noopener">'+c[1]+ic('fl')+'</a>'}).join('')+[['Mi cuenta','/account/login/'],['Accesorios','/accesorios-19wys/'],['3x2 Sale','/3x2-sale-1r19w/'],['Cómo comprar','/como-comprar/'],['Cambios y devoluciones','/politica-cambio/']].map(function(c){return'<a class="s" href="'+T+c[1]+'" target="_blank" rel="noopener">'+c[0]+'</a>'}).join('')+'<a class="s" href="#locales" data-ci>Nuestros locales</a>';

/* paneles */
var ant=null;
function traba(){D.body.classList.toggle('fijo',!!$('.pan.on,#bus.on,#mod.on')||!dentro)}
function abre(n){$$('.pan.on,#bus.on').forEach(function(p){p.classList.remove('on')});ant=D.activeElement;id(n).classList.add('on');id('velo').classList.add('on');traba();if(n==='bus'){busca('');id('bq').value='';setTimeout(function(){id('bq').focus()},60)}else setTimeout(function(){var b=$('[data-ci]',id(n));b&&b.focus()},60)}
function cierra(){$$('.pan.on,#bus.on').forEach(function(p){p.classList.remove('on')});id('velo').classList.remove('on');traba();if(ant&&ant.focus)ant.focus({preventScroll:true})}
id('velo').onclick=cierra;
addEventListener('keydown',function(e){if(e.key==='Escape'){if(mod.classList.contains('on'))cierraM();else if($('.pan.on,#bus.on'))cierra();else $$('.abre').forEach(talCierra)}});
var ta;function avisa(t){var a=id('avi');a.textContent=t;a.classList.add('on');clearTimeout(ta);ta=setTimeout(function(){a.classList.remove('on')},2200)}
function talCierra(c){c.classList.remove('abre');$('.mas',c).setAttribute('aria-expanded','false')}
D.addEventListener('click',function(e){var t=e.target,b;
 if(b=t.closest('[data-ab]'))return abre(b.dataset.ab);
 if(b=t.closest('[data-ci]'))return cierra();
 if(b=t.closest('.mas')){var c=b.closest('.tj'),o=!c.classList.contains('abre');$$('.abre').forEach(talCierra);if(o){c.classList.add('abre');b.setAttribute('aria-expanded','true')}return}
 if(b=t.closest('[data-ta]')){var j=b.closest('.tj');suma(j.dataset.id,b.dataset.ta,1);talCierra(j);abre('car');return}
 if(b=t.closest('.fav')){var i=b.closest('.tj').dataset.id,k=favs.indexOf(i);k<0?favs.push(i):favs.splice(k,1);ls('dcFav',favs);pintaF();avisa(k<0?'Guardado en favoritos':'Lo sacamos de favoritos');return}
 if(b=t.closest('[data-q]')){var q=b.dataset.q.split('|');return suma(q[0],q[1],+q[2])}
 if(b=t.closest('[data-fx]')){favs=favs.filter(function(x){return x!==b.dataset.fx});ls('dcFav',favs);return pintaF()}
 if(!t.closest('.tal'))$$('.abre').forEach(talCierra)});
function suma(i,t,n){var x=car.filter(function(c){return c.id===i&&c.t===t})[0];if(x)x.n+=n;else car.push(x={id:i,t:t,n:n});if(x.n<1)car.splice(car.indexOf(x),1);ls('dcCar',car);pintaC()}
function globo(e,n){e.textContent=n||'';e.classList.toggle('on',n>0)}
function pintaC(){var s=0,n=0;car.forEach(function(c){s+=by[c.id].p*c.n;n+=c.n});globo(id('gc'),n);
 if(!n){id('cb').innerHTML='<div class="vac"><h3 class="h2" style="font-size:23px;margin-bottom:10px">Tu carrito está vacío</h3><p>Elegí una prenda y tocá el + para sumarla con tu talle.</p><button class="btn ne" data-ci>Seguir mirando</button></div>';id('cf').hidden=true;id('cf').style.display='none';return}
 var f=150000-s;id('cb').innerHTML='<div class="env"><p>'+(f>=0?'Te faltan '+pesos(Math.max(f,1))+' para el envío gratis':'Tenés envío gratis')+'</p><i style="--w:'+Math.min(100,s/1500)+'%"></i></div>'+car.map(function(c){var p=by[c.id],k=c.id+'|'+c.t+'|';return'<div class="it"><img src="img/'+c.id+'-'+p.f[0]+'.webp" alt=""><div><b>'+p.n+'</b><small>Talle '+c.t+'</small><br><span class="can"><button data-q="'+k+'-1" aria-label="Quitar uno">−</button><span>'+c.n+'</span><button data-q="'+k+'1" aria-label="Sumar uno">+</button></span></div><b>'+pesos(p.p*c.n)+'</b></div>'}).join('');
 id('cf').hidden=false;id('cf').style.display='';id('cf').innerHTML='<div><span>Subtotal</span><span>'+pesos(s)+'</span></div><div class="t"><span>Con transferencia</span><span>'+pesos(s*.8)+'</span></div><a class="btn ne" href="'+T+'/productos/" target="_blank" rel="noopener">Iniciar compra</a>'}
function pintaF(){$$('.gf').forEach(function(g){globo(g,favs.length)});$$('.tj').forEach(function(c){$('.fav',c).classList.toggle('on',favs.indexOf(c.dataset.id)>-1)});
 id('fb').innerHTML=favs.length?favs.map(function(i){var p=by[i];return'<div class="it"><img src="img/'+i+'-'+p.f[0]+'.webp" alt=""><div><a href="'+p.u+'" target="_blank" rel="noopener"><b>'+p.n+'</b></a><small>'+pesos(p.p*.8)+' con transferencia</small></div><button class="ico" data-fx="'+i+'" aria-label="Quitar">'+ic('x')+'</button></div>'}).join(''):'<div class="vac"><p>Tocá el corazón de una prenda y la guardamos acá.</p><button class="btn ne" data-ci>Seguir mirando</button></div>'}
pintaC();pintaF();
var lim=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
function busca(q){q=lim(q.trim());var l=q?P.filter(function(p){var x=lim(p.n+' '+p.c);return q.split(/\s+/).every(function(w){return x.indexOf(w)>-1})}):['o6','e6','r1','d1','b0','o1'].map(function(i){return by[i]});
 id('br').innerHTML=l.length?l.slice(0,9).map(function(p){return'<a href="'+p.u+'" target="_blank" rel="noopener"><img src="img/'+p.id+'-'+p.f[0]+'.webp" alt=""><div><b>'+p.n+'</b><small>'+pesos(p.p*.8)+' con transferencia</small></div></a>'}).join(''):'<p></p>';
 if(!l.length)id('br').firstChild.textContent='No encontramos nada con esa búsqueda. Probá con «campera» o «jean».'}
id('bq').addEventListener('input',function(){busca(this.value)});

/* hero */
var hv=id('hv'),cel=innerWidth<768,pausa=false;hv.poster=cel?'img/hero-poster-cel.jpg':'img/hero-poster.jpg';hv.src=cel?'v/hero-cel.mp4':'v/hero-pc.mp4';
function hx(){id('hp').innerHTML=ic(hv.paused?'pla':'pau');id('hp').setAttribute('aria-label',hv.paused?'Reproducir video':'Pausar video')}
hv.addEventListener('play',hx);hv.addEventListener('pause',hx);
if(!calmo)hv.play().catch(function(){});else pausa=true;
id('hp').onclick=function(){if(hv.paused){pausa=false;hv.play()}else{pausa=true;hv.pause()}};
var pin=id('pin'),hb=id('hb'),tk=false;
function pro(){if(!hv.paused&&hv.duration)hb.style.transform='scaleX('+hv.currentTime/hv.duration+')';requestAnimationFrame(pro)}if(!calmo)pro();
function sc(){tk=false;var y=scrollY;D.body.classList.toggle('baja',y>80);var lejos=y>innerHeight;if(lejos&&!hv.paused)hv.pause();else if(!lejos&&hv.paused&&!pausa)hv.play().catch(function(){});
 var r=pin.getBoundingClientRect(),h=r.height-innerHeight;if(r.top<innerHeight&&r.bottom>0)fija(Math.max(0,Math.min(C.length-1,Math.floor(-r.top/h*C.length))))}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();

/* entradas, números, videos y mapas solo al verse */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('ya');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});$$('.rv').forEach(function(x){io.observe(x)});
var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!calmo){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}else v.pause()})},{threshold:.35});$$('#ree video').forEach(function(v){vo.observe(v)});
var mo=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;mo.unobserve(e.target);var f=D.createElement('iframe');f.src=e.target.dataset.m;f.title='Mapa de Destino '+e.target.dataset.n;f.loading='lazy';e.target.appendChild(f)})},{rootMargin:'300px'});$$('.mapa').forEach(function(m){mo.observe(m)});
var no=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;no.unobserve(e.target);if(calmo)return;var b=e.target,n=+b.dataset.n,t0=performance.now();(function f(t){var k=Math.min(1,Math.max(0,(t-t0)/1300)),v=Math.round(n*(1-Math.pow(1-k,4)));b.textContent=(b.dataset.p||'')+pesos(v).slice(1);if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});$$('#num b').forEach(function(b){no.observe(b)});
})();