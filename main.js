/* All Kind Choice Tech Ltd — site behaviour. No dependencies. */
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');

  // Mobile menu
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('nav-links');
  if (btn && menu) {
    function setMenu(open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
    }
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); btn.focus(); } });
    window.matchMedia('(min-width:861px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Screenshot slider (phone carousel)
  var sl = document.getElementById('slides');
  if (sl) {
    var dots = document.getElementById('dots'), n = sl.children.length, t;
    var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cur = function () { return Math.round(sl.scrollLeft / sl.clientWidth); };
    var go = function (i) { sl.scrollTo({ left: i * sl.clientWidth, behavior: calm ? 'auto' : 'smooth' }); };
    var mark = function () { var c = cur(); for (var k = 0; k < dots.children.length; k++) dots.children[k].className = k === c ? 'on' : ''; };
    for (var i = 0; i < n; i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', 'Show screen ' + (i + 1)); b.onclick = function () { go(i); }; dots.appendChild(b);
    })(i);
    sl.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(mark, 60); });
    document.getElementById('prev').onclick = function () { go(Math.max(0, cur() - 1)); };
    document.getElementById('next').onclick = function () { go(Math.min(n - 1, cur() + 1)); };
    sl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(n - 1, cur() + 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(0, cur() - 1)); }
    });
    mark();
  }

  // Contact form (FormSubmit AJAX endpoint; the plain HTML form still works without JS)
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    var submit = form.querySelector('button[type="submit"]');
    if (/[?&]sent=1/.test(location.search)) {
      status.className = 'form-status ok';
      status.textContent = 'Thank you. Your message has been sent and we will reply by email.';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var fd = new FormData(form);
      submit.disabled = true; var label = submit.textContent; submit.textContent = 'Sending…';
      status.className = 'form-status'; status.textContent = '';
      fetch(form.dataset.ajax, { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === 'false') throw 0; return j; }); })
        .then(function () {
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Thank you. Your message has been sent and we will reply by email.';
        })
        .catch(function () {
          status.className = 'form-status err';
          status.innerHTML = 'Sorry, the message could not be sent. Please email us directly at <a href="mailto:allkindchoicetechltd@gmail.com">allkindchoicetechltd@gmail.com</a>.';
        })
        .then(function () { submit.disabled = false; submit.textContent = label; });
    });
  }
})();
