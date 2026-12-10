(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  // YouTube and TikTok refuse to play inside a page opened straight from disk.
  const canEmbed = location.protocol.startsWith("http");
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };
  let lang = store.get("lang") === "th" ? "th" : "en";
  const t = (key, vars = {}) => TEXT[lang][key].replace(/\{(\w+)\}/g, (_, k) => vars[k]);

  /* ---------- Long-form ---------- */
  let show = 0, ep = 0;
  const thumb = (id, size) => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
  const title = e => e[1] || e[2];

  function poster() {
    const e = SHOWS[show].eps[ep];
    const url = `https://www.youtube.com/watch?v=${e[0]}`;
    const img = el("img", { src: thumb(e[0], "maxresdefault"), alt: "" });
    img.onerror = () => { img.onerror = null; img.src = thumb(e[0], "hqdefault"); };
    const go = el("span", { className: "go", textContent: t(canEmbed ? "play" : "watch_yt") });
    const b = el("button", { type: "button" }, img, go);
    b.setAttribute("aria-label", `${t("play")}: ${title(e)}`);
    b.onclick = play;
    $("#screen").replaceChildren(b);
    $("#nowTag").textContent = e[3];
    $("#nowTitle").textContent = title(e);
    $("#nowTitle").classList.toggle("long-title", !e[1]);
    $("#nowSub").textContent = e[1] ? e[2] : "";
    const a = $("#nowLink");
    a.href = url;
    a.textContent = t("watch_yt");
    $$("#eps button").forEach((x, i) => i === ep ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current"));
  }

  function play() {
    const e = SHOWS[show].eps[ep];
    if (!canEmbed) return void open(`https://www.youtube.com/watch?v=${e[0]}`, "_blank", "noopener");
    const f = el("iframe", {
      src: `https://www.youtube-nocookie.com/embed/${e[0]}?autoplay=1&rel=0`,
      title: title(e), allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      referrerPolicy: "strict-origin-when-cross-origin"
    });
    f.setAttribute("allowfullscreen", "");
    $("#screen").replaceChildren(f);
  }

  function renderShow() {
    $("#shows").replaceChildren(...SHOWS.map((s, i) => {
      const b = el("button", { type: "button", textContent: `${s.name} (${s.eps.length})` });
      b.setAttribute("aria-pressed", String(i === show));
      b.onclick = () => { show = i; ep = 0; renderShow(); $$("#shows button")[i].focus({ preventScroll: true }); };
      return b;
    }));
    $("#showNote").textContent = SHOWS[show].note[lang];
    $("#eps").replaceChildren(...SHOWS[show].eps.map((e, i) => {
      const b = el("button", { type: "button" },
        el("img", { src: thumb(e[0], "mqdefault"), alt: "", loading: "lazy", width: 320, height: 180 }),
        el("span", {}, el("b", { textContent: title(e) }), el("small", { textContent: e[3] })));
      b.onclick = () => {
        ep = i;
        poster();
        if (canEmbed) play();
        $("#stage").scrollIntoView({ block: "start" });
      };
      return el("li", {}, b);
    }));
    poster();
  }

  /* ---------- Short-form ---------- */
  const dialog = $("#player");
  let queue = [], at = 0;

  function openClip(list, i, label) {
    const url = `https://www.tiktok.com/@${list.handle}/video/${list.ids[i]}`;
    if (!canEmbed) return void open(url, "_blank", "noopener");
    queue = list;
    at = i;
    $("#playerFrame").replaceChildren(el("iframe", {
      src: `https://www.tiktok.com/player/v1/${list.ids[i]}?autoplay=1&rel=0&description=0&music_info=0`,
      title: label || list.name, allow: "autoplay; encrypted-media; fullscreen"
    }));
    $("#playerTitle").textContent = `${list.name}, ${t("clip", { n: i + 1, t: list.ids.length }).toLowerCase()}`;
    $("#playerLink").href = url;
    $("#prev").disabled = i === 0;
    $("#next").disabled = i === list.ids.length - 1;
    if (!dialog.open) dialog.showModal();
  }
  $("#prev").onclick = () => openClip(queue, at - 1);
  $("#next").onclick = () => openClip(queue, at + 1);
  $("#close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => $("#playerFrame").replaceChildren());
  dialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && !$("#prev").disabled) $("#prev").click();
    if (e.key === "ArrowRight" && !$("#next").disabled) $("#next").click();
  });

  const wall = { handle: WALL.handle, name: "Dr. Tang Makkaporn", ids: WALL.clips.map(c => c[0]) };

  function clip(i) {
    const [, cover, views] = WALL.clips[i];
    const b = el("button", { type: "button" },
      cover
        ? el("img", { src: `assets/clips/tt${cover}.webp`, alt: "", loading: "lazy", width: 276, height: 368 })
        : el("span", { className: "blank" }, views ? el("b", { textContent: views }) : "", el("span", { textContent: views ? t("views", { v: "" }).trim() : t("open_clip") })));
    b.setAttribute("aria-label", `${t("open_clip")} ${i + 1}${views ? `, ${t("views", { v: views })}` : ""}`);
    if (views && cover > 20) b.append(el("span", { className: "views", textContent: views })); // older covers have it printed on
    b.onclick = () => openClip(wall, i);
    return b;
  }

  // Each piece of the collage gets its own kind of frame. Numbers are positions in WALL.clips.
  const PIECES = [["stamped perf", [0]], ["film", [1, 3]], ["polaroid-piece", [2]], ["photo", [4]], ["polaroid-piece", [5]], ["photo", [6]], ["stamped perf", [7]]];

  const sheets = SETS.map(s => ({ ...s, ids: s.clips.map(c => c[0]) }));

  // How many stamps show before "View all" is set in css/style.css (".set:not(.open)").
  let wallOpen = false;
  const setOpen = SETS.map(() => false);

  function wallButton() {
    const b = $("#moreWall");
    b.textContent = wallOpen ? t("less") : t("more_wall", { n: WALL.clips.length });
    b.setAttribute("aria-expanded", String(wallOpen));
    $("#reels").hidden = !wallOpen;
  }
  $("#moreWall").onclick = () => {
    wallOpen = !wallOpen;
    wallButton();
    if (!wallOpen) $("#moreWall").scrollIntoView({ block: "center" });
  };

  function renderShort() {
    const collage = $("#collage");
    collage.querySelectorAll(".piece").forEach(p => p.remove());
    collage.prepend(...PIECES.map(([frame, ids], n) => {
      const inner = el("div", { className: frame }, ...ids.map(clip));
      if (frame === "photo") inner.append(el("span", { className: `tape${n % 2 ? " t-check" : ""}` }));
      return el("div", { className: `piece n${n + 1}` }, inner);
    }));
    const rest = WALL.clips.map((_, i) => i).slice(8);
    $("#reels").replaceChildren(...[rest.slice(0, 7), rest.slice(7, 14), rest.slice(14)].map(r => el("div", { className: "reel" }, ...r.map(clip))));
    wallButton();
    $("#sets").replaceChildren(...sheets.map((s, k) => el("div", { className: setOpen[k] ? "set open" : "set" },
      el("div", { className: "tiles" }, el("div", { className: "set-name" },
        el("h3", { textContent: s.name }),
        el("p", { textContent: t("set_n", { n: s.ids.length }) })), ...s.clips.map(([, cover, views], i) => {
        const b = el("button", { type: "button", className: "tile perf" },
          el("img", { src: `assets/clips/${cover}.webp`, alt: "", loading: "lazy", width: 219, height: 292 }));
        if (/[KM]$/.test(views)) b.append(el("span", { className: "views", textContent: views }));
        b.setAttribute("aria-label", `${s.name}, ${t("clip", { n: i + 1, t: s.ids.length })}, ${t("views", { v: views })}`);
        b.onclick = () => openClip(s, i);
        return el("div", { className: "tile-wrap" }, b);
      })), setButton(k))));
  }
  function setButton(k) {
    const b = el("button", { type: "button", className: "btn b-sage" });
    const paint = () => {
      b.textContent = setOpen[k] ? t("less") : t("more_set", { n: sheets[k].ids.length });
      b.setAttribute("aria-expanded", String(setOpen[k]));
    };
    b.onclick = () => {
      setOpen[k] = !setOpen[k];
      paint();
      const set = b.closest(".set");
      set.classList.toggle("open", setOpen[k]);
      if (!setOpen[k]) set.scrollIntoView({ block: "center" });
    };
    paint();
    return el("p", { className: "more" }, b);
  }

  const onCover = WALL.clips.findIndex(c => c[1] === 29); // the print on the front cover
  $("#coverClip").onclick = () => openClip(wall, onCover);

  /* ---------- Behind the cut: enlarge a timeline ---------- */
  const zoom = $("#zoom");
  $$("[data-zoom]").forEach(b => b.onclick = () => {
    const i = b.querySelector("img");
    $("#zoomImg").src = b.dataset.zoom;
    $("#zoomImg").alt = i.alt;
    zoom.showModal();
  });
  $("#zoomClose").onclick = () => zoom.close();
  zoom.addEventListener("click", e => { if (!e.target.closest("img, button")) zoom.close(); });

  /* ---------- Language, menu, copy ---------- */
  function setLang(l) {
    lang = l;
    store.set("lang", l);
    root.lang = l;
    $("#copied").textContent = "";
    $$("[data-t]").forEach(n => { n.textContent = t(n.dataset.t); });
    $$("[data-t-label]").forEach(n => n.setAttribute("aria-label", t(n.dataset.tLabel)));
    $$("[data-t-alt]").forEach(n => { n.alt = t(n.dataset.tAlt); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    $$("[data-zoom]").forEach(b => b.setAttribute("aria-label", `${t("zoom")}: ${b.querySelector("img").alt}`));
    renderShow();
    renderShort();
    dispatchEvent(new Event("rendered"));
    $("#coverClip").setAttribute("aria-label", `${t("open_clip")}, ${t("views", { v: WALL.clips[onCover][2] })}`);
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  const nav = $("#nav"), menu = $("#menu");
  const toggleMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); };
  menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { toggleMenu(false); menu.focus(); } });

  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const v = b.dataset.copy;
    let key = "copied";
    try { await navigator.clipboard.writeText(v); } catch { key = "copy_fail"; }
    $("#copied").textContent = t(key, { v });
  }));

  /* ---------- Scroll: current nav link ---------- */
  const spy = new IntersectionObserver(list => list.forEach(x => {
    const a = nav.querySelector(`a[href="#${x.target.id}"]`);
    if (a) x.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach(s => spy.observe(s));

  setLang(lang);
})();
