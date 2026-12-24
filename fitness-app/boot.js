// Sets the saved light/dark theme before the first paint, so the opening screen matches the app (see index.html).
try { var t = localStorage.getItem('boot-theme'); if (t) document.documentElement.setAttribute('data-theme', t)
  var b = localStorage.getItem('boot-bg'); if (b) document.documentElement.style.setProperty('--boot', b) } catch (e) {}
