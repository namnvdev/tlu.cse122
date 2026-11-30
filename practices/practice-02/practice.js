const basePath = new URL('.', window.location.href);

function highlightSource(source, filePath) {
  const escaped = source.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  if (filePath.endsWith('.html')) {
    return escaped
      .replace(/(&lt;!--.*?--&gt;)/gs, '<span class="syntax-comment">$1</span>')
      .replace(/(&lt;\/?[a-zA-Z][^&]*?&gt;)/g, '<span class="syntax-tag">$1</span>');
  }
  if (filePath.endsWith('.css')) {
    return escaped
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="syntax-comment">$1</span>')
      .replace(/([.#]?[\w-]+(?=\s*\{))/g, '<span class="syntax-selector">$1</span>')
      .replace(/([\w-]+)(\s*:)/g, '<span class="syntax-property">$1</span>$2');
  }
  return escaped
    .replace(/(\/\/.*$)/gm, '<span class="syntax-comment">$1</span>')
    .replace(/\b(const|let|function|return|new|if|await|async)\b/g, '<span class="syntax-keyword">$1</span>')
    .replace(/('[^']*'|"[^"]*")/g, '<span class="syntax-string">$1</span>');
}

async function loadSource(element) {
  const filePath = element.dataset.source;
  try {
    const response = await fetch(new URL(filePath, basePath));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    element.innerHTML = highlightSource(await response.text(), filePath);
  } catch (error) {
    element.textContent = `Không tải được mã nguồn (${error.message}). Hãy mở trang qua local HTTP server.`;
  }
}

document.querySelectorAll('[data-source]').forEach(loadSource);

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const filePath = button.dataset.copy;
    try {
      const response = await fetch(new URL(filePath, basePath));
      if (!response.ok) throw new Error('Không tải được tệp nguồn');
      await navigator.clipboard.writeText(await response.text());
      button.textContent = 'Đã sao chép';
    } catch {
      button.textContent = 'Mở ví dụ để sao chép';
    }
    window.setTimeout(() => { button.textContent = 'Sao chép'; }, 1800);
  });
});

document.querySelector('#change-text').addEventListener('click', () => {
  document.querySelector('#hello').textContent = 'Chúc bạn học HTML và CSS vui!';
});
document.querySelector('#toggle-note').addEventListener('click', () => {
  const note = document.querySelector('#note');
  note.hidden = !note.hidden;
});
document.querySelector('#toggle-style').addEventListener('click', () => {
  document.querySelector('#styled').classList.toggle('highlight');
});
document.querySelector('#toggle-menu').addEventListener('click', () => {
  const menu = document.querySelector('#demo-menu');
  menu.hidden = !menu.hidden;
});
