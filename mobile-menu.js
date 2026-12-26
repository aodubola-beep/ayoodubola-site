/* Mobile menu: builds a full-screen dialog from the links already in the nav. */
(function(){
  var nav=document.querySelector('.nv2'),btn=nav&&nav.querySelector('.mb');
  if(!btn||!window.HTMLDialogElement)return;
  var root=document.documentElement,timer,d=document.createElement('dialog');
  d.className='mm';d.id='mobile-menu';d.setAttribute('aria-label','Menu');
  d.innerHTML='<button class="mm-x" type="button" aria-label="Close menu"></button><nav aria-label="Main"></nav>';
  var list=d.querySelector('nav');
  nav.querySelectorAll('a').forEach(function(a){
    var c=document.createElement('a');c.href=a.getAttribute('href');c.textContent=a.textContent;
    if(!c.hash&&c.pathname===location.pathname)c.setAttribute('aria-current','page');
    list.appendChild(c);
  });
  document.body.appendChild(d);
  btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls',d.id);

  function open(){
    clearTimeout(timer);
    if(!d.open)d.showModal();
    root.classList.add('mm-lock');btn.setAttribute('aria-expanded','true');
    d.getBoundingClientRect(); /* start from off screen so it slides */
    d.classList.add('in');
  }
  function done(){clearTimeout(timer);if(d.open)d.close()}
  function dismiss(){close(true)}
  function close(back){
    d.classList.remove('in');root.classList.remove('mm-lock');btn.setAttribute('aria-expanded','false');
    clearTimeout(timer);
    timer=setTimeout(function(){done();if(back===true)btn.focus({preventScroll:true})},matchMedia('(prefers-reduced-motion:reduce)').matches?0:380);
  }
  btn.addEventListener('click',open);
  d.querySelector('.mm-x').addEventListener('click',dismiss);
  list.addEventListener('click',function(e){if(e.target.closest('a'))close()});
  d.addEventListener('cancel',function(e){e.preventDefault();dismiss()});
  d.addEventListener('close',function(){d.classList.remove('in');root.classList.remove('mm-lock');btn.setAttribute('aria-expanded','false')});
  matchMedia('(min-width:861px)').addEventListener('change',function(e){if(e.matches)done()});
  addEventListener('pageshow',function(e){if(e.persisted)done()});
})();
