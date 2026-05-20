/* =============================================
   HURGHADA TOURS — Tours Page Logic
   tours.js
   ============================================= */

let currentFilter = 'All';

function renderTours(data) {
  const grid = document.getElementById('toursGrid');
  if (!grid) return;

  const filtered = currentFilter === 'All'
    ? data
    : data.filter(t => t.category === currentFilter);

  grid.innerHTML = filtered.map(tour => `
    <article class="tour-card" onclick="location.href='details.html?id=${tour.id}'">
      <div class="card-img">
        <img src="${tour.image}" alt="${tour.title}" onerror="this.src='images/tours/placeholder.jpg'">
        ${tour.badge ? `<span class="card-badge">${tour.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>🕐 ${tour.duration}</span>
          <span>👥 ${tour.groupSize}</span>
        </div>
        <h3 class="card-title">${tour.title}</h3>
        <p class="card-desc">${tour.description.substring(0, 90)}…</p>
        <div class="card-footer">
          <div class="card-price">$${tour.price} <span>/ person</span></div>
          <div class="card-rating">⭐ ${tour.rating} <span style="color:var(--clr-muted);font-weight:400">(${tour.reviews})</span></div>
        </div>
      </div>
    </article>
  `).join('');
}

function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.category;
      renderTours(toursData);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTours(toursData);
  initFilters();
});
