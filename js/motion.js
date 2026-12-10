/* Scroll movement: paper is pasted in as it enters the screen and lifts off as it leaves.
   Does nothing for visitors whose device asks for reduced motion. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.classList.add("motion");

  // Cards that get pasted in. Wide ones rise without tilting.
  const TILT = ".piece, .doily, .prints li, .tile-wrap, .desk, .polaroid, .card, .kit li, .short-head, .bloom, .story, .set-name";
  const FLAT = ".long-head > *, .shows, .spread, .behind-head > *, .more, .postcard, footer";
  // Cover layers: how far each one drifts per pixel scrolled.
  const LAYERS = [[".masthead", .16], [".cover .s-sage", .1], [".cover .s-check", .05], [".figure", .03], [".note", -.06], [".p-wide", -.1], [".p-tall", -.16]]
    .map(([s, f]) => [document.querySelector(s), f]);

  let items = [], reels = [], vh = innerHeight, queued = false, counted = false, drawn = scrollY;

  // Layout position, unaffected by the movement itself, so nothing can flicker.
  const pageTop = n => { let y = 0; for (; n; n = n.offsetParent) y += n.offsetTop; return y; };

  function measure() {
    vh = innerHeight;
    const add = (sel, flat) => [...document.querySelectorAll(sel)].filter(n => n.offsetParent).map(n => {
      if (!n.classList.contains("mv")) {
        const k = [...n.parentNode.children].indexOf(n);
        n.classList.add("mv", "ahead");
        if (flat) n.classList.add("flat");
        n.style.setProperty("--s", k % 2 ? 1 : -1);
        n.style.setProperty("--d", `${(k % 5) * .07}s`);
      }
      const top = pageTop(n);
      return { n, top, end: top + n.offsetHeight };
    });
    items = [...add(TILT, false), ...add(FLAT, true)];
    reels = [...document.querySelectorAll(".reel")].filter(n => n.offsetParent).map(n => ({ n, mid: pageTop(n) + n.offsetHeight / 2 }));
    place();
  }

  function place() {
    const y = scrollY, bottom = y + vh, atEnd = bottom >= root.scrollHeight - 4;
    for (const { n, top, end } of items) {
      const c = n.classList;
      const past = end < y + 62 + vh * .07;
      if (past) { c.add("past"); c.remove("ahead"); continue; }
      c.remove("past");
      if (top < bottom - vh * .08 || atEnd) {
        c.remove("ahead");
        if (!counted && c.contains("doily")) countUp(n.querySelector(".num"));
      } else if (top > bottom - vh * .02) c.add("ahead");
    }
    if (!queued) { queued = true; requestAnimationFrame(drift); }
  }

  // Scroll-linked drift, eased so it glides to a stop.
  function drift() {
    drawn += (scrollY - drawn) * .14;
    const done = Math.abs(scrollY - drawn) < .4;
    if (done) drawn = scrollY;
    if (drawn < vh * 1.6) for (const [n, f] of LAYERS) n.style.translate = `0 ${(drawn * f).toFixed(1)}px`;
    reels.forEach(({ n, mid }, i) => {
      const x = Math.max(-1, Math.min(1, (mid - drawn - vh / 2) / vh)) * (i % 2 ? -46 : 46);
      n.style.translate = `${x.toFixed(1)}px 0`;
    });
    if (done) queued = false; else requestAnimationFrame(drift);
  }

  function countUp(n) {
    counted = true;
    const m = n.textContent.match(/^([\d.]+)(.*)$/);
    if (!m) return;
    const start = performance.now();
    (function step(now) {
      const p = Math.max(0, Math.min(1, (now - start) / 1500));
      n.textContent = p < 1 ? (m[1] * (1 - (1 - p) ** 3)).toFixed(1) + m[2] : m[0];
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  addEventListener("scroll", place, { passive: true });
  addEventListener("rendered", measure);
  new ResizeObserver(measure).observe(document.body);
  addEventListener("resize", measure);
  measure();
})();
