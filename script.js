// =============================================================================
// Roogle Games – script.js
// Cleaned version - "Add Game" removed. Loads games directly from visualgm.js
// =============================================================================

// ── 1. In-memory lookup map ───────────────────────────────────────────────────

const gameDataMap = new Map();

function rebuildMap() {
    gameDataMap.clear();
    if (Array.isArray(games)) {
        games.forEach(g => gameDataMap.set(g.game_url, g));
    }
}
rebuildMap();

// ── 2. Tile factory ───────────────────────────────────────────────────────────

function createGameTile(game) {
    const tile = document.createElement("div");
    tile.className = "game-tile";
    tile.dataset.gameUrl = game.game_url;

    const thumb = game.thumbnail_url || "";

    tile.innerHTML = `
        <div class="tile-artwork-container">
            <img src="${thumb}"
                 alt="${game.title}"
                 class="tile-artwork"
                 loading="lazy"
                 decoding="async"
                 onerror="this.style.display='none';">
            <div class="play-overlay"></div>
        </div>
        <div class="tile-title">${game.title}</div>
    `;

    return tile;
}

// ── 3. Render grid ────────────────────────────────────────────────────────────

function renderGrid(categoryToFilter) {
    const grid = document.getElementById("game-grid");
    grid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    games.forEach(game => {
        const cat = game.category;
        const match = categoryToFilter === "all"
            || (Array.isArray(cat) ? cat.includes(categoryToFilter) : cat === categoryToFilter);
        if (match) fragment.appendChild(createGameTile(game));
    });

    grid.appendChild(fragment);
}

// ── 4. Game modal (play iframe) ───────────────────────────────────────────────

function openGameModal(gameUrl) {
    const game = gameDataMap.get(gameUrl);
    if (!game) return;

    const modal = document.getElementById("game-modal");
    const iframeContainer = document.getElementById("iframe-container");
    iframeContainer.innerHTML = "";

    const iframe = document.createElement("iframe");
    iframe.id = "game-iframe";
    iframe.src = game.game_url;
    iframe.setAttribute("allowfullscreen", "true");
    iframe.setAttribute("webkitallowfullscreen", "true");
    iframe.setAttribute("mozallowfullscreen", "true");
    iframe.setAttribute("allow", "fullscreen; autoplay; encrypted-media; pointer-lock");

    iframeContainer.appendChild(iframe);
    modal.style.display = "flex";
}

function closeGameModal() {
    const modal = document.getElementById("game-modal");
    const iframeContainer = document.getElementById("iframe-container");
    iframeContainer.innerHTML = "";
    modal.style.display = "none";
}

// ── 5. Event delegation on grid ──────────────────────────────────────────────

document.getElementById("game-grid").addEventListener("click", e => {
    const tile = e.target.closest(".game-tile");
    if (tile) openGameModal(tile.dataset.gameUrl);
});

// Sidebar filter links
document.getElementById("sidebar-list").addEventListener("click", e => {
    const link = e.target.closest("a");
    if (link) {
        e.preventDefault();
        renderGrid(link.dataset.category);
    }
});

// Close modal events
document.getElementById("close-modal").addEventListener("click", closeGameModal);
window.addEventListener("click", e => {
    if (e.target === document.getElementById("game-modal")) closeGameModal();
});

// ── 6. Initialise ─────────────────────────────────────────────────────────────

window.addEventListener("DOMContentLoaded", () => {
    renderGrid("all");
});
// ── Search bar ───────────────────────────────────────────────────────────────

const searchBar = document.getElementById("search-bar");

// ignores caps, spaces and dots, so "repo" finds "R.E.P.O"
const simplify = text => text.toLowerCase().replace(/[^a-z0-9]/g, "");

searchBar.addEventListener("input", () => {
    const query = simplify(searchBar.value);
    renderGrid("all");

    document.querySelectorAll(".game-tile").forEach(tile => {
        const title = simplify(tile.querySelector(".tile-title").textContent);
        tile.style.display = title.includes(query) ? "" : "none";
    });
});

// clear the search when you click a category
document.getElementById("sidebar-list").addEventListener("click", e => {
    if (e.target.closest("a")) searchBar.value = "";
});
