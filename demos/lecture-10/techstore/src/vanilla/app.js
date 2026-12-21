import { listProducts } from '../services/products.js';

export function mountVanilla(root, client) {
  const abort = new AbortController();
  root.innerHTML = `<section aria-labelledby="catalog-title"><div class="catalog-toolbar"><div><h2 id="catalog-title" class="h3 mb-1">Danh mục sản phẩm <span class="badge rounded-pill text-bg-secondary">Vanilla JS</span></h2><label for="vanilla-search" class="form-label mt-3 mb-1">Tìm theo tên hoặc danh mục</label><input id="vanilla-search" class="form-control search-input" type="search" placeholder="Ví dụ: thiết bị"></div><button class="btn btn-outline-primary" data-reload>Tải lại</button></div><p class="status-note loading" role="status">Đang tải sản phẩm…</p><div class="product-grid row g-3"></div><div data-modal></div></section>`;
  const search = root.querySelector('#vanilla-search');
  const status = root.querySelector('.status-note');
  const grid = root.querySelector('.product-grid');
  const modal = root.querySelector('[data-modal]');
  let products = [];
  let query = '';
  let loading = false;
  function render() {
    const visible = products.filter(product => `${product.name} ${product.category}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
    status.textContent = loading ? 'Đang tải sản phẩm…' : `${products.length} sản phẩm đã tải.${query ? ` · ${visible.length} kết quả phù hợp.` : ''}`;
    status.className = `status-note ${loading ? 'loading' : 'success'}`;
    grid.replaceChildren();
    if (!loading && !visible.length) { const empty = document.createElement('p'); empty.className = 'empty-panel'; empty.textContent = 'Không tìm thấy sản phẩm phù hợp.'; grid.append(empty); }
    visible.forEach(product => {
      const column = document.createElement('div'); column.className = 'col-12 col-md-6 col-xl-4';
      const card = document.createElement('article'); card.className = 'product-card card h-100';
      const body = document.createElement('div'); body.className = 'card-body d-flex flex-column';
      const badge = document.createElement('span'); badge.className = 'badge text-bg-light align-self-start mb-2'; badge.textContent = product.category;
      const title = document.createElement('h3'); title.className = 'h5'; title.textContent = product.name;
      const description = document.createElement('p'); description.className = 'text-secondary flex-grow-1'; description.textContent = product.description;
      const row = document.createElement('div'); row.className = 'd-flex justify-content-between align-items-center';
      const price = document.createElement('strong'); price.className = 'price'; price.textContent = `${product.price.toLocaleString('vi-VN')} ₫`;
      const button = document.createElement('button'); button.className = 'btn btn-sm btn-outline-primary'; button.textContent = 'Xem chi tiết'; button.addEventListener('click', () => showModal(product));
      row.append(price, button); body.append(badge, title, description, row); card.append(body); column.append(card); grid.append(column);
    });
  }
  function showModal(product) {
    const dialog = document.createElement('section'); dialog.className = 'modal-card'; dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); dialog.setAttribute('aria-labelledby', 'modal-title');
    const close = document.createElement('button'); close.className = 'btn-close float-end'; close.setAttribute('aria-label', 'Đóng'); close.addEventListener('click', () => modal.replaceChildren());
    const badge = document.createElement('span'); badge.className = 'badge text-bg-light'; badge.textContent = product.category;
    const title = document.createElement('h2'); title.id = 'modal-title'; title.className = 'h4 mt-3'; title.textContent = product.name;
    const description = document.createElement('p'); description.textContent = product.description;
    const price = document.createElement('strong'); price.className = 'price'; price.textContent = `${product.price.toLocaleString('vi-VN')} ₫`;
    dialog.append(close, badge, title, description, price); modal.className = 'modal-backdrop-custom'; modal.replaceChildren(dialog); close.focus();
  }
  async function load() {
    loading = true; root.querySelector('[data-reload]').disabled = true; render();
    try { products = await listProducts(client, abort.signal); }
    catch (error) { if (error.name !== 'CanceledError' && error.name !== 'AbortError') { status.textContent = `Không tải được dữ liệu: ${error.message}`; status.className = 'status-note error'; } }
    finally { loading = false; root.querySelector('[data-reload]').disabled = false; render(); }
  }
  search.addEventListener('input', event => { query = event.currentTarget.value; render(); });
  root.querySelector('[data-reload]').addEventListener('click', load);
  load();
  return () => abort.abort();
}
