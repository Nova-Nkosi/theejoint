(function(){
  // 1. Load saved theme
  var currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
  } else if (currentTheme === 'alt') {
      document.documentElement.setAttribute('data-theme', 'alt');
  } else {
      document.documentElement.removeAttribute('data-theme');
  }

  var btn = document.querySelector('.hamburger');
  var overlay = document.getElementById('overlay');
  if(!btn || !overlay) return;
  
  // 2. Inject the Dossiers link
  var loginBtn = overlay.querySelector('.login-btn');
  if (loginBtn && !overlay.innerHTML.includes('dossiers.html')) {
      var newLink = document.createElement('a');
      newLink.href = 'dossiers.html';
      newLink.innerText = 'Character Files';
      overlay.insertBefore(newLink, loginBtn);
  }

  // 3. Inject the Theme Switcher
  if (!overlay.querySelector('.theme-switcher')) {
      var switcher = document.createElement('div');
      switcher.className = 'theme-switcher';
      
      var btnLight = document.createElement('button');
      btnLight.className = 'theme-btn';
      btnLight.innerHTML = '☀️ Light';
      
      var btnDark = document.createElement('button');
      btnDark.className = 'theme-btn';
      btnDark.innerHTML = '🌙 Dark';
      
      var btnAlt = document.createElement('button');
      btnAlt.className = 'theme-btn';
      btnAlt.innerHTML = '💻 Alt';

      // Highlight the active theme button
      function updateActiveClass() {
          btnLight.classList.remove('active-theme');
          btnDark.classList.remove('active-theme');
          btnAlt.classList.remove('active-theme');
          
          var theme = document.documentElement.getAttribute('data-theme');
          if (theme === 'dark') btnDark.classList.add('active-theme');
          else if (theme === 'alt') btnAlt.classList.add('active-theme');
          else btnLight.classList.add('active-theme');
      }

      // Add Click Events
      btnLight.addEventListener('click', function() {
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('theme', 'light');
          updateActiveClass();
      });
      
      btnDark.addEventListener('click', function() {
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
          updateActiveClass();
      });
      
      btnAlt.addEventListener('click', function() {
          document.documentElement.setAttribute('data-theme', 'alt');
          localStorage.setItem('theme', 'alt');
          updateActiveClass();
      });

      switcher.appendChild(btnLight);
      switcher.appendChild(btnDark);
      switcher.appendChild(btnAlt);
      overlay.appendChild(switcher);
      
      updateActiveClass(); // Set initial highlight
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