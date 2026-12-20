// Preview only: ?theme= and ?mode= in the address, or the switcher, override the choice.
    var query = new URLSearchParams(location.search), mode = query.get('mode'), asked = query.get('theme');
    if (mode) { localStorage.setItem('mode', mode); document.documentElement.dataset.mode = mode; }
    if (asked === 'today') localStorage.removeItem('theme');
    else if (facts[asked]) localStorage.setItem('theme', asked);
    window.themeToday = pick;
    window.themeFor = themeFor;
    if (facts[localStorage.getItem('theme')]) pick = localStorage.getItem('theme');
