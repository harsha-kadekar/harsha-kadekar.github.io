// Light and dark follow the device until the reader picks one; the choice is remembered.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.mode');
  var system = matchMedia('(prefers-color-scheme: dark)');
  function dark() { return root.dataset.mode ? root.dataset.mode === 'dark' : system.matches; }
  function mark() { button.setAttribute('aria-pressed', dark()); }
  button.hidden = false;
  button.addEventListener('click', function () {
    root.dataset.mode = dark() ? 'light' : 'dark';
    localStorage.setItem('mode', root.dataset.mode);
    mark();
  });
  system.addEventListener('change', mark);
  mark();
})();
