// Shared by the service pages' phone behaviour (MbPhone, BcPhone, CpPhone).
// A pinned block: the picture on top, the words and progress marks below.
// The scroll picks the step; draw(step, before, part, ms) runs on every frame
// while the block is on screen. The layout is .m-scene in services-phone.css.
//
// words: [number, small label, name, text, what you get]; every part but the
// number and the name may be empty.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const plain = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
export const all = (sel, root) => [...(root || document).querySelectorAll(sel)];

export function pinScene({ name, words, after, art, draw, phone }) {
  const root = document.createElement("div");
  root.className = `m-scene m-scene--${name}`;
  root.style.setProperty("--n", words.length);
  root.innerHTML = '<div class="m-pin"><div class="m-art" aria-hidden="true"></div><div class="m-capt" aria-hidden="true"></div></div>';
  root.querySelector(".m-art").appendChild(art);
  const box = root.querySelector(".m-capt");
  const marks = document.createElement("div");
  marks.className = "m-steps";
  const caps = words.map(([n, kicker, title, body, get]) => {
    const c = document.createElement("div");
    c.className = "m-cap";
    c.innerHTML =
      `<div class="m-capH"><b class="m-capN"></b><div>${kicker ? '<p class="m-capK"></p>' : ""}<h3></h3></div></div>` +
      (body ? '<p class="m-capB"></p>' : "") +
      (get ? '<p class="m-capG"><span>You get</span><b></b></p>' : "");
    c.querySelector("b").textContent = n;
    c.querySelector("h3").textContent = title;
    if (kicker) c.querySelector(".m-capK").textContent = kicker;
    if (body) c.querySelector(".m-capB").textContent = body;
    if (get) c.querySelector(".m-capG b").textContent = get;
    marks.appendChild(document.createElement("i"));
    return box.appendChild(c);
  });
  box.appendChild(marks);
  after.parentNode.insertBefore(root, after.nextSibling);

  let on = -1, last = 0, raf = 0, stale = true;
  const frame = (now) => {
    raf = 0;
    if (!phone.matches) {
      last = 0;
      return;
    }
    const r = root.getBoundingClientRect();
    // off screen: hold still, but keep every part in place for when it slides in
    if (r.top > innerHeight * 0.75 || r.bottom < 0) {
      if (stale) {
        stale = false;
        draw(Math.max(0, on), on, 0, 0);
      }
      last = 0;
      return;
    }
    stale = false;
    const p = clamp(-r.top / (r.height - innerHeight), 0, 0.9999) * words.length, s = Math.floor(p), before = on;
    if (s !== on) {
      on = s;
      caps.forEach((c, k) => c.classList.toggle("is-on", k === s));
      [...marks.children].forEach((m, k) => m.classList.toggle("is-now", k === s));
    }
    draw(s, before, p - s, last ? Math.min(100, now - last) : 0);
    last = now;
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const resize = () => {
    stale = true;
    wake();
  };
  caps[0].classList.add("is-on");
  marks.firstChild.classList.add("is-now");
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  if (phone.matches) {
    stale = false;
    draw(0, -1, 0, 0); // first picture at once
  }
  wake();
  return () => {
    removeEventListener("scroll", wake);
    removeEventListener("resize", resize);
    cancelAnimationFrame(raf);
    root.remove();
  };
}
