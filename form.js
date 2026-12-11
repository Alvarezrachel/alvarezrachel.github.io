/* Contact form: sends to FormSubmit (free), then shows the thank-you page. */
(function () {
  var form = document.querySelector('form[name="contacto"]');
  if (!form) return;
  var thanks = form.getAttribute('data-thanks') || '/gracias/';
  if (thanks.charAt(0) !== '/' || thanks.charAt(1) === '/') thanks = '/gracias/';
  form.addEventListener('submit', function (e) {
    var hp = form.querySelector('input[name="_honey"]');
    if (hp && hp.value) { e.preventDefault(); window.location.href = thanks; return; }
    if (!window.fetch || !window.FormData) return; // fall back to normal form post
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '...'; }
    fetch('https://formsubmit.co/ajax/rachelalvarez05@gmail.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && (j.success === true || j.success === 'true')) { window.location.href = thanks; }
      else { throw new Error('send failed'); }
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
      form.removeEventListener('submit', arguments.callee);
      form.submit(); // normal post as a fallback
    });
  });
})();
