const scriptUrl = document.currentScript.src;
const handbookRoot = new URL('.', scriptUrl);
const manifestUrl = new URL('topic-manifest.json', handbookRoot);

function makeTopicLink(topic) {
  if (topic.status === 'ready' && topic.href) {
    const link = document.createElement('a');
    link.href = new URL(topic.href, handbookRoot);
    link.textContent = topic.title;
    return link;
  }
  const item = document.createElement('span');
  item.className = 'topic-unavailable';
  item.textContent = `${topic.title} · Đang biên soạn`;
  return item;
}

function renderTopicGroups(groups) {
  const sidebar = document.querySelector('#handbook-sidebar');
  if (sidebar) {
    sidebar.replaceChildren();
    const title = document.createElement('b');
    title.textContent = 'TH02 · Sổ tay';
    sidebar.append(title);
    groups.forEach((group) => {
      const section = document.createElement('section');
      section.className = 'sidebar-group';
      const heading = document.createElement('h2');
      heading.textContent = group.title;
      section.append(heading);
      group.topics.filter((topic) => topic.status === 'ready').forEach((topic) => section.append(makeTopicLink(topic)));
      sidebar.append(section);
    });
    if (document.querySelector('.topic-content')) {
      const section = document.createElement('section');
      section.className = 'sidebar-group';
      const heading = document.createElement('h2');
      heading.textContent = 'Trong chủ đề';
      section.append(heading);
      [['concept', 'Khái niệm'], ['reference', 'Bảng tra cứu'], ['demo', 'Demo trực tiếp'], ['explanation', 'Giải thích mã'], ['mistakes', 'Lỗi thường gặp'], ['exercises', 'Bài tập']].forEach(([id, title]) => {
        if (!document.getElementById(id)) return;
        const link = document.createElement('a');
        link.href = `#${id}`;
        link.textContent = title;
        section.append(link);
      });
      sidebar.append(section);
    }
  }

  const listing = document.querySelector('#topic-groups');
  if (listing) {
    listing.replaceChildren();
    groups.forEach((group) => {
      const section = document.createElement('section');
      section.className = 'doc-section';
      section.id = group.id;
      const eyebrow = document.createElement('p');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = group.title.toLocaleUpperCase('vi');
      const heading = document.createElement('h2');
      heading.textContent = group.title;
      const list = document.createElement('div');
      list.className = 'topic-list';
      group.topics.forEach((topic) => list.append(makeTopicLink(topic)));
      section.append(eyebrow, heading, list);
      listing.append(section);
    });
  }
}

fetch(manifestUrl)
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((manifest) => renderTopicGroups(manifest.groups))
  .catch(() => {
    const sidebar = document.querySelector('#handbook-sidebar');
    if (sidebar) sidebar.textContent = 'Không tải được danh mục. Hãy mở sổ tay qua local HTTP server.';
    const listing = document.querySelector('#topic-groups');
    if (listing) listing.textContent = 'Không tải được danh mục chủ đề. Hãy mở sổ tay qua local HTTP server.';
  });

document.querySelectorAll('[data-source]').forEach(async (code) => {
  try {
    const response = await fetch(new URL(code.dataset.source, window.location.href));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    code.textContent = await response.text();
  } catch (error) {
    code.textContent = `Không tải được mã nguồn (${error.message}). Hãy mở trang qua local HTTP server.`;
  }
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    try {
      const response = await fetch(new URL(button.dataset.copy, window.location.href));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      await navigator.clipboard.writeText(await response.text());
      button.textContent = 'Đã sao chép';
    } catch {
      button.textContent = 'Không sao chép được';
    }
    window.setTimeout(() => { button.textContent = label; }, 1800);
  });
});
