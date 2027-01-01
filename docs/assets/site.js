(function(){
  var t=document.getElementById('toast');
  function toast(m){if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},1800)}
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var src=document.getElementById(b.getAttribute('data-copy'));
      var text=src.value;
      function done(){toast('Template copied to clipboard')}
      function fallback(){src.hidden=false;src.select();try{document.execCommand('copy');done()}catch(e){}src.hidden=true}
      if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else{fallback()}
    });
  });
  var s=document.getElementById('search');
  if(s){s.addEventListener('input',function(){
    var q=s.value.trim().toLowerCase();var n=0;
    document.querySelectorAll('.card[data-search]').forEach(function(c){
      var ok=!q||c.getAttribute('data-search').indexOf(q)>-1;c.style.display=ok?'':'none';if(ok)n++;
    });
    var e=document.getElementById('noresults');if(e)e.style.display=n?'none':'block';
  })}
})();
