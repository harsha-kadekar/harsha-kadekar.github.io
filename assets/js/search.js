// Filters search.json as you type. Every word must match the title, topic, tags or date.
(function () {
  var input = document.getElementById('q');
  var list = document.getElementById('search-results');
  var status = document.getElementById('search-status');
  var posts = [];

  function add(parent, tag, text) {
    var node = parent.appendChild(document.createElement(tag));
    node.textContent = text;
    return node;
  }

  function show() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.textContent = '';
    status.textContent = '';
    if (!words.length) return;
    var found = posts.filter(function (p) {
      var text = [p.title, p.category, p.tags, p.date].join(' ').toLowerCase();
      return words.every(function (w) { return text.includes(w); });
    });
    status.textContent = found.length
      ? found.length + (found.length === 1 ? ' post' : ' posts')
      : 'No posts match. Try fewer or shorter words.';
    found.forEach(function (p) {
      var li = document.createElement('li');
      add(li, 'time', p.date);
      add(li, 'a', p.title).href = p.url;
      add(li, 'span', p.category).className = 'category';
      list.appendChild(li);
    });
  }

  input.value = new URLSearchParams(location.search).get('q') || '';
  input.addEventListener('input', show);
  fetch(input.dataset.index)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) { posts = data; show(); })
    .catch(function () { status.textContent = 'The post list could not be loaded. Reload the page to try again.'; });
})();
