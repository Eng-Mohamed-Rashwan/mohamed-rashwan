/* =============================================
   HURGHADA TOURS — Details Page Logic
   details.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(window.location.search);
  const id      = parseInt(params.get('id'));
  const tour    = toursData.find(t => t.id === id);

  if (!tour) {
    document.getElementById('tourContent').innerHTML =
      '<p style="padding:4rem;text-align:center;color:var(--clr-muted)">Tour not found. <a href="tours.html" style="color:var(--clr-reef)">Browse all tours →</a></p>';
    return;
  }

  // Update page title
  document.title = `${tour.title} — Hurghada Tours`;

  // Breadcrumb
  const crumb = document.getElementById('breadcrumbTour');
  if (crumb) crumb.textContent = tour.title;

  // Fill content
  document.getElementById('tourTitle').textContent = tour.title;
  document.getElementById('tourDesc').textContent  = tour.description;
  document.getElementById('tourPrice').innerHTML   = `$${tour.price} <small>/ person</small>`;
  document.getElementById('tourRating').textContent = `⭐ ${tour.rating} (${tour.reviews} reviews)`;
  document.getElementById('tourDuration').textContent = tour.duration;
  document.getElementById('tourGroup').textContent    = tour.groupSize;
  document.getElementById('tourCategory').textContent = tour.category;

  // Main gallery image
  const mainImg = document.getElementById('mainImage');
  if (mainImg) { mainImg.src = tour.image; mainImg.alt = tour.title; }

  // Includes list
  const includesList = document.getElementById('includesList');
  if (includesList) {
    includesList.innerHTML = tour.includes.map(item => `<li>${item}</li>`).join('');
  }

  // Highlights
  const highlightsList = document.getElementById('highlightsList');
  if (highlightsList) {
    highlightsList.innerHTML = tour.highlights.map(h => `<li>${h}</li>`).join('');
  }

  // Book Now button — pass tour id to booking page
  const bookBtn = document.getElementById('bookNowBtn');
  if (bookBtn) {
    bookBtn.href = `booking.html?id=${tour.id}`;
  }
});
