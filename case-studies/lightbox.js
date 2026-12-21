/* Click-to-expand images. Applies to a.zoom links, img.shot, and .sx img. */
(function(){
  var sel='a.zoom, img.shot, .sx img, .zm img';
  var box=document.createElement('div');
  box.className='lbx';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.hidden=true;
  box.innerHTML='<button class="lbx-x" aria-label="Close">×</button><img alt=""><p class="lbx-c"></p>';
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(box)});
  var im=box.querySelector('img'),cap=box.querySelector('.lbx-c'),last=null;
  function open(src,alt,from){im.src=src;im.alt=alt||'';cap.textContent=alt||'';box.hidden=false;document.body.style.overflow='hidden';last=from;box.querySelector('.lbx-x').focus()}
  function close(){box.hidden=true;im.removeAttribute('src');document.body.style.overflow='';if(last)last.focus()}
  document.addEventListener('click',function(e){
    if(e.target.closest('.lbx')){if(e.target===im)return;close();return}
    var t=e.target.closest(sel);if(!t)return;
    var a=t.tagName==='A'?t:t.closest('a.zoom');
    var img=t.tagName==='IMG'?t:t.querySelector('img');
    if(!img&&!a)return;
    var src=a?a.getAttribute('href'):(img.currentSrc||img.src);
    e.preventDefault();open(src,img?img.alt:'',t);
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close()});
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll(sel).forEach(function(n){var el=n.tagName==='A'?n:(n.closest('a')?null:n);if(el){el.style.cursor='zoom-in';if(!el.hasAttribute('tabindex')&&el.tagName!=='A'){el.tabIndex=0;el.addEventListener('keydown',function(e){if(e.key==='Enter')el.click()})}}});
  });
})();
