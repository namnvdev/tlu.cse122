let cartCount = 0;
function addToCart() {
  cartCount = cartCount + 1;
  document.getElementById("cart-count").textContent = cartCount;
}
const productModal = document.getElementById("productModal");
productModal.addEventListener("show.bs.modal", function (event) {
  const button = event.relatedTarget;
  document.getElementById("modalTitle").textContent = button.dataset.name;
  document.getElementById("modalImage").src = button.dataset.image;
  document.getElementById("modalImage").alt = "Minh họa " + button.dataset.name;
  document.getElementById("modalDescription").textContent = button.dataset.description;
});
