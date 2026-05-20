/* =============================================
   HURGHADA TOURS — Contact Page Logic
   contact.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');

  form?.addEventListener('submit', e => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate sending
    setTimeout(() => {
      showToast('✉️ Message sent! We\'ll reply within 24 hours.');
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1200);
  });
});
