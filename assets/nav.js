(function(){
  // 1. Load saved theme
  var currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
  } else if (currentTheme === 'alt') {
      document.documentElement.setAttribute('data-theme', 'alt');
  } else if (currentTheme === 'queen') {
      document.documentElement.setAttribute('data-theme', 'queen');
  } else {
      document.documentElement.removeAttribute('data-theme');
  }

  var btn = document.querySelector('.hamburger');
  var overlay = document.getElementById('overlay');
  if(!btn || !overlay) return;
  
  // 2. Inject the Flowers Background (for Queen Mode)
  if (!document.querySelector('.bg-flowers')) {
      var flowerBg = document.createElement('div');
      flowerBg.className = 'bg-flowers';
      flowerBg.setAttribute('aria-hidden', 'true');
      
      // Using HTML entities for flowers: ✿ (Flower), ❀ (Blossom), ❁ (Rosette)
      flowerBg.innerHTML = `
        <div class="flower flower-1">✿</div>
        <div class="flower flower-2">❀</div>
        <div class="flower flower-3">❁</div>
        <div class="flower flower-4">✿</div>
        <div class="flower flower-5">❀</div>
      `;
      document.body.insertBefore(flowerBg, document.body.firstChild);
  }

  // 3. Inject the Dossiers link
  var loginBtn = overlay.querySelector('.login-btn');
  if (loginBtn && !overlay.innerHTML.includes('dossiers.html')) {
      var newLink = document.createElement('a');
      newLink.href = 'dossiers.html';
      newLink.innerText = 'Character Files';
      overlay.insertBefore(newLink, loginBtn);
  }

  // 4. Inject the Theme Switcher
  if (!overlay.querySelector('.theme-switcher')) {
      var switcher = document.createElement('div');
      switcher.className = 'theme-switcher';
      
      var btnLight = document.createElement('button');
      btnLight.className = 'theme-btn';
      btnLight.innerHTML = '[ LIGHT ]';
      
      var btnDark = document.createElement('button');
      btnDark.className = 'theme-btn';
      btnDark.innerHTML = '[ DARK ]';
      
      var btnAlt = document.createElement('button');
      btnAlt.className = 'theme-btn';
      btnAlt.innerHTML = '[ ALT ]';

      var btnQueen = document.createElement('button');
      btnQueen.className = 'theme-btn';
      btnQueen.innerHTML = '[ QUEEN ]';

      function updateActiveClass() {
          btnLight.classList.remove('active-theme');
          btnDark.classList.remove('active-theme');
          btnAlt.classList.remove('active-theme');
          btnQueen.classList.remove('active-theme');
          
          var theme = document.documentElement.getAttribute('data-theme');
          if (theme === 'dark') btnDark.classList.add('active-theme');
          else if (theme === 'alt') btnAlt.classList.add('active-theme');
          else if (theme === 'queen') btnQueen.classList.add('active-theme');
          else btnLight.classList.add('active-theme');
      }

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

      btnQueen.addEventListener('click', function() {
          document.documentElement.setAttribute('data-theme', 'queen');
          localStorage.setItem('theme', 'queen');
          updateActiveClass();
      });

      switcher.appendChild(btnLight);
      switcher.appendChild(btnDark);
      switcher.appendChild(btnAlt);
      switcher.appendChild(btnQueen);
      overlay.appendChild(switcher);
      
      updateActiveClass();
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