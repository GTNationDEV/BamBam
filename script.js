(function () {
  var btn = document.getElementById('acc-btn');
  var panel = document.getElementById('acc-panel');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
  });
})();
