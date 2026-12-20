// The theme menu. "Today" follows the daily theme; any other choice lasts until the tab is closed.
// The script in the page head applies that choice before the page is drawn.
(function () {
  var select = document.querySelector('.theme-pick select');
  var link = document.getElementById('theme');
  var today = window.themeToday;
  if (!select || !link || !today) return;
  var chosen = '';
  function has(name) { return [].some.call(select.options, function (o) { return o.value === name; }); }
  function load() {
    try { chosen = sessionStorage.getItem('theme') || ''; } catch (e) { /* storage is blocked */ }
    if (!has(chosen)) chosen = '';
  }
  function show() {
    var href = link.getAttribute('href').replace(/[^\/]+\.css$/, (chosen || today) + '.css');
    select.value = chosen;
    if (link.getAttribute('href') === href) return;
    document.documentElement.style.background = 'var(--bg)';
    link.setAttribute('href', href);
  }
  select.parentNode.hidden = false;
  select.addEventListener('change', function () {
    chosen = select.value;
    try {
      if (chosen) sessionStorage.setItem('theme', chosen);
      else sessionStorage.removeItem('theme');
    } catch (e) { /* the choice lasts for this page only */ }
    show();
  });
  // Also runs when the back button brings back a page drawn with an earlier choice
  addEventListener('pageshow', function () { load(); show(); });
  load(); show();
})();
