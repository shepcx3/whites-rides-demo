(function () {
  document.documentElement.classList.add('js');

  // Fallback if a hotlinked photo fails to load: the .photo gradient shows instead
  document.querySelectorAll('.photo img').forEach(function (img) {
    function fail() { img.parentElement.classList.add('img-failed'); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) { toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); toggle.focus(); } });
  }

  // Highlight today's hours: rows are <tr data-day="0..6">, 0 = Sunday, Eastern Time
  var day;
  try {
    var name = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/Toronto' }).format(new Date());
    day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(name);
  } catch (err) { day = new Date().getDay(); }
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) { row.classList.add('today'); row.setAttribute('aria-current', 'date'); }

  // Scroll fade-ins
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Demo-only forms: <form data-demo="Thanks message">. Validates, shows the message, sends nothing.
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    var msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      form.querySelectorAll('[required]').forEach(function (field) {
        var ok = field.checkValidity();
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstBad) firstBad = field;
      });
      if (firstBad) { msg.classList.remove('success'); msg.textContent = 'Please fill in the highlighted fields.'; firstBad.focus(); return; }
      msg.classList.add('success');
      msg.textContent = form.getAttribute('data-demo');
      form.reset();
    });
  });
})();
