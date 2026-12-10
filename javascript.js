(function(){
  var btn=document.querySelector('.menu-btn'),list=document.querySelector('nav ul');
  if(btn){btn.addEventListener('click',function(){var o=list.classList.toggle('open');btn.setAttribute('aria-expanded',o)})}
  var top=document.getElementById('top');
  if(top){window.addEventListener('scroll',function(){top.style.display=window.scrollY>400?'block':'none'});
    top.addEventListener('click',function(){window.scrollTo({top:0})})}
  var fb=document.querySelectorAll('.filters button'),items=document.querySelectorAll('.resource');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
    var f=b.dataset.filter;items.forEach(function(r){r.hidden=!(f==='all'||r.dataset.cat===f)});
    var s=document.getElementById('filter-status');if(s){s.textContent='Showing '+document.querySelectorAll('.resource:not([hidden])').length+' resource(s).'}
  })});
})();
