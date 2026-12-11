/* Contact form: sends to Formspree (free) with AJAX, then shows the thank-you page. */
(function () {
  var form = document.querySelector('form[name="contacto"]');
  if (!form) return;
  var thanks = form.getAttribute('data-thanks') || '/gracias/';
  if (thanks.charAt(0) !== '/' || thanks.charAt(1) === '/') thanks = '/gracias/';
  function showError() {
    var msg = form.querySelector('.form-error');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-error small center';
      msg.setAttribute('role', 'alert');
      var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
      msg.textContent = en
        ? 'Sorry, your message could not be sent. Please try again, or call or text us at 561-632-3671.'
        : 'Lo sentimos, no se pudo enviar su mensaje. Intente de nuevo, o llámenos o envíenos un mensaje de texto al 561-632-3671.';
      form.appendChild(msg);
    }
  }
  form.addEventListener('submit', function (e) {
    var hp = form.querySelector('input[name="_gotcha"]');
    if (hp && hp.value) { e.preventDefault(); window.location.href = thanks; return; }
    if (!window.fetch || !window.FormData) return; // fall back to normal form post
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '...'; }
    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (r) {
      if (r.ok) { window.location.href = thanks; }
      else { throw new Error('send failed'); }
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
      showError();
    });
  });
})();
