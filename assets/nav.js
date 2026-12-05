(function(){
  var btn = document.querySelector('.hamburger');
  var overlay = document.getElementById('overlay');
  if(!btn || !overlay) return;
  
  // Inject the new Dossiers link before the Login button
  var loginBtn = overlay.querySelector('.login-btn');
  if (loginBtn && !overlay.innerHTML.includes('dossiers.html')) {
      var newLink = document.createElement('a');
      newLink.href = 'dossiers.html';
      newLink.innerText = 'Character Files';
      overlay.insertBefore(newLink, loginBtn);
  }

  function setOpen(open){
    btn.setAttribute('aria-expanded', open);
    overlay.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function(){
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });
  overlay.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ setOpen(false); });
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') setOpen(false);
  });
})();