/* Chopper Cafe – logika stranice */
(function () {
  const $ = s => document.querySelector(s);
  const din = n => n.toLocaleString("sr-RS").replace(/\s/g, ".") + " RSD";
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "dj").replace(/[^a-z0-9]+/g, "-");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* navigacija */
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const mbar = $(".mbar"), hero = $(".hero");
  const onScroll = () => {
    nav.classList.toggle("solid", window.scrollY > 40);
    mbar.classList.toggle("show", window.scrollY > hero.offsetHeight - 120);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    nav.classList.add("solid");
  });
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const cilj = id === "#top" ? document.body : document.querySelector(id);
    if (!cilj) return;
    e.preventDefault();
    links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
    const pomeraj = nav.offsetHeight + (parseInt(getComputedStyle(cilj).scrollMarginTop) || 0);
    const y = id === "#top" ? 0 : cilj.getBoundingClientRect().top + window.scrollY - pomeraj;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  });

  /* meni */
  const out = $("#menuOut"), cats = $("#cats");
  function cena(c) {
    if (Array.isArray(c)) return `${din(c[0])}<small>XL ${din(c[1])}</small>`;
    return din(c);
  }
  function render(which) {
    const data = which === "pice" ? MENI_PICE : MENI_HRANA;
    cats.innerHTML = ""; out.innerHTML = "";
    Object.entries(data).forEach(([naziv, k], i) => {
      const id = "m-" + slug(naziv);
      const b = document.createElement("button");
      b.className = "cat" + (i === 0 ? " active" : ""); b.textContent = naziv; b.dataset.target = id;
      b.onclick = () => document.getElementById(id).scrollIntoView({ behavior: "smooth" });
      cats.appendChild(b);

      const img = k.slika ? `<img class="mcat-img" src="img/${k.slika}-600.webp" alt="${esc(naziv)}" loading="lazy" width="600" height="400">` : "";
      out.insertAdjacentHTML("beforeend", `
        <div class="mcat" id="${id}">
          <div class="mcat-head">${img}<div><h3>${esc(naziv)}</h3>${k.napomena ? `<p class="cnote">${esc(k.napomena)}</p>` : ""}</div></div>
          <div class="items">${k.stavke.map(([n, c, o, t]) => `
            <div class="item"><h4>${esc(n)}${t ? `<span class="tag">${esc(t)}</span>` : ""}</h4>
            <div class="price">${cena(c)}</div>${o ? `<p>${esc(o)}</p>` : ""}</div>`).join("")}
          </div>
        </div>`);
    });
    observeCats();
  }
  let obs;
  function observeCats() {
    if (obs) obs.disconnect();
    obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        cats.querySelectorAll(".cat").forEach(c => {
          const on = c.dataset.target === e.target.id;
          c.classList.toggle("active", on);
          if (on) cats.scrollTo({ left: c.offsetLeft - 18, behavior: "smooth" });
        });
      });
    }, { rootMargin: "-140px 0px -60% 0px" });
    out.querySelectorAll(".mcat").forEach(m => obs.observe(m));
  }
  document.querySelectorAll(".sw").forEach(sw => sw.addEventListener("click", () => {
    document.querySelectorAll(".sw").forEach(x => { x.classList.toggle("active", x === sw); x.setAttribute("aria-selected", x === sw); });
    render(sw.dataset.meni);
    document.getElementById("meni").scrollIntoView({ behavior: "smooth" });
  }));
  render("hrana");

  /* galerija */
  const GALERIJA = [
    ["burger-klasik", "Burger Classic"], ["rebarca-mix", "Rebarca i krilca"], ["burger-chopper", "Chopper Burger"],
    ["hrskava-piletina", "Hrskava piletina"], ["chopper-mix", "Chopper mix"],
    ["pomfrit-kackavalj", "Cheese fries"], ["palacinke", "Američke palačinke"],
    ["krilca", "Krilca"], ["krompirici", "Krompirići"], ["pohovani-kackavalj", "Pohovani kačkavalj"], ["hero", "Burger sa pančetom i čedrom"], ["chopper-cinija", "Chopper činija - hrskava piletina, pomfrit, čedar i slanina"]
  ];
  const g = $("#gallery"), lb = $("#lightbox"), lbImg = lb.querySelector("img");
  g.innerHTML = GALERIJA.map(([f, a]) =>
    `<button data-full="img/${f}-1400.webp" aria-label="Uvećaj: ${esc(a)}"><img src="img/${f}-600.webp" alt="${esc(a)}" loading="lazy" width="600" height="600"></button>`).join("");
  g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    lbImg.src = b.dataset.full; lbImg.alt = b.querySelector("img").alt; lb.hidden = false;
  });
  const closeLb = () => { lb.hidden = true; lbImg.src = ""; };
  lb.addEventListener("click", e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  /* radno vreme */
  const now = new Date(), today = (now.getDay() + 6) % 7;
  const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const cur = now.getHours() * 60 + now.getMinutes();
  function otvoreno(i, t) {
    const [, o, z] = RADNO_VREME[i];
    const od = mins(o);
    const doo = mins(z) <= od ? mins(z) + 1440 : mins(z);
    return t >= od && t < doo;
  }
  const juce = (today + 6) % 7;
  const open = otvoreno(today, cur) || otvoreno(juce, cur + 1440);
  const oznacen = !otvoreno(today, cur) && otvoreno(juce, cur + 1440) ? juce : today;
  $("#hours").innerHTML = RADNO_VREME.map(([d, o, z], i) =>
    `<tr class="${i === oznacen ? "today" : ""}"><td>${d}</td><td>${o} – ${z}</td></tr>`).join("");
  const on = $("#openNow"); on.textContent = open ? "Sada otvoreno" : "Sada zatvoreno"; on.className = "open-now " + (open ? "yes" : "no");

  $("#yr").textContent = now.getFullYear();
})();
