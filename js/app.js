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
  const gameFrame = document.getElementById("gameFrame");
  const embedLoading = document.getElementById("embedLoading");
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

  function filteredGames() {
    const q = state.query.trim().toLowerCase();
    return GAMES.filter((game) => {
      const matchesCat = state.cat === "all" || game.cat === state.cat;
      const haystack = `${game.title} ${catLabel(game.cat)} ${game.year}`.toLowerCase();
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
      chip.classList.toggle("is-active", chip.dataset.cat === state.cat);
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
      <button type="button" class="emu-chip${i === 0 ? " is-active" : ""}" data-item="${opt.item}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
        ${escapeHtml(opt.label)}
      </button>`).join("");
  }

  function loadEmulator(item) {
    gameFrame.src = "";
    embedLoading.hidden = false;
    requestAnimationFrame(() => {
      gameFrame.src = `https://archive.org/embed/${item}`;
    });
  }

  function openModal(game) {
    const color = CATEGORIES[game.cat].color;
    const archiveUrl = `https://archive.org/details/${game.item}`;
    modalTitle.textContent = game.title;
    modalTitle.style.textShadow = `0 0 10px ${color}`;
    modalMeta.textContent = `${catLabel(game.cat)} · ${game.year} · ${game.item}`;
    archiveLink.href = archiveUrl;

    renderEmuBar(game);
    loadEmulator(game.item);

    gameFrame.onload = () => { embedLoading.hidden = true; };

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => closeBtn.focus());
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    gameFrame.src = "";
    embedLoading.hidden = false;
  }

  grade.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play]");
    if (!btn) return;
    const game = GAMES.find((g) => g.item === btn.dataset.play);
    if (game) openModal(game);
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
      chip.setAttribute("aria-selected", active ? "true" : "false");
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
    if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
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
