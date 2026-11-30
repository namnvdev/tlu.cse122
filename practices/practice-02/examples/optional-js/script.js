const greeting = document.querySelector('#greeting');
const message = document.querySelector('#message');
const menuButton = document.querySelector('#toggle-menu');
const menu = document.querySelector('#demo-menu');
const status = document.querySelector('#status');
const dialog = document.querySelector('#demo-dialog');

document.querySelector('#change').addEventListener('click', () => {
  greeting.textContent = 'Nội dung đã được JavaScript thay đổi.';
  status.textContent = 'Sự kiện click đã cập nhật lời chào.';
});

document.querySelector('#toggle-message').addEventListener('click', (event) => {
  const button = event.currentTarget;
  message.hidden = !message.hidden;
  button.setAttribute('aria-expanded', String(!message.hidden));
  button.textContent = message.hidden ? 'Hiện ghi chú' : 'Ẩn ghi chú';
});

document.querySelector('#toggle-style').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const active = greeting.classList.toggle('highlight');
  button.setAttribute('aria-pressed', String(active));
  button.textContent = active ? 'Tắt kiểu nhấn mạnh' : 'Bật kiểu nhấn mạnh';
});

menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menu.hidden = !expanded;
  menuButton.setAttribute('aria-expanded', String(expanded));
  menuButton.textContent = expanded ? 'Đóng menu' : 'Mở menu';
  if (expanded) menu.querySelector('a').focus();
});

document.querySelector('#open-dialog').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('close', () => document.querySelector('#open-dialog').focus());

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(selectedTab, moveFocus = false) {
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  });
  if (moveFocus) selectedTab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectTab(tabs[nextIndex], true);
  });
});
