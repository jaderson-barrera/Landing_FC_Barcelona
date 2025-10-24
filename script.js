// script.js — interacciones: toggle del menú, validación de formulario y año dinámico
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  const year = document.getElementById('year');
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('email');
  const msg = document.getElementById('form-msg');

  if (year) year.textContent = new Date().getFullYear();

  // Toggle accesible del menú (mobile)
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
      } else {
        nav.classList.add('open');
      }
    });

    // cerrar menú al seleccionar un enlace (mobile)
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Validación básica del formulario de newsletter
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = (emailInput && emailInput.value || '').trim();
      const valid = /^\S+@\S+\.\S+$/.test(email);
      if (!valid) {
        msg.textContent = 'Introduce un correo válido.';
        msg.style.color = '#b41d1d';
        return;
      }

      // Simular envío
      msg.textContent = '¡Gracias! Suscripción simulada (revisa tu correo).';
      msg.style.color = '#1b6d3a';
      emailInput.value = '';

      setTimeout(() => { msg.textContent = ''; }, 5000);
    });
  }
});