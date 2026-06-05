/* ═══ DATA ═══ */
const PHOTOS = [
    { id:1,  name:'Cobalt MCM',                 category:'Cars',         src:'images/Cobalt MCM.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:2,  name:'IMG 3080',                   category:'Personal',     src:'images/IMG_3080.JPG', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:3,  name:'IMG 3081',                   category:'Personal',     src:'images/IMG_3081.JPG', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:4,  name:'Lexus LX 570 Black',         category:'Cars',         src:'images/Lexus lx570 black.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:5,  name:'Luxury Mansion',             category:'Architecture', src:'images/Luxury at it’s pick.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:6,  name:'Mercedes Benz AMG G63',      category:'Cars',         src:'images/Mercedes Benz AMG g63.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:7,  name:'Mino',                       category:'Cars',         src:'images/Mino😍.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:8,  name:'Modern House with Pool',     category:'Architecture', src:'images/Modern House with Swimming Pool.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:9,  name:'The Beach',                  category:'Personal',     src:'images/The beach.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:10, name:'Beach Portrait',             category:'Personal',     src:'images/WhatsApp Image 2026-04-01 at 15.17.45.jpg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:11, name:'Yellow Mustang GT',          category:'Cars',         src:'images/WhatsApp Image 2026-05-21 at 17.27.30 (1).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:12, name:'Blue Leopard Wallpaper',     category:'Wallpapers',   src:'images/WhatsApp Image 2026-05-21 at 17.27.30 (2).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:13, name:'White Modern House',         category:'Architecture', src:'images/WhatsApp Image 2026-05-21 at 17.27.30 (3).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:14, name:'Audi R8 White',              category:'Cars',         src:'images/WhatsApp Image 2026-05-21 at 17.27.30.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:15, name:'Modern Villa Exterior',      category:'Architecture', src:'images/download (1).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:16, name:'Mercedes SUV Black',         category:'Cars',         src:'images/download (10).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:17, name:'Blue Abstract Wave',         category:'Wallpapers',   src:'images/download (11).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:18, name:'Leopard Pattern',            category:'Wallpapers',   src:'images/download (12).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:19, name:'Audi R8 Coupé',              category:'Cars',         src:'images/download (13).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:20, name:'White Architectural Design', category:'Architecture', src:'images/download (14).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:21, name:'Luxury Home',                category:'Architecture', src:'images/download (15).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:22, name:'Poolside House',             category:'Architecture', src:'images/download (16).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:23, name:'Walking on Beach',           category:'Personal',     src:'images/download (17).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:24, name:'Mustang Coupe',              category:'Cars',         src:'images/download (18).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:25, name:'UI Showcase',                category:'Personal',     src:'images/download (19).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:26, name:'Beautiful Mansion',          category:'Architecture', src:'images/download (2).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:27, name:'Wallpaper Design',           category:'Wallpapers',   src:'images/download (3).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:28, name:'Tesla Cybertruck Redux',      category:'Cars',         src:'images/download (4).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:29, name:'Mercedes GLE 63 S',          category:'Cars',         src:'images/download (5).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:30, name:'Rolls Royce Phantom',        category:'Cars',         src:'images/download (6).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:31, name:'Lamborghini Urus',           category:'Cars',         src:'images/download (7).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:32, name:'Tesla Model S Plaid',        category:'Cars',         src:'images/download (8).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:33, name:'Doge Meme Wallpaper',        category:'Wallpapers',   src:'images/download (9).jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:34, name:'Modern Architecture',        category:'Architecture', src:'images/download.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:35, name:'Luxury Living',              category:'Personal',     src:'images/luxury life.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:36, name:'Neon Wallpaper',             category:'Wallpapers',   src:'images/rate this to 1_10 and if you love it also applied on your wallpaper.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false },
    { id:37, name:'Yellow Aesthetic',           category:'Wallpapers',   src:'images/yellow.jpeg', favorite:false, selected:false, deleted:false, hidden:false, isDuplicate:false, originalId:null, movedToCollection:false }
];

/* ═══ STATE ═══ */
let currentFilter = 'all';
let currentSort   = 'default';
let selectMode    = false;
let lightboxIdx   = 0;
let visiblePhotos = [];

/* ═══ DOM REFS ═══ */
const grid        = document.getElementById('photo-grid');
const emptyState  = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const selLabel    = document.getElementById('sel-label');
const pathLabel   = document.getElementById('path-label');
const countBadge  = document.getElementById('count-badge');
const selectAllCb = document.getElementById('select-all-cb');
const lightbox    = document.getElementById('lightbox');
const lbImg       = document.getElementById('lightbox-img');
const lbName      = document.getElementById('lb-name');
const lbCat       = document.getElementById('lb-cat');
const sidebar     = document.getElementById('sidebar');
const backdrop    = document.getElementById('sidebar-backdrop');
const hamBtn      = document.getElementById('ham-btn');
const html        = document.documentElement;

/* ═══════════════════════════════════════════════════════════
   FILTER LOGIC
════════════════════════════════════════════════════════════ */
function getFiltered() {
  const q = searchInput.value.toLowerCase().trim();
  let photos;

  if (currentFilter === 'Hidden') {
    photos = PHOTOS.filter(p => p.hidden && !p.deleted);
  } else if (currentFilter === 'RecentlyDeleted') {
    photos = PHOTOS.filter(p => p.deleted);
  } else if (currentFilter === 'Duplicates') {
    photos = PHOTOS.filter(p => p.isDuplicate && !p.deleted && !p.hidden);
  } else if (currentFilter === 'Favorites') {
    photos = PHOTOS.filter(p => !p.deleted && !p.hidden && p.favorite);
  } else if (currentFilter === 'all') {
    // All photos: not deleted, not hidden, not duplicate, not moved to a named collection
    photos = PHOTOS.filter(p => !p.deleted && !p.hidden && !p.isDuplicate && !p.movedToCollection);
  } else {
    // Named collections / categories — show only photos explicitly in this category
    photos = PHOTOS.filter(p => !p.deleted && !p.hidden && !p.isDuplicate && p.category === currentFilter);
  }

  if (q) photos = photos.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if (currentSort === 'name')     photos = [...photos].sort((a,b) => a.name.localeCompare(b.name));
  if (currentSort === 'category') photos = [...photos].sort((a,b) => a.category.localeCompare(b.category));
  return photos;
}

/* ═══════════════════════════════════════════════════════════
   RENDER
════════════════════════════════════════════════════════════ */
function renderGrid() {
  visiblePhotos = getFiltered();
  grid.innerHTML = '';

  if (visiblePhotos.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    visiblePhotos.forEach((photo, idx) => {
      const card = document.createElement('div');
      card.className = 'photo-card' + (photo.selected ? ' selected' : '') + (photo.favorite ? ' favorited' : '');
      card.dataset.id  = photo.id;
      card.style.animationDelay = (idx * 0.04) + 's';

      card.innerHTML = `
        <img src="${photo.src}" alt="${photo.name}" loading="lazy"/>
        <button class="fav-btn js-fav" title="Favorite">${photo.favorite ? '★' : '☆'}</button>
        <div class="check-badge">✓</div>
        <div class="caption">
          <p>${photo.name}</p>
          <span>${photo.isDuplicate ? photo.category + ' (copy)' : photo.category}</span>
        </div>`;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('js-fav')) return;
        if (selectMode) { toggleSelect(photo.id); }
        else { openLightbox(idx); }
      });

      card.querySelector('.js-fav').addEventListener('click', (e) => {
        e.stopPropagation();
        photo.favorite = !photo.favorite;
        showToast(photo.favorite ? `★ Added to Favorites` : `Removed from Favorites`);
        renderGrid(); updateSelectionUI();
      });

      grid.appendChild(card);
    });
  }

  updateSelectionUI();
  updateFloatBar();
  updateSidebarCounts();
}

function updateSidebarCounts() {
  const total = PHOTOS.filter(p => !p.deleted && !p.hidden && !p.isDuplicate && !p.movedToCollection).length;
  const el = document.getElementById('count-all');
  if (el) el.textContent = `(${total})`;

  const deleted = PHOTOS.filter(p => p.deleted).length;
  const elDeleted = document.getElementById('count-deleted');
  if (elDeleted) elDeleted.textContent = `(${deleted})`;
}

/* ═══════════════════════════════════════════════════════════
   FLOATING ACTION BAR
════════════════════════════════════════════════════════════ */
function updateFloatBar() {
  const trashActions = document.getElementById('trash-actions');
  const dupActions   = document.getElementById('dup-actions');
  const floatBar     = document.getElementById('float-action-bar');

  trashActions.style.display = 'none';
  dupActions.style.display   = 'none';
  floatBar.classList.remove('visible');

  if (!selectMode) return;

  if (currentFilter === 'RecentlyDeleted') {
    trashActions.style.display = 'flex';
    floatBar.classList.add('visible');
  } else if (currentFilter === 'Duplicates') {
    dupActions.style.display = 'flex';
    floatBar.classList.add('visible');
  }
}

/* ═══════════════════════════════════════════════════════════
   SELECTION
════════════════════════════════════════════════════════════ */
function toggleSelect(id) {
  const p = PHOTOS.find(p => p.id === id);
  if (p) p.selected = !p.selected;
  renderGrid();
}

function clearSelection() {
  PHOTOS.forEach(p => p.selected = false);
  selectAllCb.checked = false;
  renderGrid();
}

function toggleSelectMode() {
  selectMode = !selectMode;

  const btn     = document.getElementById('btn-select-mode');
  const btnText = document.getElementById('select-btn-text');
  const btnIcon = document.getElementById('select-btn-icon');
  const selBar  = document.getElementById('selection-bar');

  if (selectMode) {
    btnText.textContent = 'Clear';
    btn.classList.remove('active-sel');
    btn.classList.add('danger');
    btnIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>';
    selBar.style.display = 'flex';
    showToast('Select mode ON — click photos to select');
  } else {
    btnText.textContent = 'Select';
    btn.classList.add('active-sel');
    btn.classList.remove('danger');
    btnIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>';
    selBar.style.display = 'none';
    PHOTOS.forEach(p => p.selected = false);
    renderGrid();
    showToast('Select mode OFF');
  }

  updateContextToolbar();
  updateFloatBar();
}

function updateContextToolbar() {
  const normalActions = document.getElementById('normal-actions');
  if (!normalActions) return;

  const moveWrap = document.getElementById('move-wrap');
  const btnDelete = document.getElementById('btn-delete');
  const btnFav = document.getElementById('btn-fav');
  const otherBtns = normalActions.querySelectorAll('button:not(#btn-delete):not(#btn-fav):not(#btn-move)');

  if (currentFilter === 'RecentlyDeleted') {
    normalActions.style.display = 'flex';
    if (moveWrap) moveWrap.style.display = 'none';
    if (btnFav) btnFav.style.display = 'none';
    if (btnDelete) btnDelete.style.display = 'inline-flex';
    otherBtns.forEach(btn => btn.style.display = 'none');
  } else if (currentFilter === 'Duplicates') {
    normalActions.style.display = 'none';
  } else {
    normalActions.style.display = 'flex';
    if (moveWrap) moveWrap.style.display = 'block';
    if (btnFav) btnFav.style.display = 'inline-flex';
    if (btnDelete) btnDelete.style.display = 'inline-flex';
    otherBtns.forEach(btn => btn.style.display = 'inline-flex');
  }
}

function updateSelectionUI() {
  const sel = PHOTOS.filter(p => p.selected);
  const vis = visiblePhotos.length;
  selLabel.textContent  = sel.length === 0 ? '0 selected' : `${sel.length} selected`;
  pathLabel.textContent = `/${getCurrentFilterLabel()} (${sel.length}/${vis})`;
  countBadge.textContent = `${vis} photo${vis !== 1 ? 's' : ''}`;
  selectAllCb.checked   = sel.length > 0 && sel.length === visiblePhotos.length;
}

function getCurrentFilterLabel() {
  const map = {
    all: 'All Photos', Favorites: 'Favorites', Hidden: 'Hidden',
    RecentlyDeleted: 'Recently Deleted', Duplicates: 'Duplicates',
    Cars: 'Cars', Architecture: 'Architecture', Wallpapers: 'Wallpapers',
    Personal: 'Personal', Memories: 'Memories', Pinned: 'Pinned',
    Albums: 'Albums', 'Shared Albums': 'Shared Albums'
  };
  return map[currentFilter] || currentFilter;
}

selectAllCb.addEventListener('change', () => {
  visiblePhotos.forEach(p => p.selected = selectAllCb.checked);
  renderGrid();
});

/* ═══════════════════════════════════════════════════════════
   ACTIONS — NORMAL
════════════════════════════════════════════════════════════ */
function deleteSelected() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('No photos selected'); return; }

  if (currentFilter === 'RecentlyDeleted') {
    permanentlyDeleteSelected();
    return;
  }

  openConfirm(
    `Delete ${sel.length} Photo${sel.length > 1 ? 's' : ''}?`,
    `Photos will be moved to Recently Deleted.`,
    () => {
      sel.forEach(p => { p.deleted = true; p.selected = false; p.hidden = false; });
      showToast(`🗑 ${sel.length} photo${sel.length > 1 ? 's' : ''} moved to Recently Deleted`);
      renderGrid();
    }
  );
}

function favoriteSelected() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  sel.forEach(p => p.favorite = true);
  showToast(`★ ${sel.length} photo${sel.length > 1 ? 's' : ''} added to Favorites`);
  renderGrid();
}

function downloadSelected() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  showToast(`⬇ Downloading ${sel.length} photo${sel.length > 1 ? 's' : ''}...`);
  sel.forEach((p, i) => {
    setTimeout(() => {
      const a = document.createElement('a');
      a.href     = p.src;
      a.download = p.name.replace(/[^a-z0-9_\-]/gi,'_') + '.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, i * 300);
  });
}

function hideSelected() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  sel.forEach(p => { p.hidden = true; p.selected = false; });
  showToast(`🙈 ${sel.length} photo${sel.length > 1 ? 's' : ''} moved to Hidden`);
  renderGrid();
}

function duplicateSelected() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  let maxId = Math.max(...PHOTOS.map(p => p.id));
  sel.forEach(p => {
    maxId++;
    PHOTOS.push({
      ...p,
      id: maxId,
      name: p.name + ' (copy)',
      selected: false,
      isDuplicate: true,
      originalId: p.id
    });
  });
  showToast(`📋 ${sel.length} photo${sel.length > 1 ? 's' : ''} duplicated — see Duplicates`);
  renderGrid();
}

/* ═══════════════════════════════════════════════════════════
   ACTIONS — RECENTLY DELETED
════════════════════════════════════════════════════════════ */
function recoverSelected() {
  const sel = PHOTOS.filter(p => p.selected && p.deleted);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  sel.forEach(p => { p.deleted = false; p.selected = false; });
  showToast(`✅ ${sel.length} photo${sel.length > 1 ? 's' : ''} recovered`);
  renderGrid();
}

function permanentlyDeleteSelected() {
  const sel = PHOTOS.filter(p => p.selected && p.deleted);
  if (sel.length === 0) { showToast('No photos selected'); return; }
  openConfirm(
    `Permanently Delete ${sel.length} Photo${sel.length > 1 ? 's' : ''}?`,
    `This cannot be undone. Photos will be removed forever.`,
    () => {
      // Remove from array permanently
      sel.forEach(p => {
        const idx = PHOTOS.indexOf(p);
        if (idx > -1) PHOTOS.splice(idx, 1);
      });
      showToast(`🗑 ${sel.length} photo${sel.length > 1 ? 's' : ''} permanently deleted`);
      renderGrid();
    }
  );
}

/* ═══════════════════════════════════════════════════════════
   ACTIONS — DUPLICATES
════════════════════════════════════════════════════════════ */
function removeDuplicate() {
  const sel = PHOTOS.filter(p => p.selected && p.isDuplicate);
  if (sel.length === 0) { showToast('No duplicates selected'); return; }
  sel.forEach(p => {
    const idx = PHOTOS.indexOf(p);
    if (idx > -1) PHOTOS.splice(idx, 1);
  });
  showToast(`✅ ${sel.length} duplicate${sel.length > 1 ? 's' : ''} removed — originals kept`);
  renderGrid();
}

function deleteDuplicate() {
  const sel = PHOTOS.filter(p => p.selected && p.isDuplicate);
  if (sel.length === 0) { showToast('No duplicates selected'); return; }
  sel.forEach(p => {
    p.deleted = true;
    p.selected = false;
  });
  showToast(`🗑 ${sel.length} duplicate${sel.length > 1 ? 's' : ''} moved to Recently Deleted`);
  renderGrid();
}

/* ═══════════════════════════════════════════════════════════
   LIGHTBOX
════════════════════════════════════════════════════════════ */
function openLightbox(idx) {
  lightboxIdx = idx;
  showLightboxPhoto();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLightboxPhoto() {
  const p = visiblePhotos[lightboxIdx];
  if (!p) return;
  lbImg.src    = p.src;
  lbName.textContent = p.name;
  lbCat.textContent  = p.category;
}

document.getElementById('lightbox-close').addEventListener('click', () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
});

document.getElementById('lightbox-prev').addEventListener('click', () => {
  lightboxIdx = (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length;
  showLightboxPhoto();
});

document.getElementById('lightbox-next').addEventListener('click', () => {
  lightboxIdx = (lightboxIdx + 1) % visiblePhotos.length;
  showLightboxPhoto();
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  { lightboxIdx = (lightboxIdx - 1 + visiblePhotos.length) % visiblePhotos.length; showLightboxPhoto(); }
  if (e.key === 'ArrowRight') { lightboxIdx = (lightboxIdx + 1) % visiblePhotos.length; showLightboxPhoto(); }
  if (e.key === 'Escape')     { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
});

/* ═══════════════════════════════════════════════════════════
   SORT / FILTER / GRID CONTROLS
════════════════════════════════════════════════════════════ */
searchInput.addEventListener('input', renderGrid);

document.getElementById('sort-select').addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderGrid();
});

document.getElementById('filter-select').addEventListener('change', (e) => {
  currentFilter = e.target.value;
  document.querySelectorAll('.js-filter-nav').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === currentFilter);
  });
  renderGrid();
  updateContextToolbar();
});

document.getElementById('grid-select').addEventListener('change', (e) => {
  const g = document.getElementById('photo-grid');
  if (e.target.value === 'large')  g.style.gridTemplateColumns = 'repeat(auto-fill,minmax(200px,1fr))';
  else if (e.target.value === 'small') g.style.gridTemplateColumns = 'repeat(auto-fill,minmax(90px,1fr))';
  else g.style.gridTemplateColumns = '';
});

document.querySelectorAll('.js-filter-nav').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.js-filter-nav').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    const sel = document.getElementById('filter-select');
    const known = ['all','Cars','Architecture','Wallpapers','Personal','Favorites','Memories','Pinned','Albums','Shared Albums'];
    sel.value = known.includes(currentFilter) ? currentFilter : 'all';

    if (selectMode) {
      selectMode = false;
      const btnSel  = document.getElementById('btn-select-mode');
      document.getElementById('select-btn-text').textContent = 'Select';
      btnSel.classList.add('active-sel');
      btnSel.classList.remove('danger');
      document.getElementById('select-btn-icon').innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>';
      document.getElementById('selection-bar').style.display = 'none';
      PHOTOS.forEach(p => p.selected = false);
    }

    renderGrid();
    updateContextToolbar();
    if (window.innerWidth <= 768) closeSidebar();
  });
});

/* ═══════════════════════════════════════════════════════════
   DARK MODE
════════════════════════════════════════════════════════════ */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
let isDark = localStorage.getItem('idg-theme') === 'dark';
applyTheme(isDark);

function applyTheme(dark) {
  html.dataset.theme    = dark ? 'dark' : 'light';
  themeIcon.innerHTML   = dark
    ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>`;
}

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  applyTheme(isDark);
  localStorage.setItem('idg-theme', isDark ? 'dark' : 'light');
  showToast(isDark ? '🌙 Dark mode on' : '☀️ Light mode on');
});

/* ═══════════════════════════════════════════════════════════
   MOBILE SIDEBAR
════════════════════════════════════════════════════════════ */
function openSidebar()  { sidebar.classList.add('open'); backdrop.classList.add('open'); document.body.style.overflow='hidden'; }
function closeSidebar() { sidebar.classList.remove('open'); backdrop.classList.remove('open'); document.body.style.overflow=''; }
hamBtn.addEventListener('click', openSidebar);
backdrop.addEventListener('click', closeSidebar);

/* ═══════════════════════════════════════════════════════════
   TOAST
════════════════════════════════════════════════════════════ */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

function setWallpaperSuggestion() {
  currentFilter = 'Wallpapers';
  document.getElementById('filter-select').value = 'Wallpapers';
  document.querySelectorAll('.js-filter-nav').forEach(b => b.classList.toggle('active', b.dataset.filter === 'Wallpapers'));
  renderGrid();
  showToast('Showing wallpaper suggestions');
  if (window.innerWidth <= 768) closeSidebar();
}

/* ═══════════════════════════════════════════════════════════
   MOVE MENU  — moved photos disappear from All Photos
════════════════════════════════════════════════════════════ */
function toggleMoveMenu() {
  const sel = PHOTOS.filter(p => p.selected);
  if (sel.length === 0) { showToast('Select photos first'); return; }
  const menu = document.getElementById('move-menu');
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('click', (e) => {
  const dest = e.target.closest('.move-dest');
  if (dest) {
    const target = dest.dataset.dest;
    const sel = PHOTOS.filter(p => p.selected);
    sel.forEach(p => {
      p.category = target;
      p.selected = false;
      p.isDuplicate = false;
      // Mark as moved so it disappears from All Photos and only appears in its category
      p.movedToCollection = true;
    });
    document.getElementById('move-menu').style.display = 'none';
    showToast(`📂 ${sel.length} photo${sel.length > 1 ? 's' : ''} moved to ${target}`);
    renderGrid();
    return;
  }
  if (!e.target.closest('#move-wrap')) {
    const menu = document.getElementById('move-menu');
    if (menu) menu.style.display = 'none';
  }
});

/* ═══════════════════════════════════════════════════════════
   CONFIRM DIALOG
════════════════════════════════════════════════════════════ */
let confirmCallback = null;
function openConfirm(title, msg, cb) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent   = msg;
  confirmCallback = cb;
  document.getElementById('confirm-dialog').classList.add('open');
}
function closeConfirm() {
  document.getElementById('confirm-dialog').classList.remove('open');
  confirmCallback = null;
}
document.getElementById('confirm-ok').addEventListener('click', () => {
  if (confirmCallback) confirmCallback();
  closeConfirm();
});

/* ═══════════════════════════════════════════════════════════
   UPLOAD MODAL
════════════════════════════════════════════════════════════ */
let uploadQueue = [];

function openUploadModal()  { document.getElementById('upload-modal').classList.add('open'); }
function closeUploadModal() {
  document.getElementById('upload-modal').classList.remove('open');
  clearUploadQueue();
}

function switchUploadTab(tab) {
  document.getElementById('upload-device-panel').style.display = tab === 'device' ? 'block' : 'none';
  document.getElementById('upload-url-panel').style.display    = tab === 'url'    ? 'block' : 'none';
  document.getElementById('tab-device').classList.toggle('active', tab === 'device');
  document.getElementById('tab-url').classList.toggle('active', tab === 'url');
}

/* ── Upload from Device: reads files and adds to queue ── */
document.getElementById('file-input').addEventListener('change', function() {
  const files = Array.from(this.files).filter(f => f.type.startsWith('image/'));
  if (files.length === 0) return;

  let loaded = 0;
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadQueue.push({
        name: file.name.replace(/\.[^.]+$/, ''),
        category: 'Personal',   // default category for device uploads
        src: e.target.result    // base64 data URL — works offline, no CORS
      });
      loaded++;
      if (loaded === files.length) renderUploadPreviews();
    };
    reader.readAsDataURL(file);
  });
  this.value = ''; // reset so same file can be re-added
});

/* ── Drag & Drop ── */
const dropZone = document.getElementById('upload-drop-zone');
dropZone.addEventListener('dragover',  (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', ()  => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', (e) => {
  e.preventDefault(); dropZone.classList.remove('drag-over');
  const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadQueue.push({ name: file.name.replace(/\.[^.]+$/, ''), category: 'Personal', src: ev.target.result });
      renderUploadPreviews();
    };
    reader.readAsDataURL(file);
  });
});

/* ── Add from URL: fetches image and adds directly to gallery ── */
function addFromUrl() {
  const url  = document.getElementById('upload-url-input').value.trim();
  const name = document.getElementById('upload-url-name').value.trim() || 'Photo ' + (PHOTOS.length + 1);
  const cat  = document.getElementById('upload-url-cat').value;

  if (!url) { showToast('Please enter an image URL'); return; }

  showToast('🔄 Fetching image...');

  // Add directly to the gallery — no CORS canvas needed
  let maxId = Math.max(...PHOTOS.map(p => p.id), 0);
  maxId++;
  PHOTOS.push({
    id: maxId,
    name: name,
    category: cat,
    src: url,
    favorite: false,
    selected: false,
    deleted: false,
    hidden: false,
    isDuplicate: false,
    originalId: null,
    movedToCollection: false
  });

  showToast(`✅ "${name}" added to All Photos`);
  document.getElementById('upload-url-input').value = '';
  document.getElementById('upload-url-name').value  = '';

  // Switch to All Photos and render
  currentFilter = 'all';
  document.querySelectorAll('.js-filter-nav').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  document.getElementById('filter-select').value = 'all';

  closeUploadModal();
  renderGrid();
}

function renderUploadPreviews() {
  const previewGrid = document.getElementById('upload-preview-grid');
  previewGrid.innerHTML = '';

  uploadQueue.forEach((item, i) => {
    const thumb = document.createElement('div');
    thumb.className = 'upload-preview-thumb';
    thumb.innerHTML = `<img src="${item.src}" alt="${item.name}"/>
      <button class="rm-btn" onclick="removeFromQueue(${i})">×</button>`;
    previewGrid.appendChild(thumb);
  });
}

function removeFromQueue(i) {
  uploadQueue.splice(i, 1);
  renderUploadPreviews();
}

function clearUploadQueue() {
  uploadQueue = [];
  renderUploadPreviews();
  document.getElementById('upload-url-input').value = '';
}

/* ── Confirm Upload (Add to Gallery button) ── */
function confirmUpload() {
  if (uploadQueue.length === 0) { showToast('Please select images to upload first'); return; }
  let maxId = Math.max(...PHOTOS.map(p => p.id), 0);
  uploadQueue.forEach(item => {
    maxId++;
    PHOTOS.push({
      id: maxId,
      name: item.name,
      category: item.category,
      src: item.src,
      favorite: false,
      selected: false,
      deleted: false,
      hidden: false,
      isDuplicate: false,
      originalId: null,
      movedToCollection: false
    });
  });
  showToast(`✅ ${uploadQueue.length} photo${uploadQueue.length > 1 ? 's' : ''} added to gallery`);
  clearUploadQueue();
  closeUploadModal();

  // Go to All Photos to show newly added
  currentFilter = 'all';
  document.querySelectorAll('.js-filter-nav').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  document.getElementById('filter-select').value = 'all';
  renderGrid();
}

/* ═══ INIT ═══ */
PHOTOS.forEach(p => {
  if (p.hidden         === undefined) p.hidden         = false;
  if (p.isDuplicate    === undefined) p.isDuplicate    = false;
  if (p.originalId     === undefined) p.originalId     = null;
  if (p.movedToCollection === undefined) p.movedToCollection = false;
});
renderGrid();
