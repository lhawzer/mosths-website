// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// The Google map loads only when asked, which saves mobile data
document.querySelector('#show-map')?.addEventListener('click', (e) => {
  const box = e.target.closest('.map');
  const frame = document.createElement('iframe');
  frame.title = 'Map showing the school in Barangay Pines, Oroquieta City';
  frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(box.dataset.place) + '&output=embed';
  box.replaceChildren(frame);
  box.classList.add('on');
});

// Upcoming events, from the list in events.js
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' });
const upcoming = EVENTS
  .filter((ev) => (ev.end || ev.start) >= today)
  .sort((a, b) => a.start.localeCompare(b.start));

function formatDay(iso, options) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
}

function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}

function fullDate(ev) {
  const long = { weekday: 'short', month: 'long', day: 'numeric' };
  const first = formatDay(ev.start, long);
  return ev.end ? `${first} to ${formatDay(ev.end, long)}, ${ev.end.slice(0, 4)}` : `${first}, ${ev.start.slice(0, 4)}`;
}

document.querySelectorAll('[data-events]').forEach((list) => {
  const shown = upcoming.slice(0, Number(list.dataset.events) || undefined);
  list.replaceChildren();
  if (!shown.length) {
    add(list, 'li', 'No events are scheduled right now. Please check the school’s Facebook page for announcements.', 'none');
  }
  for (const ev of shown) {
    const item = add(list, 'li');
    const date = add(item, 'div', '', 'date');
    date.setAttribute('aria-hidden', 'true');
    add(date, 'b', formatDay(ev.start, { day: 'numeric' }));
    add(date, 'span', formatDay(ev.start, { month: 'short' }));
    const body = add(item, 'div');
    add(body, 'h3', ev.title);
    add(body, 'p', ev.start <= today ? `Happening now: ${fullDate(ev)}` : fullDate(ev), 'day');
    add(body, 'p', ev.text);
    add(body, 'p', ev.from, 'from');
  }
});

// Scroll animation: only items that start below the screen wait to be shown
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('wait', 'in');
      seen.unobserve(target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.blocks, .bars, .events li, .news li, .feature, .time li, .figs > div, .lists > div, .share, .seal').forEach((el) => {
    if (el.getClientRects().length && el.getBoundingClientRect().top < innerHeight) return;
    if (el.matches('.events li, .figs > div, .lists > div')) {
      el.style.setProperty('--i', [...el.parentNode.children].indexOf(el) % 4);
    }
    el.classList.add('wait');
    seen.observe(el);
  });
}
