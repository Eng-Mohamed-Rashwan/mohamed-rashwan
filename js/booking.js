/* =============================================
   HURGHADA TOURS — Booking Page Logic
   booking.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id'));
  const tour   = toursData.find(t => t.id === id);

  // Pre-fill tour name in the booking form if a tour was selected
  const tourSelect = document.getElementById('tourSelect');
  if (tourSelect && tour) {
    // Find the matching option and select it
    [...tourSelect.options].forEach(opt => {
      if (opt.value === String(tour.id)) opt.selected = true;
    });
  }

  // Dynamic price calculation
  const guestsInput = document.getElementById('guests');
  const priceBox    = document.getElementById('totalPrice');

  function updatePrice() {
    const selectedId = parseInt(tourSelect?.value);
    const selectedTour = toursData.find(t => t.id === selectedId);
    if (!selectedTour || !priceBox) return;
    const guests = parseInt(guestsInput?.value) || 1;
    const total  = (selectedTour.price * guests).toFixed(2);
    priceBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:.4rem">
        <span>$${selectedTour.price} × ${guests} guest${guests>1?'s':''}</span>
        <strong>$${total}</strong>
      </div>
      <small style="color:var(--clr-muted)">Includes all taxes & transfers</small>
    `;
  }

  tourSelect?.addEventListener('change', updatePrice);
  guestsInput?.addEventListener('input', updatePrice);
  updatePrice(); // run on load

  // Form submission
  const bookingForm = document.getElementById('bookingForm');
  bookingForm?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('🎉 Booking confirmed! Check your email for details.');
    setTimeout(() => { window.location.href = 'index.html'; }, 3500);
  });
});
