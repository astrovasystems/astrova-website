// Fix for a bug in the reference design: opening "Watch all testimonials" makes the page
// taller, so scroll positions must be recalculated or the CRM animation stops playing.
document.querySelectorAll('.testimonial-more').forEach((details) =>
  details.addEventListener('toggle', () => window.ScrollTrigger.refresh()),
);
