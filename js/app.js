(() => {
  const grade = document.getElementById("grade");
  const searchInput = document.getElementById("search");
  const filtersNav = document.getElementById("filters");
  const counter = document.getElementById("counter");
  const empty = document.getElementById("empty");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  let gameFrame = document.getElementById("gameFrame");
  let loadingTimer;
  let modalTrigger;
  const embedLoading = document.getElementById("embedLoading");
  const embedFallback = document.getElementById("embedFallback");
  const emuList = document.getElementById("emuList");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  const closeBtn = document.getElementById("closeBtn");
  const archiveLink = document.getElementById("archiveLink");
  const coinBtn = document.getElementById("coinBtn");
  const coinScreen = document.querySelector(".coin-slot-screen");

  let state = { cat: "all", query: "" };

  function catLabel(cat) {
    return CATEGORIES[cat] ? CATEGORIES[cat].label : cat;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function searchKey(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  }

  function filteredGames() {
    const q = searchKey(state.query);
    return GAMES.filter((game) => {
      const matchesCat = state.cat === "all" || game.cat === state.cat;
      const haystack = searchKey(`${game.title} ${catLabel(game.cat)} ${game.year}`);
      const matchesQuery = q === "" || haystack.includes(q);
      return matchesCat && matchesQuery;
    });
  }

  function renderCards() {
    const list = filteredGames();
    grade.innerHTML = list.map((game) => {
      const color = CATEGORIES[game.cat].color;
      const label = catLabel(game.cat);
      const archiveUrl = `https://archive.org/details/${game.item}`;
      return `
        <article class="card" data-cat="${game.cat}">
          <div class="card-top">
            <h3 class="card-title">${escapeHtml(game.title)}</h3>
            <span class="card-year">${game.year}</span>
          </div>
          <span class="card-badge">${label}</span>
          <div class="card-controls">
            <button type="button" class="btn-arcade" data-play="${game.item}" data-title="${escapeHtml(game.title)}" data-year="${game.year}" data-cat="${game.cat}" style="--cat-color:${color}">
              ▶ JOGAR
            </button>
            <div class="card-actions">
              <a href="${archiveUrl}" target="_blank" rel="noopener">Detalhes</a>
              <span style="color:${color}">${game.item}</span>
            </div>
          </div>
        </article>`;
    }).join("");

    counter.innerHTML = `<strong>${list.length}</strong> JOGO${list.length === 1 ? "" : "S"} NA TELA`;
    empty.hidden = list.length !== 0;
  }

  function updateActiveFilter() {
    filtersNav.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip.dataset.cat === state.cat;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  filtersNav.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.cat = chip.dataset.cat;
    updateActiveFilter();
    renderCards();
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderCards();
  });

  function renderEmuBar(game) {
    const options = [{ label: "Arcade · Archive.org (MAME)", item: game.item }]
      .concat(game.alts || []);
    emuList.innerHTML = options.map((opt, i) => `
      <button type="button" class="emu-chip${i === 0 ? " is-active" : ""}" data-item="${opt.item}" aria-pressed="${i === 0 ? "true" : "false"}">
        ${escapeHtml(opt.label)}
      </button>`).join("");
  }

  function resetEmulator() {
    clearTimeout(loadingTimer);
    const nextFrame = gameFrame.cloneNode(false);
    nextFrame.removeAttribute("src");
    gameFrame.replaceWith(nextFrame);
    gameFrame = nextFrame;
    embedLoading.hidden = true;
    embedFallback.hidden = true;
    return nextFrame;
  }

  function loadEmulator(item) {
    const frame = gameFrame.cloneNode(false);
    clearTimeout(loadingTimer);
    embedLoading.hidden = false;
    embedFallback.hidden = true;
    frame.addEventListener("load", () => {
      if (frame !== gameFrame || modalBackdrop.hidden) return;
      clearTimeout(loadingTimer);
      embedLoading.hidden = true;
      embedFallback.hidden = true;
    }, { once: true });
    frame.src = `https://archive.org/embed/${item}`;
    gameFrame.replaceWith(frame);
    gameFrame = frame;
    loadingTimer = setTimeout(() => {
      if (frame !== gameFrame || modalBackdrop.hidden) return;
      embedLoading.hidden = true;
      embedFallback.hidden = false;
    }, 12000);
  }

  const background = document.querySelectorAll("body > header, body > main, body > footer, body > .skip-link");

  function openModal(game, trigger) {
    modalTrigger = trigger;
    const color = CATEGORIES[game.cat].color;
    const archiveUrl = `https://archive.org/details/${game.item}`;
    modalTitle.textContent = game.title;
    modalTitle.style.textShadow = `0 0 10px ${color}`;
    modalMeta.textContent = `${catLabel(game.cat)} · ${game.year} · ${game.item}`;
    archiveLink.href = archiveUrl;

    renderEmuBar(game);
    modalBackdrop.hidden = false;
    background.forEach((element) => { element.inert = true; });
    loadEmulator(game.item);
    document.body.style.overflow = "hidden";

    closeBtn.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    resetEmulator();
    background.forEach((element) => { element.inert = false; });
    if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus();
    modalTrigger = null;
  }

  grade.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play]");
    if (!btn) return;
    const game = GAMES.find((g) => g.item === btn.dataset.play);
    if (game) openModal(game, btn);
  });

  closeBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  emuList.addEventListener("click", (e) => {
    const btn = e.target.closest(".emu-chip");
    if (!btn || btn.classList.contains("is-active")) return;
    emuList.querySelectorAll(".emu-chip").forEach((chip) => {
      const active = chip === btn;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    archiveLink.href = `https://archive.org/details/${btn.dataset.item}`;
    loadEmulator(btn.dataset.item);
  });

  fullscreenBtn.addEventListener("click", async () => {
    const container = gameFrame;
    try {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) await container.requestFullscreen();
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch (_) { /* fullscreen bloqueado pelo navegador */ }
  });

  document.addEventListener("keydown", (e) => {
    if (modalBackdrop.hidden) return;
    if (e.key === "Escape") {
      if (!document.fullscreenElement) closeModal();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href], iframe')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  coinBtn.addEventListener("click", () => {
    coinScreen.classList.add("is-on");
    coinScreen.textContent = "1 CREDIT";
    setTimeout(() => {
      coinScreen.classList.remove("is-on");
      coinScreen.textContent = "INSERT COIN";
    }, 2500);
  });

  updateActiveFilter();
  renderCards();
})();
