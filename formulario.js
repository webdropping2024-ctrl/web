/* Formulario de edición. No envía ni guarda nada: arma un mensaje de WhatsApp con las respuestas. */
(function(){
  'use strict';
  /* t: pregunta en dos partes (cursiva + fuerte) · r: cómo sale en el resumen · m: varias respuestas · libre: texto opcional */
  var Q=[
    {t:['¿Dónde vas a','publicar?'],p:[{r:'Publico en',m:1,o:['TikTok','Instagram Reels','YouTube Shorts','YouTube (vídeo largo)']}]},
    {t:['¿Cuánto duran','tus vídeos?'],p:[{r:'Mis vídeos duran',m:1,o:['Menos de 1 minuto','De 1 a 3 minutos','De 3 a 15 minutos','De 15 a 30 minutos','Más de 30 minutos']}]},
    {t:['¿Cuántos vídeos','al mes?'],p:[{r:'Vídeos al mes',o:['De 1 a 4','De 5 a 9','De 10 a 14','15 o más','Aún no lo sé']}]},
    {t:['¿Qué quieres','mejorar?'],p:[{r:'Quiero mejorar',m:1,o:['Que enganche al principio','El ritmo','Los subtítulos','Los gráficos y animaciones','El sonido y la música','El color','Publicar más a menudo']}]},
    {t:['¿Qué estilo','te gusta?'],h:'Pega 1, 2 o 3 enlaces de vídeos con una edición que te guste. Si no tienes, sáltala.',p:[{r:'Vídeos que me gustan',libre:'https://…'}]},
    {t:['¿Qué ponemos','en la edición?'],p:[{r:'En la edición quiero',m:1,o:['Subtítulos','Gráficos animados','Zooms y transiciones','Música','Efectos de sonido','Lo que mejor funcione']},{s:'¿Y las imágenes de apoyo (B-roll)?',r:'B-roll',o:['Las pongo yo','Que las busque el editor','Sin imágenes de apoyo']}]},
    {t:['¿Qué no quieres','ver nunca?'],h:'Algo que odies en una edición: emojis, cierta música, demasiados efectos… Si te da igual, sáltala.',p:[{r:'No quiero ver',libre:'Por ejemplo: nada de emojis ni voces robóticas'}]},
    {t:['¿Cómo nos pasas','el material?'],p:[{r:'Paso el material por',m:1,o:['Google Drive','WeTransfer','WhatsApp','Otro sitio']},{s:'¿Cuándo tendrías el primer vídeo para la prueba gratis?',r:'Primer vídeo para la prueba',o:['Ya lo tengo','Esta semana','Más adelante']}]}
  ];
  var A={}, i=0, $=function(id){return document.getElementById(id)}, S=document.querySelectorAll('[data-st]');
  var tel=(window.SITE&&window.SITE.whatsapp)||'34645924696';
  function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
  function show(k){ S.forEach(function(s){ s.hidden=s.getAttribute('data-st')!==k; }); $('bar').hidden=k==='intro'; window.scrollTo(0,0); }
  function got(p){ var v=A[p.r]; return Array.isArray(v)?v.length>0:!!(v&&v.trim()); }
  function ok(q){ return q.p.every(function(p){ return p.libre||got(p); }); }
  Q.forEach(function(){ $('clips').appendChild(el('i')); });
  function bar(n){ Array.prototype.forEach.call($('clips').children,function(c,k){ c.className=k===n?'is-now':k<n?'is-done':''; }); $('num').textContent=n<Q.length?'Pregunta '+(n+1)+' de '+Q.length:'Listo'; }
  function sync(){ var q=Q[i], free=q.p.every(function(p){return p.libre}); $('next').disabled=!ok(q); $('next').textContent=free&&!q.p.some(got)?'Saltar':i===Q.length-1?'Ver resumen':'Siguiente'; }
  function draw(){
    var q=Q[i], box=$('qs'); box.replaceChildren(); show('q'); bar(i);
    var lg=el('legend'), h=el('h2','t'); h.tabIndex=-1; h.appendChild(el('span','it',q.t[0])); h.appendChild(document.createTextNode(' ')); h.appendChild(el('span','xl',q.t[1])); lg.appendChild(h); box.appendChild(lg);
    box.appendChild(el('p','q__h',q.h||(q.p[0].m?'Marca todas las que quieras.':'Marca una.')));
    q.p.forEach(function(p,k){
      if(p.s) box.appendChild(el('p','q__s',p.s));
      if(p.libre){ var ta=el('textarea'); ta.placeholder=p.libre; ta.maxLength=600; ta.value=A[p.r]||''; ta.setAttribute('aria-label',p.r); ta.oninput=function(){ A[p.r]=ta.value; sync(); }; box.appendChild(ta); return; }
      var g=el('div','ops'); g.setAttribute('role',p.m?'group':'radiogroup'); g.setAttribute('aria-label',p.s||q.t.join(' '));
      p.o.forEach(function(o){ var l=el('label','op'), c=el('input'); c.type=p.m?'checkbox':'radio'; c.name='q'+i+'_'+k; c.checked=(A[p.r]||[]).indexOf(o)>-1; c.onchange=function(){ var v=A[p.r]||[]; A[p.r]=p.m?(c.checked?v.concat(o):v.filter(function(x){return x!==o})):[o]; sync(); }; l.appendChild(c); l.appendChild(el('span',null,o)); g.appendChild(l); });
      box.appendChild(g);
    });
    sync(); h.focus({preventScroll:true});
  }
  function val(p){ var v=A[p.r]; return Array.isArray(v)?p.o.filter(function(o){return v.indexOf(o)>-1}).join(', '):(v||'').trim(); }
  function filas(){ var r=[]; Q.forEach(function(q){ q.p.forEach(function(p){ var v=val(p); if(v) r.push([p.r,v]); }); }); return r; }
  function texto(){ return 'Hola Luca, estas son mis respuestas para la edición de mis vídeos:\n\n'+filas().map(function(f){ return '*'+f[0]+':* '+f[1]; }).join('\n')+($('meet').checked?'\n\nPrefiero hablarlo también en una videollamada corta.':''); }
  function link(){ $('wa').href='https://wa.me/'+tel+'?text='+encodeURIComponent(texto()); }
  function fin(){ show('fin'); bar(Q.length); var d=$('res'); d.replaceChildren(); filas().forEach(function(f){ var r=el('div'); r.appendChild(el('dt',null,f[0])); r.appendChild(el('dd',null,f[1])); d.appendChild(r); }); $('copied').textContent=''; link(); $('finT').focus({preventScroll:true}); }
  $('go').onclick=function(){ i=0; draw(); };
  $('next').onclick=function(){ if(!ok(Q[i])) return; i++; if(i<Q.length) draw(); else fin(); };
  $('back').onclick=function(){ if(i===0) show('intro'); else { i--; draw(); } };
  $('edit').onclick=function(){ i=0; draw(); };
  $('meet').onchange=link;
  $('copy').onclick=function(){ var t=texto().replace(/\*/g,''), done=function(){ $('copied').textContent='Copiadas.'; }; if(navigator.clipboard) navigator.clipboard.writeText(t).then(done,function(){ $('copied').textContent='No se han podido copiar.'; }); };
})();
