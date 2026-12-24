// Sets the saved light/dark theme before the first paint, so the opening screen matches the app (see index.html).
try { var t = localStorage.getItem('boot-theme'); if (t) document.documentElement.setAttribute('data-theme', t) } catch (e) {}
