(function () {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('email');
  const errorMessage = document.getElementById('error-message');
  const btnSubmit = document.getElementById('btn-submit');

  function showError(message) {
    errorMessage.textContent = message || 'No tienes acceso. Este correo no está registrado.';
    errorMessage.hidden = false;
    emailInput.classList.add('invalid');
    emailInput.setAttribute('aria-invalid', 'true');
  }

  function hideError() {
    errorMessage.hidden = true;
    emailInput.classList.remove('invalid');
    emailInput.removeAttribute('aria-invalid');
  }

  function normalizeEmail(email) {
    return (email || '').trim().toLowerCase();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    hideError();

    var email = normalizeEmail(emailInput.value);

    if (!email) {
      showError('Introduce tu correo electrónico.');
      emailInput.focus();
      return;
    }

    // Comprobar formato básico de email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError('Introduce un correo electrónico válido.');
      emailInput.focus();
      return;
    }

    var role = typeof USERS_MAP !== 'undefined' ? USERS_MAP[email] : undefined;
    var url = typeof ROLE_URLS !== 'undefined' && role ? ROLE_URLS[role] : undefined;

    if (!role || !url) {
      showError('No tienes acceso. Este correo no está registrado.');
      emailInput.focus();
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Redirigiendo…';
    window.location.href = url;
  });

  emailInput.addEventListener('input', hideError);
  emailInput.addEventListener('blur', function () {
    if (!errorMessage.hidden) return;
    emailInput.classList.remove('invalid');
    emailInput.removeAttribute('aria-invalid');
  });
})();
