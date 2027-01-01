{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, off = () => document.body.classList.contains('motion-off');

/* Branded play button in place of the browser's grey controls */
$$('.testimonial-card').forEach(c => {
  const v = $('video', c), a = document.createElement('a');
  a.href = v.dataset.video; a.target = '_blank'; a.rel = 'noopener'; a.className = 'vplay'; a.innerHTML = '<i></i>';
  a.setAttribute('aria-label', 'Watch the video testimonial from ' + $('b', c).textContent + ' (opens in a new tab)');
  v.controls = false; v.after(a);
});

/* 14 day strip in the trial card */
const rule = $('.trial-rule'); rule.insertAdjacentHTML('beforebegin', '<div class="days14" aria-hidden="true">' + '<i></i>'.repeat(14) + '</div>');

/* Expanding industry panels */
const arts = $$('#industries .industry-grid article'), open = a => arts.forEach(x => x.classList.toggle('on', x === a));
open(arts[0]);
arts.forEach(a => { a.tabIndex = 0; a.onclick = a.onfocus = () => open(a); a.onpointerenter = e => { if (e.pointerType === 'mouse') open(a); }; });

/* Process steps advance by themselves until someone picks one */
const tabs = $$('.roadmap-tabs [role=tab]'), scene = $('.roadmap-scene'); let auto = !calm, near = false, step = 0;
scene.addEventListener('pointerdown', () => auto = false); scene.addEventListener('keydown', () => auto = false);
new IntersectionObserver(e => near = e[0].isIntersecting, { threshold: .4 }).observe(scene);
setInterval(() => { if (auto && near && !off() && !document.hidden) { step = (step + 1) % tabs.length; tabs[step].click(); } }, 4200);

if (window.gsap && !calm) {
  gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(0);
  const at = (t, start = 'top 84%') => ({ scrollTrigger: { trigger: t, start, once: true } });
  const rise = (sel, trig, o = {}) => $$(trig).forEach(t => { const e = $$(sel, t); if (e.length) gsap.from(e, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', stagger: .09, clearProps: 'transform,opacity', ...o, ...at(t) }); });
  gsap.from('.hero h1,.hero .tag,.hero-desc,.hero .actions,.hero-offer,.hero .rating,.hero-callout', { y: 36, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, clearProps: 'transform,opacity' });
  $$('main h2').forEach(h => gsap.from(h, { clipPath: 'inset(0 0 100% 0)', y: 40, duration: 1.1, ease: 'power4.out', clearProps: 'all', ...at(h, 'top 90%') }));
  rise('.testimonial-card', '.screening-grid'); rise('article', '.review-stage'); rise('.metric-tile,.metric-context', '.metric-grid'); rise('.cap', '.capabilities'); rise('.client-link', '.client-links'); rise('.paid-card', '.paid-grid'); rise('article', '.creative-grid'); rise('article', '.advantage-grid'); rise('.strategy-table>div', '#strategy'); rise('.pain-list>div', '.pain'); rise('article', '.industry-grid'); rise('.blog-grid a', '#resources'); rise('li', '.checklist', { x: -20, y: 0, duration: .6 }); rise('details', '.questions', { y: 24, stagger: .04 });
  gsap.from('.days14 i', { scaleX: 0, transformOrigin: '0 50%', stagger: .08, duration: .4, ...at('.days14') });

  /* Count up, always ending on the original text */
  $$('.stat strong').forEach(s => { const n = s.firstChild, end = n.nodeValue, num = parseFloat(end.replace(/[^\d.]/g, '')), dec = end.includes('.') ? 1 : 0, o = { v: 0 }; gsap.to(o, { v: num, duration: 1.6, ease: 'power3.out', ...at(s, 'top 96%'), onUpdate: () => n.nodeValue = end.replace(/[\d.]+/, o.v.toFixed(dec)), onComplete: () => n.nodeValue = end }); });

  /* Ranking map reveals the improvement once */
  const g = $('#grid-reveal'); let used = false; g.addEventListener('pointerdown', () => used = true);
  const m = { v: 96 }; gsap.to(m, { v: 40, duration: 2, ease: 'power3.inOut', ...at('#ranking-comparison', 'top 65%'), onUpdate: () => { if (!used) { g.value = m.v; g.dispatchEvent(new Event('input')); } } });

  /* Client websites fan out from the centre */
  gsap.from('.client-frame', { y: 140, opacity: 0, rotate: 0, duration: 1.1, ease: 'power3.out', stagger: { each: .1, from: 'center' }, clearProps: 'transform,opacity', ...at('.client-stage', 'top 70%') });

  /* CRM: one enquiry travels to Booked */
  const cols = $$('.crm-columns>div'), card = $('article', cols[0]), tag = $('span', card), first = tag.textContent; card.classList.add('moving');
  const x = n => cols[n].offsetLeft - cols[0].offsetLeft;
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, scrollTrigger: { trigger: '.crm-visual', start: 'top 75%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
  const hop = (n, t) => tl.to(card, { x: () => x(n), y: -22, rotate: 3, duration: .7, ease: 'power2.inOut' }).to(card, { y: 0, rotate: 0, duration: .35, onStart: () => tag.textContent = t }).to({}, { duration: 1.3 });
  tl.to({}, { duration: 1.4 }); hop(1, 'Quote sent'); hop(2, 'Appointment'); tl.to(card, { opacity: 0, duration: .3 }).call(() => tag.textContent = first).set(card, { x: 0 }).to(card, { opacity: 1, duration: .3 });
  $('.motion-toggle').addEventListener('click', () => off() ? tl.pause() : tl.resume());
  addEventListener('load', () => ScrollTrigger.refresh());
}
}
