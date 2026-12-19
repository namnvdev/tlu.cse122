const modal = new bootstrap.Modal(document.querySelector("#infoModal"));
document
  .querySelector("#showModal")
  .addEventListener("click", () => modal.show());
document
  .querySelector("#showToast")
  .addEventListener("click", () =>
    bootstrap.Toast.getOrCreateInstance(
      document.querySelector("#toast"),
    ).show(),
  );
let progress = 30;
document.querySelector("#progress").addEventListener("click", (event) => {
  progress = progress >= 100 ? 0 : progress + 10;
  event.currentTarget.style.width = `${progress}%`;
  event.currentTarget.textContent = `${progress}%`;
});
