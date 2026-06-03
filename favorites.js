const STORAGE_KEY = "prompt_generator_favorites";

function saveFavorite(entry) {
  const favorites = getFavorites();
  favorites.push({
    ...entry,
    id: Date.now(),
    savedAt: new Date().toISOString()
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function getFavorites() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function deleteFavorite(id) {
  const favorites = getFavorites().filter(f => f.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function renderFavorites(onLoad) {
  const list = document.getElementById("favorites-list");
  const favorites = getFavorites();
  if (favorites.length === 0) {
    list.innerHTML = '<p style="color:#aaa;font-size:0.85rem;">お気に入りはまだありません</p>';
    return;
  }
  list.innerHTML = favorites.map(f => `
    <div class="favorite-item" data-id="${f.id}">
      <span class="fav-name" data-id="${f.id}" title="${escapeHtml(f.prompt)}">${escapeHtml(f.name)}</span>
      <span class="fav-date">${new Date(f.savedAt).toLocaleDateString("ja-JP")}</span>
      <button class="btn-danger fav-delete" data-id="${f.id}">削除</button>
    </div>
  `).join("");

  list.querySelectorAll(".fav-name").forEach(el => {
    el.addEventListener("click", () => {
      const fav = favorites.find(f => f.id === Number(el.dataset.id));
      if (fav && onLoad) onLoad(fav);
    });
  });

  list.querySelectorAll(".fav-delete").forEach(el => {
    el.addEventListener("click", () => {
      deleteFavorite(Number(el.dataset.id));
      renderFavorites(onLoad);
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
